import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

vi.mock("../frontend/src/api", () => ({
  simulateInputs: vi.fn(),
  simulate: vi.fn(),
}));

import "../frontend/src/views/simulator-modal";
import * as api from "../frontend/src/api";

const INPUTS = {
  has_time: true,
  knobs: [
    {
      kind: "entity",
      entity_id: "binary_sensor.motion",
      control: "select",
      options: ["on", "off"],
      live_state: "off",
      attributes: [],
    },
    {
      kind: "entity",
      entity_id: "sensor.count",
      control: "number",
      live_state: "2.0",
      attributes: [],
    },
    {
      kind: "entity",
      entity_id: "calendar.work",
      control: "select",
      options: ["off"],
      live_state: "off",
      attributes: [{ name: "description", control: "text", live_value: "today" }],
    },
    {
      kind: "entity",
      entity_id: "event.boot",
      control: "text",
      live_state: null,
      attributes: [{ name: "event_type", control: "text", live_value: null }],
    },
    {
      kind: "verdict",
      condition: "script",
      key: "k1",
      label: "script.holiday",
      entity_id: "script.holiday",
      live_value: false,
    },
  ],
};

const RESULT = {
  event_id: null,
  timestamp: "2026-12-21T17:30:00+00:00",
  cause: { kind: "simulated", entity_id: null, old: null, new: null, detail: "x" },
  scope_kind: "area",
  scope_id: "kitchen",
  scope_name: "Kitchen",
  category: "g1",
  category_name: "Lights",
  switch_state: "on",
  outcome: "acted",
  winner_name: "Evening",
  actions: [],
  explanation: {
    winner_index: 0,
    scenes: [{ index: 0, name: "Evening", matched: true, evaluated: true, predicates: [] }],
  },
};

async function mount(): Promise<any> {
  vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as any);
  vi.mocked(api.simulate).mockResolvedValue({ result: RESULT, applied_index: null } as any);
  const el: any = document.createElement("ambience-simulator-modal");
  el.hass = {
    callWS: vi.fn(),
    states: { "binary_sensor.motion": { attributes: { friendly_name: "Hall motion" } } },
  };
  el.scope = { scope_kind: "area", scope_id: "kitchen" };
  el.category = "g1";
  el.categoryName = "Lights";
  el.open = true;
  document.body.appendChild(el);
  await el.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await el.updateComplete;
  return el;
}

describe("ambience-simulator-modal", () => {
  let el: any;
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => el?.remove());

  test("opening schedules no redundant update (lit change-in-update)", async () => {
    // updateComplete resolves false iff a reactive property was set inside
    // updated() — the exact condition Lit's change-in-update warning flags. The
    // loading reset must happen in willUpdate, not as a side-effect of the
    // completed update.
    vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as any);
    vi.mocked(api.simulate).mockResolvedValue({ result: RESULT, applied_index: null } as any);
    el = document.createElement("ambience-simulator-modal");
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "kitchen" };
    el.category = "g1";
    el.categoryName = "Lights";
    el.open = true;
    document.body.appendChild(el);
    expect(await el.updateComplete).toBe(true);
  });

  test("renders a friendly-named row per knob with the right control", async () => {
    el = await mount();
    expect(el.shadowRoot.textContent).toContain("Hall motion");
    expect(el.shadowRoot.textContent).toContain("binary_sensor.motion");
    expect(el.shadowRoot.querySelector("select[data-entity='binary_sensor.motion']")).toBeTruthy();
    expect(el.shadowRoot.querySelector("input[data-entity='sensor.count']")).toBeTruthy();
    expect(el.shadowRoot.querySelector('input[type="date"]')).toBeTruthy();
  });

  test("restore button in the When section resets date+time to now", async () => {
    el = await mount();
    const dateInput = el.shadowRoot.querySelector('input[type="date"]');
    const timeInput = el.shadowRoot.querySelector('input[type="time"]');
    dateInput.value = "2000-01-01";
    dateInput.dispatchEvent(new Event("change"));
    timeInput.value = "03:04";
    timeInput.dispatchEvent(new Event("change"));
    await el.updateComplete;
    expect(el._date).toBe("2000-01-01");
    expect(el._time).toBe("03:04");

    const restore = el.shadowRoot.querySelector(".when .reset");
    expect(restore).toBeTruthy();
    // Freeze the clock only across the reset so the expected value is exact and
    // the test never depends on the real wall-clock. _resetWhen reads new Date()
    // synchronously on click, so the frozen time is what lands in the fields.
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 2, 3, 4, 0)); // 2026-01-02 03:04 local
    restore.click();
    vi.useRealTimers();
    await el.updateComplete;
    expect(el._date).toBe("2026-01-02");
    expect(el._time).toBe("03:04");
  });

  test("verdict knob renders a true/false select", async () => {
    el = await mount();
    expect(el.shadowRoot.querySelector("select[data-verdict='script:k1']")).toBeTruthy();
  });

  test("renders an h:m:s For control per entity row", async () => {
    el = await mount();
    expect(el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:h']")).toBeTruthy();
    expect(el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:m']")).toBeTruthy();
    expect(el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:s']")).toBeTruthy();
  });

  test("each For input has an accessible per-part label", async () => {
    el = await mount();
    const h = el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:h']");
    const m = el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:m']");
    const s = el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:s']");
    expect(h.getAttribute("aria-label")).toContain("hours");
    expect(m.getAttribute("aria-label")).toContain("minutes");
    expect(s.getAttribute("aria-label")).toContain("seconds");
  });

  test("Simulate sends the per-entity For duration", async () => {
    el = await mount();
    const m = el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:m']");
    m.value = "5";
    m.dispatchEvent(new Event("change"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const overrides = vi.mocked(api.simulate).mock.calls[0][4];
    expect(overrides["binary_sensor.motion"].for).toEqual({ h: 0, m: 5, s: 0 });
  });

  test("a zero For duration is omitted from the override", async () => {
    el = await mount();
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const overrides = vi.mocked(api.simulate).mock.calls[0][4];
    expect(overrides["binary_sensor.motion"].for).toBeUndefined();
  });

  test("reset restores the For duration to zero", async () => {
    el = await mount();
    const m = el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:m']");
    m.value = "5";
    m.dispatchEvent(new Event("change"));
    await el.updateComplete;
    el.shadowRoot.querySelector("[data-reset='binary_sensor.motion']").click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector("input[data-for='binary_sensor.motion:m']").value).toBe("0");
  });

  test("Simulate sends overrides + verdicts; reset restores live", async () => {
    el = await mount();
    const motion = el.shadowRoot.querySelector("select[data-entity='binary_sensor.motion']");
    motion.value = "on";
    motion.dispatchEvent(new Event("change"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    expect(args[4]["binary_sensor.motion"].state).toBe("on");
    expect(args[5]).toEqual({ script: { k1: false } });
    const reset = el.shadowRoot.querySelector("[data-reset='binary_sensor.motion']");
    reset.click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector("select[data-entity='binary_sensor.motion']").value).toBe(
      "off",
    );
  });

  test("text attribute renders a text input and sends a string override", async () => {
    el = await mount();
    const input = el.shadowRoot.querySelector("input[data-attr='calendar.work:description']");
    expect(input).toBeTruthy();
    expect(input.type).toBe("text");
    input.value = "xxx";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    expect(args[4]["calendar.work"].attributes.description).toBe("xxx");
  });

  test("row title falls back to the registry name for a state-less entity", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "entity",
          entity_id: "remote.cine",
          control: "select",
          options: ["on", "off"],
          live_state: "on",
          attributes: [],
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    vi.mocked(api.simulate).mockResolvedValue({ result: RESULT, applied_index: null } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = {
      callWS: vi.fn(),
      states: {},
      entities: { "remote.cine": { entity_id: "remote.cine", name: "Cine" } },
    };
    el.scope = { scope_kind: "area", scope_id: "lounge" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const title = el.shadowRoot.querySelector(".row-title");
    expect(title?.textContent).toContain("Cine");
    // ...and the title must NOT leak the raw id (proves the fallback ran).
    expect(title?.textContent).not.toContain("remote.cine");
    // The muted detail line still surfaces the raw entity_id.
    expect(el.shadowRoot.querySelector(".row-detail")?.textContent).toContain("remote.cine");
  });

  test("select attribute renders a dropdown of its known values and sends the pick", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "entity",
          entity_id: "remote.cine",
          control: "select",
          options: ["on", "off"],
          live_state: "on",
          attributes: [
            {
              name: "current_activity",
              control: "select",
              live_value: "Nvidia (Projector)",
              options: ["PowerOff", "Nvidia (Projector)", "Watch Apple TV"],
            },
          ],
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    vi.mocked(api.simulate).mockResolvedValue({ result: RESULT, applied_index: null } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "lounge" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const sel = el.shadowRoot.querySelector(
      "select[data-attr='remote.cine:current_activity']",
    ) as HTMLSelectElement;
    expect(sel).toBeTruthy();
    const optionValues = Array.from(sel.querySelectorAll("option")).map((o: any) => o.value);
    expect(optionValues).toEqual(["PowerOff", "Nvidia (Projector)", "Watch Apple TV"]);
    // The live value is preselected (display matches what an untouched Simulate
    // would send) — not the first option.
    expect(sel.value).toBe("Nvidia (Projector)");
    sel.value = "Watch Apple TV";
    sel.dispatchEvent(new Event("change"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    expect(args[4]["remote.cine"].attributes.current_activity).toBe("Watch Apple TV");
  });

  test("attribute-only override on a stateless entity is still sent (no state)", async () => {
    el = await mount();
    const input = el.shadowRoot.querySelector("input[data-attr='event.boot:event_type']");
    input.value = "foo";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const override = vi.mocked(api.simulate).mock.calls[0][4]["event.boot"];
    expect(override.attributes.event_type).toBe("foo");
    expect(override.state).toBeUndefined(); // stateless → no state key
  });

  test("result renders via renderEvaluation", async () => {
    el = await mount();
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".eval")).toBeTruthy();
  });

  test("result action uses the configured exposed-action label (exposedActions threaded through)", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as any);
    vi.mocked(api.simulate).mockResolvedValue({
      result: {
        ...RESULT,
        actions: [{ service: "fado.fade_lights", entity_ids: ["light.k"], params: {} }],
      },
      applied_index: null,
    } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "kitchen" };
    el.category = "g1";
    el.exposedActions = [
      { id: "fado.fade_lights", label: "Fade lights", visible_fields: [], defaults: {} },
    ];
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".result").textContent).toContain("Fade lights");
    expect(el.shadowRoot.querySelector(".result").textContent).not.toContain("Fade lights fado");
  });

  test("result entities are clickable and friendly-named (hass passed through)", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as any);
    vi.mocked(api.simulate).mockResolvedValue({
      result: {
        ...RESULT,
        actions: [{ service: "light.turn_on", entity_ids: ["binary_sensor.motion"], params: {} }],
      },
      applied_index: null,
    } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = {
      callWS: vi.fn(),
      states: { "binary_sensor.motion": { attributes: { friendly_name: "Hall motion" } } },
    };
    el.scope = { scope_kind: "area", scope_id: "kitchen" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    // Expand the result so the "Actions taken" section (with entities) renders.
    el.shadowRoot.querySelector(".result .outcome").click();
    await el.updateComplete;
    const link = el.shadowRoot.querySelector(".result .action-block .entity .entity-link");
    // Friendly name (not the raw id) proves hass was threaded into renderEvaluation.
    expect(link.textContent).toBe("Hall motion");
    let detail: unknown;
    el.addEventListener("hass-more-info", (e: Event) => (detail = (e as CustomEvent).detail));
    link.click();
    expect(detail).toEqual({ entityId: "binary_sensor.motion" });
  });

  // --- render guard: open=false returns nothing ----------------------------

  test("renders nothing when open is false", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "kitchen" };
    el.category = "g1";
    el.open = false;
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".modal")).toBeNull();
    // simulateInputs must NOT have been called (open=false → _load skipped)
    expect(api.simulateInputs).not.toHaveBeenCalled();
  });

  // --- categoryName fallback -----------------------------------------------

  test("header shows category id when categoryName is null", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue({ has_time: false, knobs: [] } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "raw_cat_id";
    el.categoryName = null;
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector("h3").textContent).toContain("raw_cat_id");
  });

  // --- loading error path --------------------------------------------------

  test("shows an error paragraph when simulateInputs rejects", async () => {
    vi.mocked(api.simulateInputs).mockRejectedValue(new Error("network fail"));
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const err = el.shadowRoot.querySelector(".error");
    expect(err).toBeTruthy();
    expect(err.textContent).toContain("network fail");
  });

  // --- _run error path -----------------------------------------------------

  test("shows an error when simulate() rejects", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue({ has_time: false, knobs: [] } as any);
    vi.mocked(api.simulate).mockRejectedValue(new Error("sim boom"));
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const err = el.shadowRoot.querySelector(".error");
    expect(err).toBeTruthy();
    expect(err.textContent).toContain("sim boom");
  });

  // --- _onClose fires a close event ----------------------------------------

  test("close button dispatches a 'close' custom event", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue({ has_time: false, knobs: [] } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const fired: Event[] = [];
    el.addEventListener("close", (e: Event) => fired.push(e));
    el.shadowRoot.querySelector(".close").click();
    expect(fired.length).toBe(1);
  });

  // --- no time section when has_time=false ---------------------------------

  test("does not render the When section when has_time is false", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue({ has_time: false, knobs: [] } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector('input[type="date"]')).toBeNull();
    expect(el.shadowRoot.querySelector('input[type="time"]')).toBeNull();
  });

  // --- no knobs section when knobs=[] --------------------------------------

  test("does not render the Inputs section when there are no knobs", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue({ has_time: false, knobs: [] } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.textContent).not.toContain("Inputs this category depends on");
  });

  // --- number attribute sends coerced number, not string -------------------

  test("number attribute input sends a numeric value in the override", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "entity",
          entity_id: "sensor.temp",
          control: "text",
          live_state: "20",
          attributes: [{ name: "humidity", control: "number", live_value: 50 }],
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const input = el.shadowRoot.querySelector(
      "input[data-attr='sensor.temp:humidity']",
    ) as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.type).toBe("number");
    input.value = "75";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    expect(args[4]["sensor.temp"].attributes.humidity).toBe(75);
    expect(typeof args[4]["sensor.temp"].attributes.humidity).toBe("number");
  });

  // --- number entity control renders a number input -----------------------

  test("number control entity renders a number input (not select)", async () => {
    el = await mount();
    const input = el.shadowRoot.querySelector(
      "input[data-entity='sensor.count']",
    ) as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.type).toBe("number");
    expect(input.classList.contains("num")).toBe(true);
  });

  // --- verdict knob without entity_id (label-only row) --------------------

  test("verdict knob without entity_id renders label text and generic icon", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "verdict",
          condition: "template",
          key: "mykey",
          label: "custom template",
          entity_id: null,
          live_value: true,
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const text = el.shadowRoot.textContent;
    expect(text).toContain("custom template");
    // No entity_id subtitle should be rendered for this knob
    expect(el.shadowRoot.querySelector(".row-detail")).toBeNull();
  });

  // --- _setVerdict and _resetVerdict ----------------------------------------

  test("changing a verdict select updates the sent verdict", async () => {
    el = await mount();
    const sel = el.shadowRoot.querySelector(
      "select[data-verdict='script:k1']",
    ) as HTMLSelectElement;
    // Default is false; change to true
    sel.value = "true";
    sel.dispatchEvent(new Event("change"));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    expect(args[5]).toEqual({ script: { k1: true } });
  });

  test("resetting a verdict restores the live value", async () => {
    el = await mount();
    const sel = el.shadowRoot.querySelector(
      "select[data-verdict='script:k1']",
    ) as HTMLSelectElement;
    // Change away from live (false → true)
    sel.value = "true";
    sel.dispatchEvent(new Event("change"));
    await el.updateComplete;
    // Now reset
    // The last button in a verdict row is the reset
    const buttons = Array.from(
      el.shadowRoot.querySelectorAll(".row button.reset"),
    ) as HTMLButtonElement[];
    // Find the reset for the verdict row (script:k1)
    const verdictReset = buttons.find((b) =>
      b.closest(".row")?.querySelector("select[data-verdict='script:k1']"),
    );
    expect(verdictReset).toBeTruthy();
    verdictReset!.click();
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    expect(args[5]).toEqual({ script: { k1: false } });
  });

  // --- entity row with attributes: last-attr class -------------------------

  test("last attribute row gets the 'last-attr' CSS class", async () => {
    el = await mount();
    // calendar.work has exactly one attribute (description), it should be last-attr
    const attrRows = Array.from(el.shadowRoot.querySelectorAll(".row.attr")) as HTMLElement[];
    const lastAttrRows = attrRows.filter((r) => r.classList.contains("last-attr"));
    expect(lastAttrRows.length).toBeGreaterThan(0);
  });

  // --- entity row without attributes: no has-attrs class ------------------

  test("entity row without attributes does not get 'has-attrs' class", async () => {
    el = await mount();
    // binary_sensor.motion has no attributes
    const rows = Array.from(el.shadowRoot.querySelectorAll(".row")) as HTMLElement[];
    // The motion row should not have has-attrs
    const motionRow = rows.find((r) =>
      r.querySelector("select[data-entity='binary_sensor.motion']"),
    );
    expect(motionRow).toBeTruthy();
    expect(motionRow!.classList.contains("has-attrs")).toBe(false);
  });

  // --- _buildVerdicts ?? fallback (verdicts dict not containing the key) ---

  test("_buildVerdicts falls back to live_value when no manual verdict was set", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "verdict",
          condition: "script",
          key: "fresh",
          label: "fresh key",
          entity_id: null,
          live_value: true,
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    vi.mocked(api.simulate).mockResolvedValue({ result: RESULT, applied_index: null } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    // Manually clear verdicts so the ?? path fires
    el._verdicts = {};
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    const args = vi.mocked(api.simulate).mock.calls[0];
    // Should fall back to live_value=true
    expect(args[5]).toEqual({ script: { fresh: true } });
  });

  // --- entity with multiple attributes: middle attr lacks last-attr class --

  test("entity with multiple attributes: only the last row has last-attr class", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "entity",
          entity_id: "weather.home",
          control: "text",
          live_state: "sunny",
          attributes: [
            { name: "temperature", control: "number", live_value: 20 },
            { name: "humidity", control: "number", live_value: 60 },
          ],
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    vi.mocked(api.simulate).mockResolvedValue({ result: RESULT, applied_index: null } as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const attrRows = Array.from(el.shadowRoot.querySelectorAll(".row.attr")) as HTMLElement[];
    expect(attrRows.length).toBe(2);
    expect(attrRows[0].classList.contains("last-attr")).toBe(false);
    expect(attrRows[1].classList.contains("last-attr")).toBe(true);
  });

  // --- select control with no options field (uses ?? [value]) -------------

  test("select control with no options falls back to rendering just the current value", async () => {
    const inputs = {
      has_time: false,
      knobs: [
        {
          kind: "entity",
          entity_id: "input_select.test",
          control: "select",
          // no options field — should fall back to [value]
          live_state: "option_a",
          attributes: [],
        },
      ],
    };
    vi.mocked(api.simulateInputs).mockResolvedValue(inputs as any);
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const sel = el.shadowRoot.querySelector(
      "select[data-entity='input_select.test']",
    ) as HTMLSelectElement;
    expect(sel).toBeTruthy();
    const options = Array.from(sel.querySelectorAll("option")) as HTMLOptionElement[];
    expect(options.length).toBe(1);
    expect(options[0].value).toBe("option_a");
  });

  // --- error fallback: || String(e) when thrown value has no .message ------

  test("shows stringified error when simulateInputs throws a non-Error", async () => {
    // Throw a plain string (no .message property) to hit the String(e) branch
    vi.mocked(api.simulateInputs).mockRejectedValue("raw string error");
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const err = el.shadowRoot.querySelector(".error");
    expect(err).toBeTruthy();
    expect(err.textContent).toContain("raw string error");
  });

  test("shows stringified error when simulate() throws a non-Error", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue({ has_time: false, knobs: [] } as any);
    vi.mocked(api.simulate).mockRejectedValue("sim string error");
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const err = el.shadowRoot.querySelector(".error");
    expect(err).toBeTruthy();
    expect(err.textContent).toContain("sim string error");
  });

  // --- isConnected guard: load aborts when detached before response --------

  test("_load silently aborts when the element is removed before simulateInputs resolves", async () => {
    let resolveInputs!: (v: any) => void;
    vi.mocked(api.simulateInputs).mockReturnValue(
      new Promise((r) => {
        resolveInputs = r;
      }),
    );
    el = document.createElement("ambience-simulator-modal") as any;
    el.hass = { callWS: vi.fn(), states: {} };
    el.scope = { scope_kind: "area", scope_id: "k" };
    el.category = "g1";
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;
    // Remove before the promise resolves
    el.remove();
    resolveInputs({ has_time: false, knobs: [] });
    await new Promise((r) => setTimeout(r, 0));
    // No error, and the element should still have empty knobs (_load bailed out)
    expect(el._knobs).toEqual([]);
  });

  // --- accumulation, carried debounce context, and Clear -------------------

  test("results accumulate across runs, newest on top", async () => {
    el = await mount();
    vi.mocked(api.simulate).mockResolvedValueOnce({
      result: { ...RESULT, winner_name: "Vacant", outcome: "acted" },
      applied_index: 0,
    } as any);
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    vi.mocked(api.simulate).mockResolvedValueOnce({
      result: { ...RESULT, winner_name: "Vacant", outcome: "debounced", actions: [] },
      applied_index: 0,
    } as any);
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    const evals = el.shadowRoot.querySelectorAll(".eval");
    expect(evals.length).toBe(2);
    // second run carried the first run's applied_index forward as prev_applied (7th arg, index 6)
    expect(vi.mocked(api.simulate).mock.calls[1][6]).toBe(0);
    // newest (debounced) renders first; oldest (acted) last
    expect(evals[0].querySelector(".outcome.debounced")).toBeTruthy();
    expect(evals[1].querySelector(".outcome.acted")).toBeTruthy();
  });

  test("Clear empties the history and resets carried context", async () => {
    el = await mount();
    vi.mocked(api.simulate).mockResolvedValueOnce({
      result: RESULT,
      applied_index: 4,
    } as any);
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".eval")).toBeTruthy();

    el.shadowRoot.querySelector(".clear").click();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector(".eval")).toBeNull();

    // next run starts a fresh sequence (prev_applied null again)
    vi.mocked(api.simulate).mockResolvedValueOnce({ result: RESULT, applied_index: 1 } as any);
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(vi.mocked(api.simulate).mock.calls[1][6]).toBeNull();
  });

  test("a re-entrant Simulate is ignored while a run is in flight", async () => {
    el = await mount();
    // First run stays pending so we can click again mid-flight.
    let resolveFirst: (v: unknown) => void = () => {};
    vi.mocked(api.simulate).mockReturnValueOnce(
      new Promise((r) => {
        resolveFirst = r;
      }) as any,
    );
    el.shadowRoot.querySelector(".runbtn").click();
    await el.updateComplete;
    // Button is disabled while in flight.
    expect((el.shadowRoot.querySelector(".runbtn") as HTMLButtonElement).disabled).toBe(true);
    // A second click while pending must be a no-op — no second simulate call.
    el.shadowRoot.querySelector(".runbtn").click();
    await el.updateComplete;
    expect(vi.mocked(api.simulate).mock.calls.length).toBe(1);
    // Resolving the first run re-enables the button and records exactly one result.
    resolveFirst({ result: RESULT, applied_index: 0 });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect((el.shadowRoot.querySelector(".runbtn") as HTMLButtonElement).disabled).toBe(false);
    expect(el.shadowRoot.querySelectorAll(".eval").length).toBe(1);
  });

  test("a reset mid-flight (category switch) discards the stale result", async () => {
    el = await mount();
    // Run stays pending; we switch category before it resolves.
    let resolveRun: (v: unknown) => void = () => {};
    vi.mocked(api.simulate).mockReturnValueOnce(
      new Promise((r) => {
        resolveRun = r;
      }) as any,
    );
    el.shadowRoot.querySelector(".runbtn").click();
    await el.updateComplete;
    expect((el.shadowRoot.querySelector(".runbtn") as HTMLButtonElement).disabled).toBe(true);

    // Switch category — triggers _beginLoad → _resetResults (bumps the run token,
    // frees the button) and re-fetches the new category's inputs.
    el.category = "g2";
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    // The stale run now resolves against a view that no longer exists.
    resolveRun({ result: RESULT, applied_index: 9 });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;

    // Stale result is discarded, carried context stays reset, button is usable.
    expect(el.shadowRoot.querySelectorAll(".eval").length).toBe(0);
    expect(el._appliedIndex).toBeNull();
    expect((el.shadowRoot.querySelector(".runbtn") as HTMLButtonElement).disabled).toBe(false);
  });
});

describe("review fixes", () => {
  // The prior describe's last tests (accumulate/Clear) call api.simulate and
  // leave call history behind — clear it so this block's assertions on
  // api.simulate's call state aren't order-dependent on what ran before it.
  beforeEach(() => vi.clearAllMocks());

  test("an invalid/cleared date surfaces an error instead of an unhandled rejection", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as never);
    const el: any = document.createElement("ambience-simulator-modal");
    el.hass = { states: {} };
    el.scope = { scope_kind: "area", scope_id: "lr" };
    el.category = "g1";
    document.body.appendChild(el);
    el.open = true;
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    el._date = ""; // the user cleared the native date input
    await el._run();
    await el.updateComplete;
    expect(api.simulate).not.toHaveBeenCalled();
    expect(el._error).not.toBe("");
    el.remove();
  });

  test("Escape closes the modal", async () => {
    vi.mocked(api.simulateInputs).mockResolvedValue(INPUTS as never);
    const el: any = document.createElement("ambience-simulator-modal");
    el.hass = { states: {} };
    el.scope = { scope_kind: "area", scope_id: "lr" };
    el.category = "g1";
    document.body.appendChild(el);
    el.open = true;
    await el.updateComplete;
    let closed = false;
    el.addEventListener("close", () => {
      closed = true;
    });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(closed).toBe(true);
    el.remove();
  });
});

describe("ambience-simulator-modal — knob controls", () => {
  let el: any;
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => el?.remove());

  const lastRun = () => vi.mocked(api.simulate).mock.lastCall!;
  async function run() {
    el.shadowRoot.querySelector(".runbtn").click();
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
  }

  test("typing a state sends it as an override", async () => {
    el = await mount();
    const input = el.shadowRoot.querySelector("input[data-entity='sensor.count']");
    input.value = "42";
    input.dispatchEvent(new Event("input"));
    await run();
    expect(lastRun()[4]["sensor.count"]).toMatchObject({ state: "42" });
  });

  test("an attribute row's reset button restores its live value", async () => {
    el = await mount();
    const input = el.shadowRoot.querySelector("[data-attr='calendar.work:description']");
    input.value = "holiday";
    input.dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(el._values["calendar.work"].attributes.description).toBe("holiday");
    const reset = input.closest(".row-ctrl").querySelector("button.reset");
    reset.click();
    await el.updateComplete;
    expect(el._values["calendar.work"].attributes.description).toBe("today");
    expect(input.value).toBe("today");
  });

  test("home / not_home options read as Home / Away but keep their raw values", async () => {
    const knob = {
      kind: "entity",
      entity_id: "person.sam",
      control: "select",
      options: ["home", "not_home", "gym_club"],
      live_state: "home",
      attributes: [],
    };
    el = await mount();
    el._knobs = [knob];
    await el.updateComplete;
    const options = [...el.shadowRoot.querySelectorAll("select[data-entity='person.sam'] option")];
    expect(options.map((o: any) => [o.value, o.textContent])).toEqual([
      ["home", "Home"],
      ["not_home", "Away"],
      ["gym_club", "Gym club"],
    ]);
  });

  test("a duration part that isn't a positive number counts as 0", async () => {
    el = await mount();
    el._setFor("binary_sensor.motion", "m", 5.9);
    expect(el._values["binary_sensor.motion"].for.m).toBe(5);
    el._setFor("binary_sensor.motion", "m", Number.NaN);
    expect(el._values["binary_sensor.motion"].for.m).toBe(0);
    el._setFor("binary_sensor.motion", "m", -3);
    expect(el._values["binary_sensor.motion"].for.m).toBe(0);
  });

  test("_run() ignores a second call while a run is in flight", async () => {
    el = await mount();
    let finish!: (v: unknown) => void;
    vi.mocked(api.simulate).mockReturnValue(
      new Promise((r) => {
        finish = r;
      }) as any,
    );
    const first = el._run();
    await el._run();
    expect(api.simulate).toHaveBeenCalledTimes(1);
    finish({ result: RESULT, applied_index: null });
    await first;
    expect(el._results).toHaveLength(1);
  });

  test("a run that fails after the history was cleared shows no error", async () => {
    el = await mount();
    let fail!: (e: Error) => void;
    vi.mocked(api.simulate).mockReturnValue(
      new Promise((_, r) => {
        fail = r;
      }) as any,
    );
    const pending = el._run();
    el._clearHistory();
    fail(new Error("late"));
    await pending;
    expect(el._error).toBe("");
  });
});
