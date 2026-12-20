import { beforeEach, describe, expect, test, vi } from "vitest";

// Mock the lazy loader so importing the card never pulls in the heavy chunk.
vi.mock("../frontend/src/lazy-frontend", () => ({
  loadFrontend: vi.fn().mockResolvedValue(undefined),
}));

import { loadFrontend } from "../frontend/src/lazy-frontend";
import "../frontend/src/card";

describe("<ambience-card>", () => {
  beforeEach(() => {
    vi.mocked(loadFrontend).mockClear();
  });

  test("registers a customCards entry of type ambience-card", () => {
    const cards = (window as unknown as { customCards: Array<{ type: string }> }).customCards;
    expect(cards.some((c) => c.type === "ambience-card")).toBe(true);
  });

  test("defines the <ambience-card> element but NOT the heavy <ambience-frontend>", () => {
    expect(customElements.get("ambience-card")).toBeTypeOf("function");
    expect(customElements.get("ambience-frontend")).toBeUndefined();
  });

  test("setConfig triggers the lazy load and appends an <ambience-frontend> child", async () => {
    const el = document.createElement("ambience-card") as HTMLElement & {
      setConfig: (c: object) => void;
    };
    document.body.appendChild(el);
    el.setConfig({ type: "custom:ambience-card" });
    await Promise.resolve();
    await Promise.resolve();
    expect(loadFrontend).toHaveBeenCalled();
    expect(el.querySelector("ambience-frontend")).not.toBeNull();
  });

  test("forwards hass to the inner element once created", async () => {
    const el = document.createElement("ambience-card") as HTMLElement & {
      setConfig: (c: object) => void;
      hass: unknown;
    };
    document.body.appendChild(el);
    el.setConfig({ type: "custom:ambience-card" });
    await Promise.resolve();
    await Promise.resolve();
    const fake = { foo: 1 };
    el.hass = fake;
    const inner = el.querySelector("ambience-frontend") as HTMLElement & { hass?: unknown };
    expect(inner.hass).toBe(fake);
  });

  test("applies hass set before setConfig once the inner element is created", async () => {
    const el = document.createElement("ambience-card") as HTMLElement & {
      setConfig: (c: object) => void;
      hass: unknown;
    };
    const fake = { foo: 2 };
    el.hass = fake; // set BEFORE setConfig
    document.body.appendChild(el);
    el.setConfig({ type: "custom:ambience-card" });
    await Promise.resolve();
    await Promise.resolve();
    const inner = el.querySelector("ambience-frontend") as HTMLElement & { hass?: unknown };
    expect(inner.hass).toBe(fake);
  });

  test("renders as a block so it fills its dashboard cell (not inline)", () => {
    const el = document.createElement("ambience-card") as HTMLElement;
    document.body.appendChild(el);
    expect(el.style.display).toBe("block");
  });

  test("drops the reading-column width cap so it fills its cell", () => {
    const el = document.createElement("ambience-card") as HTMLElement;
    document.body.appendChild(el);
    expect(el.style.getPropertyValue("--ambience-content-max-width")).toBe("none");
  });

  test("getGridOptions requests full width + content height (Sections layout)", () => {
    const el = document.createElement("ambience-card") as HTMLElement & {
      getGridOptions: () => Record<string, unknown>;
    };
    const opts = el.getGridOptions();
    expect(opts.columns).toBe("full");
    expect(opts.rows).toBe("auto");
    expect(typeof opts.min_columns).toBe("number");
  });

  test("getStubConfig returns an object and getCardSize returns a number", () => {
    const Ctor = customElements.get("ambience-card") as unknown as {
      getStubConfig: () => object;
    };
    expect(Ctor.getStubConfig()).toEqual({});
    const el = document.createElement("ambience-card") as HTMLElement & {
      getCardSize: () => number;
    };
    expect(el.getCardSize()).toBe(12);
  });
});

describe("<ambience-card> lazy-load failure", () => {
  test("a failed load is caught, shows a hint, and a later setConfig retries", async () => {
    // The card logs the load failure via console.error (a real production
    // diagnostic). Suppress it so the deliberately-injected failure doesn't dump
    // a stack to the test output, but assert the diagnostic actually fired.
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(loadFrontend).mockRejectedValueOnce(new Error("network boom"));
    const el = document.createElement("ambience-card") as HTMLElement & {
      setConfig: (c: object) => void;
    };
    document.body.appendChild(el);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    // The rejection was handled (no inner element, a visible hint instead).
    expect(el.querySelector("ambience-frontend")).toBeNull();
    expect(el.textContent ?? "").not.toBe("");

    // lazy-frontend un-memoises failures; the next setConfig retries cleanly.
    el.setConfig({ type: "custom:ambience-card" });
    await Promise.resolve();
    await Promise.resolve();
    expect(el.querySelector("ambience-frontend")).not.toBeNull();
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
    el.remove();
  });
});

describe("<ambience-card> — hass and registration", () => {
  test("hass reads back what the dashboard set", () => {
    const el = document.createElement("ambience-card") as HTMLElement & { hass: unknown };
    const hass = { states: {} };
    el.hass = hass;
    expect(el.hass).toBe(hass);
  });

  test("loading the card script twice lists the card once, beside other cards", async () => {
    const w = window as unknown as { customCards: Array<{ type: string }> };
    const original = w.customCards;
    w.customCards = [...original, { type: "other-card" }];
    try {
      vi.resetModules();
      await import("../frontend/src/card");
      expect(w.customCards.map((c) => c.type)).toEqual(["ambience-card", "other-card"]);
    } finally {
      w.customCards = original;
    }
  });
});
