import { afterEach, describe, expect, test } from "vitest";
import "../frontend/src/views/sun-predicate-input";
import type { SunPredicate } from "../frontend/src/types";

async function mount(value: SunPredicate = null): Promise<any> {
  const el: any = document.createElement("ambience-sun-predicate-input");
  el.value = value;
  el.hass = {};
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

describe("ambience-sun-predicate-input — between-mode elevation inputs", () => {
  let el: any;
  afterEach(() => el?.remove());

  // Lines 146-148: min input change handler when mode === "between" must
  // carry the existing max through the spread.
  test("editing min input in 'between' mode preserves the existing max", async () => {
    el = await mount({ elevation: { min: 10, max: 40 } });
    let detail: any;
    el.addEventListener("value-changed", (e: Event) => {
      detail = (e as CustomEvent).detail;
    });

    const minInput = el.shadowRoot.querySelector("input.min") as HTMLInputElement;
    minInput.value = "20";
    minInput.dispatchEvent(new Event("change"));

    expect(detail.value).toEqual({ elevation: { min: 20, max: 40 } });
  });

  // Lines 156-158: max input change handler when mode === "between" must
  // carry the existing min through the spread.
  test("editing max input in 'between' mode preserves the existing min", async () => {
    el = await mount({ elevation: { min: 10, max: 40 } });
    let detail: any;
    el.addEventListener("value-changed", (e: Event) => {
      detail = (e as CustomEvent).detail;
    });

    const maxInput = el.shadowRoot.querySelector("input.max") as HTMLInputElement;
    maxInput.value = "50";
    maxInput.dispatchEvent(new Event("change"));

    expect(detail.value).toEqual({ elevation: { min: 10, max: 50 } });
  });
});

describe("ambience-sun-predicate-input — elevation mode and azimuth range", () => {
  let el: any;
  afterEach(() => el?.remove());

  async function pickMode(mode: string) {
    const select = el.shadowRoot.querySelector("select") as HTMLSelectElement;
    select.value = mode;
    select.dispatchEvent(new Event("change"));
    await el.updateComplete;
  }

  test.each([
    ["any", null],
    ["above", { elevation: { min: 10 } }],
    ["below", { elevation: { max: 40 } }],
    ["between", { elevation: { min: 10, max: 40 } }],
  ])("switching to '%s' keeps only the bounds that mode uses", async (mode, expected) => {
    el = await mount({ elevation: { min: 10, max: 40 } });
    await pickMode(mode);
    expect(el.value).toEqual(expected);
  });

  test("a bound the previous mode didn't have starts at 0", async () => {
    el = await mount(null);
    await pickMode("above");
    expect(el.value).toEqual({ elevation: { min: 0 } });
    await pickMode("below");
    expect(el.value).toEqual({ elevation: { max: 0 } });
  });

  test("editing the only bound in 'above' / 'below' mode doesn't invent the other", async () => {
    el = await mount({ elevation: { min: 10 } });
    const min = el.shadowRoot.querySelector("input.min") as HTMLInputElement;
    min.value = "15";
    min.dispatchEvent(new Event("change"));
    expect(el.value).toEqual({ elevation: { min: 15 } });
    await pickMode("below");
    const max = el.shadowRoot.querySelector("input.max") as HTMLInputElement;
    max.value = "25";
    max.dispatchEvent(new Event("change"));
    expect(el.value).toEqual({ elevation: { max: 25 } });
  });

  test("editing the custom azimuth range's end keeps its start", async () => {
    el = await mount({ azimuth: { ranges: [{ from: 90, to: 180 }] } });
    const to = el.shadowRoot.querySelector("input.to") as HTMLInputElement;
    to.value = "200";
    to.dispatchEvent(new Event("change"));
    expect(el.value).toEqual({ azimuth: { ranges: [{ from: 90, to: 200 }] } });
  });
});
