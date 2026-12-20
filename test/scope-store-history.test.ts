import { afterEach, describe, expect, it, vi } from "vitest";
import * as api from "../frontend/src/api.js";
import { ScopeStore } from "../frontend/src/views/scope-store.js";

function makeStore() {
  const host: any = {
    addController: vi.fn(),
    removeController: vi.fn(),
    requestUpdate: vi.fn(),
    updateComplete: Promise.resolve(true),
    isConnected: true,
    hass: { connection: {} },
  };
  return { store: new ScopeStore(host), host };
}

describe("ScopeStore history state", () => {
  it("mutate forwards the change descriptor to saveHouse", async () => {
    const spy = vi
      .spyOn(api, "saveHouse")
      .mockResolvedValue({ ok: true, config: { scenes: [] } } as any);
    const { store } = makeStore();
    await store.mutate({ kind: "house" }, { scenes: [] }, { action: "delete", scene_name: "X" });
    expect(spy).toHaveBeenCalledWith(
      expect.anything(),
      { scenes: [] },
      {
        action: "delete",
        scene_name: "X",
      },
    );
    spy.mockRestore();
  });

  it("undo applies the returned config to the affected scope", async () => {
    vi.spyOn(api, "undoChange").mockResolvedValue({
      ok: true,
      scope_kind: "area",
      scope_id: "a",
      config: { scenes: [{ name: "A", category: "general" }] },
    } as any);
    const { store } = makeStore();
    await store.undo();
    expect(store.areaConfigs.get("a")?.scenes[0].name).toBe("A");
  });

  it("a history snapshot updates the toolbar flags", () => {
    const { store } = makeStore();
    (store as any)._onHistory({
      op: "record",
      can_undo: true,
      can_redo: false,
      undo: { action: "delete", scene_name: "X", scope_kind: "house", scope_id: null },
      redo: null,
      undo_count: 1,
      redo_count: 0,
      changed_scope: null,
    });
    expect(store.canUndo).toBe(true);
    expect(store.undoAction?.action).toBe("delete");
  });

  it("an external (non-self) change reloads the changed scope", () => {
    const { store } = makeStore();
    const spy = vi.spyOn(store as any, "reloadScope").mockResolvedValue(undefined);
    (store as any)._onHistory(snapForArea("a", { is_self: false }));
    expect(spy).toHaveBeenCalledWith({ kind: "area", id: "a" });
    spy.mockRestore();
  });

  it("an own (is_self) change does not reload or mark stale", () => {
    const { store } = makeStore();
    const spy = vi.spyOn(store as any, "reloadScope").mockResolvedValue(undefined);
    (store as any)._onHistory(snapForArea("a", { is_self: true }));
    expect(spy).not.toHaveBeenCalled();
    expect(store.staleScopes).toHaveLength(0);
    spy.mockRestore();
  });

  it("an external change to a locked scope marks it stale instead of reloading", () => {
    const { store } = makeStore();
    (store as any)._isScopeLocked = (s: any) => s.kind === "area" && s.id === "a";
    const spy = vi.spyOn(store as any, "reloadScope").mockResolvedValue(undefined);
    (store as any)._onHistory(snapForArea("a", { is_self: false }));
    expect(spy).not.toHaveBeenCalled();
    expect(store.staleScopes).toEqual([{ kind: "area", id: "a" }]);
    spy.mockRestore();
  });

  it("refreshStaleScope reloads the scope and clears it", async () => {
    const { store } = makeStore();
    (store as any)._isScopeLocked = () => true;
    (store as any)._onHistory(snapForArea("a", { is_self: false }));
    expect(store.staleScopes).toHaveLength(1);
    const spy = vi.spyOn(store as any, "reloadScope").mockResolvedValue(undefined);
    await store.refreshStaleScope({ kind: "area", id: "a" });
    expect(spy).toHaveBeenCalledWith({ kind: "area", id: "a" });
    expect(store.staleScopes).toHaveLength(0);
    spy.mockRestore();
  });

  it("an own change to a stale scope clears the stale flag (save supersedes)", () => {
    const { store } = makeStore();
    (store as any)._isScopeLocked = () => true;
    (store as any)._onHistory(snapForArea("a", { is_self: false }));
    expect(store.staleScopes).toHaveLength(1);
    (store as any)._onHistory(snapForArea("a", { is_self: true }));
    expect(store.staleScopes).toHaveLength(0);
  });
});

function snapForArea(id: string, opts: { is_self: boolean }) {
  return {
    op: "record",
    can_undo: true,
    can_redo: false,
    undo: { action: "delete", scene_name: "X", scope_kind: "area", scope_id: id },
    redo: null,
    undo_count: 1,
    redo_count: 0,
    changed_scope: { scope_kind: "area", scope_id: id },
    is_self: opts.is_self,
  };
}

describe("ScopeStore undo / redo failures", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(["undo", "redo"] as const)(
    "a failed %s reports the error and changes nothing",
    async (op) => {
      vi.spyOn(api, `${op}Change`).mockRejectedValue(new Error("nothing left"));
      const { store } = makeStore();
      const before = { scenes: [{ name: "A", category: "general" }] } as any;
      store.setConfig({ kind: "area", id: "a" }, before);
      await store[op]();
      expect(store.error).toContain("nothing left");
      expect(store.getConfig({ kind: "area", id: "a" })).toBe(before);
    },
  );

  it.each(["undo", "redo"] as const)("an %s the server refuses changes nothing", async (op) => {
    vi.spyOn(api, `${op}Change`).mockResolvedValue({ ok: false } as any);
    const { store, host } = makeStore();
    host.requestUpdate.mockClear();
    await store[op]();
    expect(store.error).toBe("");
    expect(store.areaConfigs.size).toBe(0);
  });
});
