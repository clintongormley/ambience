import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

vi.mock("../frontend/src/api.js", () => ({
  listCategories: vi.fn(async () => [
    { id: "morning", name: "Morning" },
    { id: "blinds", name: "Blinds" },
  ]),
  saveCategories: vi.fn(async () => ({ ok: true })),
  deleteCategory: vi.fn(async () => ({ ok: true })),
}));

import "../frontend/src/views/categories-settings";
import { deleteCategory, saveCategories } from "../frontend/src/api.js";

describe("ambience-categories-settings", () => {
  let el: any;
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => el?.remove());

  async function mount() {
    el = document.createElement("ambience-categories-settings");
    el.hass = {};
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    return el;
  }

  test("renders a row per category, alphabetical by name", async () => {
    el = await mount();
    const rows = Array.from(el.shadowRoot.querySelectorAll("button.category-row")) as HTMLElement[];
    expect(rows.length).toBe(2);
    const names = rows.map((r) => r.querySelector(".row-name")!.textContent!.trim());
    // Stored [Morning, Blinds] → rendered [Blinds, Morning].
    expect(names).toEqual(["Blinds", "Morning"]);
    // Each row has an icon slot and a colour swatch.
    rows.forEach((r) => {
      expect(r.querySelector(".row-icon")).toBeTruthy();
      expect(r.querySelector(".row-swatch")).toBeTruthy();
    });
  });

  test("clicking '+ Add category' opens the modal with a blank name", async () => {
    el = await mount();
    (el.shadowRoot.querySelector("button.add") as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal")).toBeTruthy();
    const input = el.shadowRoot.querySelector("input.name") as HTMLInputElement;
    expect(input.value).toBe("");
  });

  test("adding a category works without crypto.randomUUID (HA over plain HTTP)", async () => {
    // Regression: crypto.randomUUID only exists in secure contexts; over http://
    // it is undefined and the old code threw, making "+ Add category" do nothing
    // (which looked like a hard cap on the number of categories).
    const realCrypto = globalThis.crypto;
    Object.defineProperty(globalThis, "crypto", {
      value: { getRandomValues: realCrypto.getRandomValues.bind(realCrypto) },
      configurable: true,
    });
    try {
      el = await mount();
      (el.shadowRoot.querySelector("button.add") as HTMLButtonElement).click();
      await el.updateComplete;
      expect(el.shadowRoot.querySelector(".modal")).toBeTruthy();
      expect(el._editing.id.length).toBeGreaterThan(0);
    } finally {
      Object.defineProperty(globalThis, "crypto", { value: realCrypto, configurable: true });
    }
  });

  test("saving a valid unique name calls saveCategories and closes the modal", async () => {
    el = await mount();
    el._addCategory();
    await el.updateComplete;
    const input = el.shadowRoot.querySelector("input.name") as HTMLInputElement;
    input.value = "Evening";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    el._save();
    await el.updateComplete;
    expect(saveCategories).toHaveBeenCalledWith(expect.anything(), el._categories);
    expect(el._categories.some((g: any) => g.name === "Evening")).toBe(true);
    expect(el.shadowRoot.querySelector(".modal")).toBeFalsy();
  });

  test("a successful save fires ambience-categories-changed so views refetch", async () => {
    el = await mount();
    const seen = vi.fn();
    window.addEventListener("ambience-categories-changed", seen);
    el._addCategory();
    await el.updateComplete;
    const input = el.shadowRoot.querySelector("input.name") as HTMLInputElement;
    input.value = "Evening";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    el._save();
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    expect(seen).toHaveBeenCalledTimes(1);
    window.removeEventListener("ambience-categories-changed", seen);
  });

  test("saving a blank name shows an error in the modal and does NOT save", async () => {
    el = await mount();
    el._addCategory();
    await el.updateComplete;
    el._save();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal-error")?.textContent).toContain("empty");
    expect(el.shadowRoot.querySelector(".modal")).toBeTruthy();
    expect(saveCategories).not.toHaveBeenCalled();
  });

  test("saving a duplicate name (case-insensitive) shows an error and does NOT save", async () => {
    el = await mount();
    el._addCategory();
    await el.updateComplete;
    const input = el.shadowRoot.querySelector("input.name") as HTMLInputElement;
    input.value = "morning"; // clashes with existing "Morning"
    input.dispatchEvent(new Event("input", { bubbles: true }));
    el._save();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal-error")?.textContent).toContain("same name");
    expect(saveCategories).not.toHaveBeenCalled();
  });

  test("clicking an existing category opens the modal populated with its name", async () => {
    el = await mount();
    // Chips alphabetical: [Blinds, Morning]. Click the first row (Blinds).
    const row = el.shadowRoot.querySelector("button.category-row") as HTMLButtonElement;
    row.click();
    await el.updateComplete;
    const input = el.shadowRoot.querySelector("input.name") as HTMLInputElement;
    expect(input.value).toBe("Blinds");
  });

  test("the modal Delete button calls deleteCategory with the id", async () => {
    el = await mount();
    el._openEditor({ id: "morning", name: "Morning" });
    await el.updateComplete;
    const delBtn = el.shadowRoot.querySelector("button.delete") as HTMLButtonElement;
    expect(delBtn).toBeTruthy();
    delBtn.click();
    expect(deleteCategory).toHaveBeenCalledWith(expect.anything(), "morning");
    await new Promise((r) => setTimeout(r, 0));
    expect(el._categories.map((g: any) => g.id)).toEqual(["blinds"]);
  });

  test("deleting the last category is blocked client-side with a reason", async () => {
    el = await mount();
    el._categories = [{ id: "only", name: "Only" }];
    el._openEditor({ id: "only", name: "Only" });
    await el.updateComplete;
    (el.shadowRoot.querySelector("button.delete") as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal-error")?.textContent).toContain("last category");
    expect(deleteCategory).not.toHaveBeenCalled();
  });

  test("a server delete rejection (category in use) shows the reason and restores the category", async () => {
    // The backend rejects with a stable code; the UI localizes the in-use message.
    (deleteCategory as any).mockRejectedValueOnce({
      code: "category_in_use",
      message: "category 'blinds' still has scenes",
    });
    el = await mount();
    // ensure >1 category so the last-category guard doesn't fire
    el._categories = [
      { id: "blinds", name: "Blinds" },
      { id: "lights", name: "Lights" },
    ];
    el._openEditor({ id: "blinds", name: "Blinds" });
    await el.updateComplete;
    (el.shadowRoot.querySelector("button.delete") as HTMLButtonElement).click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal-error")?.textContent).toContain("still has scenes");
    expect(el._categories.some((g: any) => g.id === "blinds")).toBe(true); // restored
  });

  test("a server delete rejection (last category, concurrent-delete race) shows the localized reason and restores", async () => {
    // Local count > 1 so the client guard doesn't fire, but the server has only
    // one left (another client deleted concurrently) and refuses with code=category_last.
    (deleteCategory as any).mockRejectedValueOnce({
      code: "category_last",
      message: "cannot delete the last category",
    });
    el = await mount();
    el._categories = [
      { id: "blinds", name: "Blinds" },
      { id: "lights", name: "Lights" },
    ];
    el._openEditor({ id: "blinds", name: "Blinds" });
    await el.updateComplete;
    (el.shadowRoot.querySelector("button.delete") as HTMLButtonElement).click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    // The localized message (not the raw server string) must be shown.
    expect(el.shadowRoot.querySelector(".modal-error")?.textContent).toContain("You can't delete");
    expect(el._categories.some((g: any) => g.id === "blinds")).toBe(true); // restored
  });

  test("a server save rejection reverts the optimistic category change", async () => {
    // _save optimistically updates _categories and closes the modal; if the
    // server then refuses, the local list must roll back (it previously kept the
    // rejected edit, leaving the UI out of sync with the store).
    (saveCategories as any).mockRejectedValueOnce({ message: "save failed" });
    el = await mount();
    el._categories = [
      { id: "blinds", name: "Blinds" },
      { id: "lights", name: "Lights" },
    ];
    el._openEditor({ id: "blinds", name: "Blinds" });
    await el.updateComplete;
    el._editing = { id: "blinds", name: "Shades" };
    el._save();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    // The optimistic rename is rolled back to the persisted value.
    expect(el._categories.find((g: any) => g.id === "blinds")?.name).toBe("Blinds");
    expect(el._categories.some((g: any) => g.name === "Shades")).toBe(false);
  });

  test("a new (unsaved) category's modal has no Delete button", async () => {
    el = await mount();
    el._addCategory();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector("button.delete")).toBeFalsy();
  });

  test("selecting a colour swatch then saving persists the color id", async () => {
    el = await mount();
    el._addCategory();
    await el.updateComplete;
    const input = el.shadowRoot.querySelector("input.name") as HTMLInputElement;
    input.value = "Greens";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const green = el.shadowRoot.querySelector('button.swatch[title="Green"]') as HTMLButtonElement;
    expect(green).toBeTruthy();
    green.click();
    await el.updateComplete;
    el._save();
    await el.updateComplete;
    const saved = el._categories.find((g: any) => g.name === "Greens");
    expect(saved.color).toBe("green");
    expect(saveCategories).toHaveBeenCalledWith(expect.anything(), el._categories);
  });

  test("clicking the overlay background closes the modal", async () => {
    el = await mount();
    el._addCategory();
    await el.updateComplete;
    const overlay = el.shadowRoot.querySelector(".overlay") as HTMLElement;
    overlay.click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal")).toBeFalsy();
  });

  test("renders a help tooltip trigger", async () => {
    el = await mount();
    expect(el.shadowRoot.querySelector("ambience-help")).not.toBeNull();
  });
});

describe("ambience-categories-settings — editor controls", () => {
  let el: any;
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => el?.remove());

  async function openBlinds() {
    el = document.createElement("ambience-categories-settings");
    el.hass = {};
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    el.shadowRoot.querySelector("button.category-row").click();
    await el.updateComplete;
  }

  async function setIcon(icon: string) {
    const input = el.shadowRoot.querySelector("input.icon-input") as HTMLInputElement;
    input.value = icon;
    input.dispatchEvent(new Event("change"));
    await el.updateComplete;
  }

  async function save() {
    el.shadowRoot.querySelector(".modal-footer button.primary").click();
    await el.updateComplete;
  }

  const savedBlinds = () =>
    vi.mocked(saveCategories).mock.lastCall![1].find((c) => c.id === "blinds");

  test("the icon and Save button persist the icon, which then shows on its row", async () => {
    await openBlinds();
    await setIcon("mdi:blinds");
    await save();
    expect(savedBlinds()).toMatchObject({ name: "Blinds", icon: "mdi:blinds" });
    expect(el.shadowRoot.querySelector(".modal")).toBeNull();
    const icon = el.shadowRoot.querySelector(".category-row .row-icon ha-icon");
    expect(icon.getAttribute("icon")).toBe("mdi:blinds");
  });

  test("clearing the icon and colour removes both from the saved category", async () => {
    await openBlinds();
    await setIcon("mdi:blinds");
    el.shadowRoot.querySelector(".swatch:not(.none)").click();
    await el.updateComplete;
    expect(el._editing.color).toBeTruthy();
    await setIcon("");
    el.shadowRoot.querySelector(".swatch.none").click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".swatch.none").getAttribute("aria-pressed")).toBe("true");
    await save();
    expect(savedBlinds()!.icon).toBeUndefined();
    expect(savedBlinds()!.color).toBeUndefined();
  });

  test("the modal's close button discards the edit", async () => {
    await openBlinds();
    await setIcon("mdi:blinds");
    el.shadowRoot.querySelector(".modal-header button.close").click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal")).toBeNull();
    expect(el.shadowRoot.querySelector(".category-row .row-icon ha-icon")).toBeNull();
    expect(saveCategories).not.toHaveBeenCalled();
  });

  test("an unexpected delete failure shows the server's message", async () => {
    await openBlinds();
    vi.mocked(deleteCategory).mockRejectedValueOnce(new Error("disk full"));
    el.shadowRoot.querySelector("button.delete").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal-error").textContent).toContain("disk full");
    expect(el.shadowRoot.querySelectorAll(".category-row")).toHaveLength(2);
  });
});
