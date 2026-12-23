import { afterEach, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";

const schema = vi.hoisted(() => ({
  target: { entity: [{ domain: ["light"] }] },
  fields: {
    effect: { selector: { state: { attribute: "effect" } } },
    bare: { selector: { state: null } },
    empty_list: { selector: { state: { entity_id: [] } } },
    mode: { selector: { state: { entity_id: "select.mode" } } },
    transition: { selector: { number: { min: 0 } } },
  },
}));

vi.mock("../frontend/src/api.js", () => ({
  listExposedActions: vi.fn(),
  listServices: vi.fn(async () => []),
  getServiceSchema: vi.fn(async () => schema),
  saveExposedActions: vi.fn(async () => ({ ok: true })),
  getInstallId: vi.fn(async () => "test-install"),
}));

import * as api from "../frontend/src/api.js";
import "../frontend/src/views/actions-settings";

// Register a stub <ha-form> so the default editor takes its preferred branch.
// This is permanent for the process, so it lives in its own file (the main
// settings test exercises the plain-input fallback, which needs ha-form absent).
beforeAll(() => {
  if (!customElements.get("ha-form")) {
    customElements.define("ha-form", class extends HTMLElement {});
  }
});

async function mountEditing(field: string, defaults: Record<string, unknown> = {}): Promise<any> {
  (api.listExposedActions as any).mockResolvedValue([
    { id: "light.turn_on", label: "", visible_fields: [], defaults },
  ]);
  const el = document.createElement("ambience-actions-settings") as any;
  el.hass = {};
  document.body.appendChild(el);
  await vi.waitFor(() => expect(el.shadowRoot.querySelector(".card-header")).not.toBeNull());
  await click(el, ".card-header");
  await click(el, `[data-set-default='${field}'], [data-default-summary='${field}']`);
  return el;
}

async function click(el: any, selector: string) {
  el.shadowRoot.querySelector(selector).click();
  await el.updateComplete;
}

describe("actions-settings default editor (ha-form registered)", () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => {
    document.body.innerHTML = "";
  });

  test.each([
    ["effect", { text: {} }],
    ["bare", { text: {} }],
    ["empty_list", { text: {} }],
    ["mode", { state: { entity_id: "select.mode" } }],
    ["transition", { number: { min: 0 } }],
  ])("the editor for %s uses a selector that works without a target", async (field, selector) => {
    const el = await mountEditing(field);

    const form = el.shadowRoot.querySelector(".default-editor ha-form");
    expect(form.schema).toEqual([{ name: field, selector, required: false }]);
  });

  async function mountEmptied(): Promise<any> {
    const el = await mountEditing("effect", { effect: "rainbow", transition: 3 });
    el.shadowRoot
      .querySelector(".default-editor ha-form")
      .dispatchEvent(
        new CustomEvent("value-changed", { detail: { value: { effect: undefined } } }),
      );
    await el.updateComplete;
    return el;
  }

  test("emptying the field and saving removes the default", async () => {
    const el = await mountEmptied();
    await click(el, "[data-save-default='effect']");

    expect(el.shadowRoot.querySelector("[data-default-summary='effect']")).toBeNull();
    expect(el.shadowRoot.querySelector("[data-set-default='effect']")).not.toBeNull();
    await vi.waitFor(() => expect(api.saveExposedActions).toHaveBeenCalledOnce());
    const saved = (api.saveExposedActions as any).mock.calls[0][1];
    // toStrictEqual: toEqual would accept a leftover `effect: undefined`.
    expect(saved[0].defaults).toStrictEqual({ transition: 3 });
  });

  test("emptying the field and cancelling restores the default", async () => {
    const el = await mountEmptied();
    await click(el, "[data-cancel-default='effect']");

    expect(el.shadowRoot.querySelector("[data-default-summary='effect']").textContent).toContain(
      "rainbow",
    );
    expect(api.saveExposedActions).not.toHaveBeenCalled();
  });
});
