import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

vi.mock("../frontend/src/api.js", () => ({
  downloadAiBundle: vi.fn(async () => {}),
  getScopeConfig: vi.fn(async () => ({
    scenes: [{ name: "Existing", category: "general", when: {}, actions: [] }],
  })),
  listCategories: vi.fn(async () => [{ id: "general", name: "General" }]),
  saveCategories: vi.fn(async () => ({ ok: true })),
  validateScopeConfig: vi.fn(async () => {}),
  saveScopeConfig: vi.fn(async () => ({ ok: true, config: { scenes: [] } })),
}));

import "../frontend/src/views/import-view";
import {
  downloadAiBundle,
  saveCategories,
  saveScopeConfig,
  validateScopeConfig,
} from "../frontend/src/api.js";

const MERGE_BLOCK = `
ambience_import: 1
scope: { kind: area, id: living_room }
category: { id: movie_night, name: Movie Night }
scenes:
  - { name: Existing, category: general, when: {}, actions: [] }
  - { name: Film, category: movie_night, when: {}, actions: [] }
`;

const UNKNOWN_CATEGORY_BLOCK = `
ambience_import: 1
scope: { kind: house }
scenes:
  - { name: Orphan, category: ghost, when: {}, actions: [] }
`;

describe("ambience-import-config", () => {
  let el: any;
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => el?.remove());

  async function mount() {
    el = document.createElement("ambience-import-config");
    el.hass = { language: "en" };
    document.body.appendChild(el);
    await el.updateComplete;
    return el;
  }

  // Upload a file — the only input now. Reading it auto-previews (no paste box,
  // no separate Preview button), so this awaits the file read + the preview's
  // getScopeConfig/listCategories.
  async function uploadAndPreview(block: string) {
    const input = el.shadowRoot.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File([block], "ambience-import.yaml", { type: "text/yaml" });
    Object.defineProperty(input, "files", { value: [file], configurable: true });
    input.dispatchEvent(new Event("change"));
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
  }

  function confirmButton() {
    return el.shadowRoot.querySelector("button.confirm") as HTMLButtonElement;
  }

  test("lays out the three steps and marks the feature Beta", async () => {
    el = await mount();
    const text = (el.shadowRoot.textContent || "").toLowerCase();
    expect(text).toContain("beta");
    expect(text).toContain("install");
    expect(text).toContain("download");
    expect(text).toContain("upload");
    const link = el.shadowRoot.querySelector(".steps a.help-link") as HTMLAnchorElement;
    expect(link.getAttribute("href")).toContain("download-and-paste");
    expect(link.getAttribute("target")).toBe("_blank");
    // No paste box — upload is the only input.
    expect(el.shadowRoot.querySelector("textarea")).toBeFalsy();
    expect(el.shadowRoot.querySelector('input[type="file"]')).toBeTruthy();
  });

  test("recommends the live MCP server, linking to the setup docs, and keeps the paste flow", async () => {
    el = await mount();
    const text = (el.shadowRoot.textContent || "").toLowerCase();
    expect(text).toContain("mcp server");
    // The MCP path is the first of the two peer sections.
    const sections = el.shadowRoot.querySelectorAll("section.path");
    const mcpLink = sections[0].querySelector("a.help-link") as HTMLAnchorElement;
    expect(mcpLink.getAttribute("href")).toContain("ai/mcp-server");
    expect(mcpLink.getAttribute("target")).toBe("_blank");
    // The download/paste flow stays as the no-install fallback.
    expect(el.shadowRoot.querySelector("button.download")).toBeTruthy();
  });

  test("presents the two authoring paths as sibling sections split by a rule", async () => {
    el = await mount();
    const root = el.shadowRoot;

    // Two peers, and the old highlighted callout is gone.
    const sections = root.querySelectorAll("section.path");
    expect(sections.length).toBe(2);
    expect(root.querySelector(".mcp")).toBeFalsy();
    expect(root.querySelector(".paste-heading")).toBeFalsy();

    // Exactly one rule, sitting between the two sections.
    expect(root.querySelectorAll("hr.path-divider").length).toBe(1);
    const order = Array.from(root.querySelectorAll("section.path, hr.path-divider")).map((n) =>
      n.tagName.toLowerCase(),
    );
    expect(order).toEqual(["section", "hr", "section"]);

    // MCP comes first and carries the Recommended pill in its heading.
    const pill = sections[0].querySelector(".section-heading .pill.recommended");
    expect(pill).toBeTruthy();
    expect((pill?.textContent || "").toLowerCase()).toContain("recommended");

    // The paste section keeps its wording and its three steps.
    expect((sections[1].textContent || "").toLowerCase()).toContain("alternatively");
    expect(sections[1].querySelectorAll("ol.steps > li").length).toBe(3);

    // The feedback aside survives, still boxed.
    expect(root.querySelector(".feedback")).toBeTruthy();
  });

  test("boxes the recommended MCP section like the feedback aside, keeping the paste flow plain", async () => {
    el = await mount();
    const sections = el.shadowRoot.querySelectorAll("section.path");
    // The MCP section and the feedback aside share the same card box treatment.
    expect(sections[0].classList.contains("card")).toBe(true);
    expect(el.shadowRoot.querySelector(".feedback")?.classList.contains("card")).toBe(true);
    // The download/paste section stays a plain, unboxed section.
    expect(sections[1].classList.contains("card")).toBe(false);
  });

  test("puts the MCP setup link in its own paragraph below the description", async () => {
    el = await mount();
    const mcp = el.shadowRoot.querySelectorAll("section.path")[0];
    const paras = mcp.querySelectorAll(".section-body p");
    expect(paras.length).toBe(2);
    // The description is the first paragraph and does not contain the link.
    expect((paras[0].textContent || "").toLowerCase()).toContain("fastest authoring");
    expect(paras[0].querySelector("a.help-link")).toBeFalsy();
    // The setup link stands alone in the second paragraph.
    const link = paras[1].querySelector("a.help-link") as HTMLAnchorElement;
    expect(link).toBeTruthy();
    expect(link.getAttribute("href")).toContain("ai/mcp-server");
  });

  test("invites feedback when the AI gets it wrong, linking to GitHub issues", async () => {
    el = await mount();
    expect((el.shadowRoot.textContent || "").toLowerCase()).toContain("better than the ai");
    const link = el.shadowRoot.querySelector("a.fb-link") as HTMLAnchorElement;
    expect(link.getAttribute("href")).toContain("github.com");
    expect(link.getAttribute("href")).toContain("issues");
    expect(link.getAttribute("target")).toBe("_blank");
  });

  test("the download button fetches the AI bundle", async () => {
    el = await mount();
    (el.shadowRoot.querySelector("button.download") as HTMLButtonElement).click();
    expect(downloadAiBundle).toHaveBeenCalledOnce();
  });

  test("uploading a valid file previews adds, updates and a new category", async () => {
    el = await mount();
    await uploadAndPreview(MERGE_BLOCK);
    const panel = el.shadowRoot.querySelector(".preview-panel");
    expect(panel).toBeTruthy();
    const text = panel.textContent as string;
    expect(text).toContain("Existing"); // update
    expect(text).toContain("Film"); // add
    expect(text).toContain("Movie Night"); // new category to create
  });

  test("uploading an invalid file shows an error and no preview", async () => {
    el = await mount();
    await uploadAndPreview("not a valid block");
    expect(el.shadowRoot.querySelector(".error")).toBeTruthy();
    expect(el.shadowRoot.querySelector(".preview-panel")).toBeFalsy();
  });

  test("confirming creates the new category, validates and saves the merged config", async () => {
    el = await mount();
    await uploadAndPreview(MERGE_BLOCK);
    confirmButton().click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    expect(saveCategories).toHaveBeenCalledOnce();
    const savedCats = (saveCategories as any).mock.calls[0][1];
    expect(savedCats.map((c: any) => c.id)).toContain("movie_night");

    expect(validateScopeConfig).toHaveBeenCalledOnce();
    expect(saveScopeConfig).toHaveBeenCalledOnce();
    const [, scope, config] = (saveScopeConfig as any).mock.calls[0];
    expect(scope).toEqual({ kind: "area", id: "living_room" });
    expect(config.scenes.map((s: any) => s.name)).toEqual(["Existing", "Film"]);
  });

  test("broadcasts refresh events so the panel shows the import without a manual reload", async () => {
    el = await mount();
    const seen = new Set<string>();
    const handler = (e: Event) => {
      seen.add(e.type);
    };
    window.addEventListener("ambience-categories-changed", handler);
    window.addEventListener("ambience-config-imported", handler);
    try {
      await uploadAndPreview(MERGE_BLOCK); // declares a new movie_night category
      confirmButton().click();
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;
      expect(seen.has("ambience-config-imported")).toBe(true);
      expect(seen.has("ambience-categories-changed")).toBe(true);
    } finally {
      window.removeEventListener("ambience-categories-changed", handler);
      window.removeEventListener("ambience-config-imported", handler);
    }
  });

  test("a scene referencing an unknown category blocks the import", async () => {
    el = await mount();
    await uploadAndPreview(UNKNOWN_CATEGORY_BLOCK);
    expect(confirmButton().disabled).toBe(true);
  });
});

describe("ambience-import-config — failures and imports without a new category", () => {
  let el: any;
  beforeEach(async () => {
    vi.clearAllMocks();
    el = document.createElement("ambience-import-config");
    el.hass = { language: "en" };
    document.body.appendChild(el);
    await el.updateComplete;
  });
  afterEach(() => el?.remove());

  const settle = async () => {
    for (let i = 0; i < 2; i++) {
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;
    }
  };
  const errorText = () => el.shadowRoot.querySelector(".error")?.textContent ?? "";

  async function upload(file: unknown) {
    const input = el.shadowRoot.querySelector('input[type="file"]') as HTMLInputElement;
    Object.defineProperty(input, "files", { value: file ? [file] : [], configurable: true });
    input.dispatchEvent(new Event("change"));
    await settle();
  }

  const HOUSE_BLOCK = `
ambience_import: 1
scope: { kind: house }
scenes:
  - { category: general, when: {}, actions: [] }
`;

  test("a failed bundle download shows the error until a retry works", async () => {
    vi.mocked(downloadAiBundle).mockRejectedValueOnce(new Error("no bundle"));
    el.shadowRoot.querySelector("button.download").click();
    await settle();
    expect(errorText()).toContain("no bundle");
    el.shadowRoot.querySelector("button.download").click();
    await settle();
    expect(errorText()).toBe("");
  });

  test("a file that can't be read shows the error and no preview", async () => {
    await upload({ text: () => Promise.reject(new Error("unreadable")) });
    expect(errorText()).toContain("unreadable");
    expect(el.shadowRoot.querySelector(".preview-panel")).toBeNull();
  });

  test("cancelling the file picker keeps the current preview", async () => {
    await upload(new File([HOUSE_BLOCK], "a.yaml"));
    await upload(null);
    const panel = el.shadowRoot.querySelector(".preview-panel");
    expect(panel.textContent).toContain("(unnamed)");
  });

  test("importing into an existing category doesn't touch the category list", async () => {
    const seen = vi.fn();
    window.addEventListener("ambience-categories-changed", seen);
    try {
      await upload(new File([HOUSE_BLOCK], "a.yaml"));
      el.shadowRoot.querySelector("button.confirm").click();
      await settle();
    } finally {
      window.removeEventListener("ambience-categories-changed", seen);
    }
    expect(saveScopeConfig).toHaveBeenCalledTimes(1);
    expect(saveCategories).not.toHaveBeenCalled();
    expect(seen).not.toHaveBeenCalled();
    expect(el.shadowRoot.querySelector(".done")).not.toBeNull();
  });

  test("a refused import shows the error and can be retried", async () => {
    await upload(new File([HOUSE_BLOCK], "a.yaml"));
    vi.mocked(validateScopeConfig).mockRejectedValueOnce(new Error("bad shape"));
    el.shadowRoot.querySelector("button.confirm").click();
    await settle();
    expect(errorText()).toContain("bad shape");
    expect(saveScopeConfig).not.toHaveBeenCalled();
    expect(el.shadowRoot.querySelector("button.confirm").disabled).toBe(false);
    el.shadowRoot.querySelector("button.confirm").click();
    await settle();
    expect(saveScopeConfig).toHaveBeenCalledTimes(1);
    expect(errorText()).toBe("");
    expect(el.shadowRoot.querySelector(".done")).not.toBeNull();
  });
});
