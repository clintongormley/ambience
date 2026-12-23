import { afterEach, expect, test, vi } from "vitest";

const schema = vi.hoisted(() => ({
  target: { entity: [{ domain: ["light"] }] },
  fields: {
    effect: { selector: { state: { attribute: "effect" } } },
    effects: { selector: { state: { attribute: "effect", multiple: true } } },
    mode: { selector: { state: { entity_id: "select.mode" } } },
    transition: { selector: { number: { min: 0 } } },
  },
}));

vi.mock("../frontend/src/api.js", () => ({
  listExposedActions: vi.fn(async () => [
    { id: "light.turn_on", label: "", visible_fields: [], defaults: {} },
  ]),
  listServices: vi.fn(async () => []),
  getServiceSchema: vi.fn(async () => schema),
  saveExposedActions: vi.fn(async () => ({ ok: true })),
  getInstallId: vi.fn(async () => "test-install"),
}));

import "../frontend/src/views/actions-settings";

customElements.define("ha-form", class extends HTMLElement {});

afterEach(() => {
  document.body.innerHTML = "";
});

// No entity is targeted in settings, and HA disables a `state` selector that has
// no entity to read its options from.
test.each([
  ["effect", { text: {} }],
  ["effects", { text: { multiple: true } }],
  ["mode", { state: { entity_id: "select.mode" } }],
  ["transition", { number: { min: 0 } }],
])(
  "the default editor for %s uses a selector that works without a target",
  async (field, selector) => {
    const el = document.createElement("ambience-actions-settings") as any;
    el.hass = {};
    document.body.appendChild(el);
    await vi.waitFor(() => expect(el.shadowRoot.querySelector(".card-header")).not.toBeNull());
    el.shadowRoot.querySelector(".card-header").click();
    await el.updateComplete;
    el.shadowRoot.querySelector(`[data-set-default='${field}']`).click();
    await el.updateComplete;

    const form = el.shadowRoot.querySelector(".default-editor ha-form") as any;
    expect(form.schema).toEqual([{ name: field, selector, required: false }]);
  },
);
