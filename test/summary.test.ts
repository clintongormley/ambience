import { describe, expect, test } from "vitest";
import { AMBIENCE_STRINGS_BY_LOCALE } from "../frontend/src/i18n-data";
import {
  fmtLuxBand,
  formatArgValue,
  sceneDisplayName,
  selectorUnit,
  summariseAction,
  summariseBlocker,
  summariseCondition,
  summariseDay,
  summariseLux,
  summariseOccupancy,
  summarisePeople,
  summariseScript,
  summariseState,
  summariseSun,
  summariseTemplate,
  summariseTimeOfDay,
  summariseUnavailable,
  summariseWeather,
} from "../frontend/src/summary";
import type {
  ActionSpec,
  DayPredicate,
  ExposedAction,
  OccupancyPredicate,
  PeoplePredicate,
  PeriodStoreView,
  Scene,
  ServiceSchema,
  StatePredicate,
  SunPredicate,
} from "../frontend/src/types";

const noLocalize = { localize: () => undefined };

const periods: PeriodStoreView = {
  builtins: {
    afternoon: {
      from: { kind: "sun", anchor: "noon", offset_min: 60 },
      to: { kind: "sun", anchor: "sunset", offset_min: -30 },
    },
  },
  custom: {},
  hidden: [],
};

describe("sceneDisplayName", () => {
  test("returns the name when set", () => {
    expect(sceneDisplayName({ name: "My scene", when: {}, actions: [] })).toBe("My scene");
  });

  test("falls back to the default when name is empty", () => {
    expect(sceneDisplayName({ name: "", when: {}, actions: [] })).toBe("New scene");
  });

  test("uses custom default placeholder", () => {
    expect(sceneDisplayName({ name: "", when: {}, actions: [] }, "Scene 3")).toBe("Scene 3");
  });

  test("treats whitespace-only name as empty", () => {
    expect(sceneDisplayName({ name: "   ", when: {}, actions: [] })).toBe("New scene");
  });

  test("ignores a mode predicate — name is the only identifier", () => {
    expect(sceneDisplayName({ name: "", when: { mode: "movie" }, actions: [] })).toBe("New scene");
  });
});

describe("summariseCondition", () => {
  test("null predicate renders as '(any)'", () => {
    expect(summariseCondition("mode", null, { hass: noLocalize, periods })).toBe("(any)");
  });

  test("mode predicate renders as the raw string", () => {
    expect(summariseCondition("mode", "movie", { hass: noLocalize, periods })).toBe("movie");
  });

  test("time_of_day predicate delegates to summariseTimeOfDay", () => {
    expect(
      summariseCondition("time_of_day", { period: "afternoon" }, { hass: noLocalize, periods }),
    ).toBe("Afternoon");
  });

  test("people predicate delegates to summarisePeople (not [object Object])", () => {
    expect(
      summariseCondition(
        "people",
        { quant: "nobody", where: "home" },
        { hass: noLocalize, periods },
      ),
    ).toBe("Nobody is at Home");
  });

  test("template predicate renders the template string (not [object Object])", () => {
    expect(
      summariseCondition(
        "template",
        { template: "{{ is_state('x','on') }}" },
        { hass: noLocalize, periods },
      ),
    ).toBe("{{ is_state('x','on') }}");
  });

  test("null template predicate renders as '(any)'", () => {
    expect(summariseCondition("template", null, { hass: noLocalize, periods })).toBe("(any)");
  });

  test("unavailable predicate delegates to summariseUnavailable (not [object Object])", () => {
    expect(
      summariseCondition("unavailable", { entities: ["binary_sensor.a"] }, { hass: noLocalize }),
    ).toBe("binary_sensor.a is unavailable");
  });

  test("unavailable with multiple entities reads 'Any of (...) is unavailable'", () => {
    expect(
      summariseCondition(
        "unavailable",
        { entities: ["binary_sensor.a", "light.b"] },
        { hass: noLocalize },
      ),
    ).toBe("Any of (binary_sensor.a, light.b) is unavailable");
  });

  test("unavailable with no entities renders as 'any'", () => {
    expect(summariseCondition("unavailable", { entities: [] }, { hass: noLocalize })).toBe("any");
  });
});

describe("summarisePeople", () => {
  const hassPeople = {
    localize: () => undefined,
    states: {
      "person.alice": { attributes: { friendly_name: "Alice" } },
      "person.bob": { attributes: { friendly_name: "Bob" } },
      "person.clinton": { attributes: { friendly_name: "Clinton" } },
      "zone.work": { attributes: { friendly_name: "Work" } },
    },
  };

  test("null predicate renders as 'any'", () => {
    expect(summarisePeople(null)).toBe("any");
  });

  test("base modes (no who key) render as 'X is at Home'", () => {
    expect(summarisePeople({ quant: "everyone", where: "home" })).toBe("Everybody is at Home");
    expect(summarisePeople({ quant: "any", where: "home" })).toBe("Anybody is at Home");
    expect(summarisePeople({ quant: "nobody", where: "home" })).toBe("Nobody is at Home");
  });

  test("empty predicate reads as anybody at home, as the engine evaluates it", () => {
    expect(summarisePeople({})).toBe("Anybody is at Home");
  });

  test("negate renders as 'is not at <Location>'", () => {
    expect(summarisePeople({ quant: "everyone", where: "home", negate: true })).toBe(
      "Everybody is not at Home",
    );
    expect(
      summarisePeople(
        { who: ["person.alice", "person.bob"], quant: "any", where: "zone.work", negate: true },
        { hass: hassPeople },
      ),
    ).toBe("Any of: (Alice, Bob) is not at Work");
  });

  test("X-of modes (multi-person) show the mode label and names in parens", () => {
    expect(
      summarisePeople(
        { who: ["person.clinton", "person.alice"], quant: "nobody", where: "home" },
        { hass: hassPeople },
      ),
    ).toBe("None of: (Clinton, Alice) is at Home");
    expect(
      summarisePeople(
        { who: ["person.alice", "person.bob"], quant: "everyone", where: "home" },
        { hass: hassPeople },
      ),
    ).toBe("All of: (Alice, Bob) is at Home");
    expect(
      summarisePeople(
        { who: ["person.alice", "person.bob"], quant: "any", where: "home" },
        { hass: hassPeople },
      ),
    ).toBe("Any of: (Alice, Bob) is at Home");
  });

  test("single-person list drops the wrapper: '<Name> is [not] at <Location>'", () => {
    // any: positive.
    expect(
      summarisePeople(
        { who: ["person.clinton"], quant: "any", where: "home" },
        { hass: hassPeople },
      ),
    ).toBe("Clinton is at Home");
    // nobody: effectiveNot true → "is not at".
    expect(
      summarisePeople(
        { who: ["person.clinton"], quant: "nobody", where: "home" },
        { hass: hassPeople },
      ),
    ).toBe("Clinton is not at Home");
    // everyone + negate:true → effectiveNot true → "is not at".
    expect(
      summarisePeople(
        { who: ["person.alice"], quant: "everyone", where: "zone.work", negate: true },
        { hass: hassPeople },
      ),
    ).toBe("Alice is not at Work");
    // nobody + negate:true → XOR resolves to false → "is at".
    expect(
      summarisePeople(
        { who: ["person.clinton"], quant: "nobody", where: "home", negate: true },
        { hass: hassPeople },
      ),
    ).toBe("Clinton is at Home");
  });

  test("single-person list keeps the 'for' suffix", () => {
    expect(
      summarisePeople(
        { who: ["person.clinton"], quant: "any", where: "home", for: { h: 0, m: 10, s: 0 } },
        { hass: hassPeople },
      ),
    ).toBe("Clinton is at Home for ≥10m");
  });

  test("'for' suffix uses '<' for less_than", () => {
    expect(
      summarisePeople(
        {
          who: ["person.clinton"],
          quant: "any",
          where: "home",
          for: { h: 0, m: 10, s: 0 },
          for_mode: "less_than",
        },
        { hass: hassPeople },
      ),
    ).toBe("Clinton is at Home for <10m");
  });

  test("zone location renders as 'is at <Zone>' (multi-person keeps wrapper)", () => {
    expect(
      summarisePeople(
        { who: ["person.alice", "person.bob"], quant: "any", where: "zone.work" },
        { hass: hassPeople },
      ),
    ).toBe("Any of: (Alice, Bob) is at Work");
  });

  test("duration suffix", () => {
    expect(summarisePeople({ quant: "everyone", where: "home", for: { h: 0, m: 10, s: 0 } })).toBe(
      "Everybody is at Home for ≥10m",
    );
  });

  test("falls back to humanised ids when no friendly names (multi-person keeps wrapper)", () => {
    expect(
      summarisePeople({ who: ["person.carol", "person.dave"], quant: "any", where: "zone.gym" }),
    ).toBe("Any of: (Carol, Dave) is at Gym");
  });

  test("falls back to humanised ids for a single-person list too", () => {
    expect(summarisePeople({ who: ["person.carol"], quant: "any", where: "zone.gym" })).toBe(
      "Carol is at Gym",
    );
  });
});

describe("summariseTimeOfDay", () => {
  test("null renders as 'any'", () => {
    expect(summariseTimeOfDay(null, { hass: noLocalize, periods })).toBe("any");
  });

  test("period reference uses periodLabel", () => {
    expect(summariseTimeOfDay({ period: "afternoon" }, { hass: noLocalize, periods })).toBe(
      "Afternoon",
    );
  });

  test("time range renders as HH:MM → HH:MM", () => {
    expect(
      summariseTimeOfDay(
        { from: { kind: "time", hh: 16, mm: 0 }, to: { kind: "time", hh: 18, mm: 30 } },
        { hass: noLocalize, periods },
      ),
    ).toBe("16:00 → 18:30");
  });

  test("sun-relative range uses anchor + offset", () => {
    expect(
      summariseTimeOfDay(
        {
          from: { kind: "sun", anchor: "sunset", offset_min: -30 },
          to: { kind: "time", hh: 22, mm: 0 },
        },
        { hass: noLocalize, periods },
      ),
    ).toBe("Sunset-30m → 22:00");
  });

  test("OR-list joins with comma", () => {
    expect(
      summariseTimeOfDay(
        [
          { period: "afternoon" },
          { from: { kind: "time", hh: 22, mm: 0 }, to: { kind: "time", hh: 23, mm: 0 } },
        ],
        { hass: noLocalize, periods },
      ),
    ).toBe("Afternoon, 22:00 → 23:00");
  });

  test("summarises a not-before clamp suffix on a sun endpoint", () => {
    const pred = {
      from: {
        kind: "sun",
        anchor: "sunrise",
        offset_min: 0,
        clamp: { dir: "not_before", hh: 8, mm: 30 },
      },
      to: { kind: "sun", anchor: "dusk", offset_min: 0 },
    } as any;
    expect(summariseTimeOfDay(pred, {})).toBe("Sunrise (not before 08:30) → Dusk");
  });

  test("summarises a not-after clamp suffix", () => {
    const pred = {
      from: { kind: "sun", anchor: "sunrise", offset_min: 0 },
      to: {
        kind: "sun",
        anchor: "sunset",
        offset_min: 0,
        clamp: { dir: "not_after", hh: 22, mm: 0 },
      },
    } as any;
    expect(summariseTimeOfDay(pred, {})).toBe("Sunrise → Sunset (not after 22:00)");
  });

  test("clamp suffix composes with an offset", () => {
    const pred = {
      from: {
        kind: "sun",
        anchor: "sunrise",
        offset_min: 60,
        clamp: { dir: "not_before", hh: 8, mm: 30 },
      },
      to: { kind: "sun", anchor: "dusk", offset_min: 0 },
    } as any;
    expect(summariseTimeOfDay(pred, {})).toBe("Sunrise+1h (not before 08:30) → Dusk");
  });
});

describe("summariseDay", () => {
  test("null is 'any'", () => {
    expect(summariseDay(null)).toBe("any");
  });

  test("empty include is 'any day'", () => {
    expect(summariseDay({ include: [], exclude: [] })).toBe("any day");
  });

  test("weekday include lists day names", () => {
    expect(summariseDay({ include: [{ kind: "weekday", days: [5, 6] }], exclude: [] })).toBe(
      "Sat/Sun",
    );
  });

  test("include with exclude shows except clause", () => {
    const pred: DayPredicate = {
      include: [{ kind: "weekday", days: [0, 1, 2, 3, 4] }],
      exclude: [{ kind: "holiday" }],
    };
    // "holiday" is lowercase in the bundled day_summary strings (matching en.json).
    expect(summariseDay(pred)).toBe("Mon/Tue/Wed/Thu/Fri (except holiday)");
  });

  test("formats date, date_range, day_of_month, and month-position kinds", () => {
    expect(summariseDay({ include: [{ kind: "date", month: 12, day: 25 }], exclude: [] })).toBe(
      "December 25",
    );
    expect(
      summariseDay({
        include: [{ kind: "date_range", from: { month: 7, day: 15 }, to: { month: 8, day: 31 } }],
        exclude: [],
      }),
    ).toBe("July 15 → August 31");
    // day_summary strings are lowercase in the bundle (matching en.json).
    expect(
      summariseDay({ include: [{ kind: "day_of_month", days: "1-10, 15" }], exclude: [] }),
    ).toBe("day 1-10, 15");
    expect(summariseDay({ include: [{ kind: "last_day" }], exclude: [] })).toBe("last day");
    expect(summariseDay({ include: [{ kind: "workday" }], exclude: [] })).toBe("workday");
    expect(summariseDay({ include: [{ kind: "first_workday" }], exclude: [] })).toBe(
      "first workday",
    );
    expect(summariseDay({ include: [{ kind: "last_workday" }], exclude: [] })).toBe("last workday");
  });

  test("summariseCondition delegates day to summariseDay", () => {
    expect(
      summariseCondition("day", { include: [{ kind: "weekday", days: [5, 6] }], exclude: [] }, {}),
    ).toBe("Sat/Sun");
  });
});

describe("summariseAction", () => {
  const exposedActions: ExposedAction[] = [
    {
      id: "light.turn_on",
      label: "Set light",
      visible_fields: ["brightness", "transition"],
      defaults: {},
    },
  ];

  test("action with multiple entities pluralises by domain", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a", "light.b"],
      params: { brightness: 80 },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions })).toBe(
      "Set light: 2 lights, Brightness: 80",
    );
  });

  test("action with one entity uses singular", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { brightness: 80 },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions })).toBe(
      "Set light: 1 light, Brightness: 80",
    );
  });

  test("action with no entities", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: [],
      params: { brightness: 80 },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions })).toBe(
      "Set light: (no targets), Brightness: 80",
    );
  });

  test("action with no params omits the params clause", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: {},
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions })).toBe(
      "Set light: 1 light",
    );
  });

  test("ExposedAction.label takes precedence over hass.localize", () => {
    const hass = {
      localize: (k: string) =>
        k === "component.ambience.action.light.turn_on" ? "Localised" : undefined,
    };
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { brightness: 50 },
    };
    expect(summariseAction(action, { hass, exposedActions })).toBe(
      "Set light: 1 light, Brightness: 50",
    );
  });

  test("falls back to hass.localize when exposed list omits the service", () => {
    const hass = {
      localize: (k: string) =>
        k === "component.ambience.action.light.turn_on" ? "Set light" : undefined,
    };
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { brightness: 50 },
    };
    expect(summariseAction(action, { hass })).toBe("Set light: 1 light, Brightness: 50");
  });

  test("multiple params render comma-separated", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { brightness: 80, transition: 1.5 },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions })).toBe(
      "Set light: 1 light, Brightness: 80, Transition: 1.5",
    );
  });

  test("array param values render with [ ] brackets", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { rgb_color: [210, 81, 81], brightness_pct: 31 },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions })).toBe(
      "Set light: 1 light, Rgb color: [210,81,81], Brightness pct: 31",
    );
  });

  test("uses HA's field.name from schema when available", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { brightness_pct: 31, rgb_color: [210, 81, 81] },
    };
    const schemas = {
      "light.turn_on": {
        fields: {
          brightness_pct: { name: "Brightness", selector: {} },
          rgb_color: { name: "RGB Color", selector: {} },
        },
        target: null,
      },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions, schemas })).toBe(
      "Set light: 1 light, Brightness: 31, RGB Color: [210,81,81]",
    );
  });

  test("falls back to humanized id when schema lacks field.name for a field", () => {
    const action: ActionSpec = {
      service: "light.turn_on",
      entity_ids: ["light.a"],
      params: { brightness_pct: 31, transition: 2 },
    };
    const schemas = {
      "light.turn_on": {
        fields: {
          brightness_pct: { name: "Brightness", selector: {} },
          transition: { selector: {} }, // no name attribute
        },
        target: null,
      },
    };
    expect(summariseAction(action, { hass: noLocalize, exposedActions, schemas })).toBe(
      "Set light: 1 light, Brightness: 31, Transition: 2",
    );
  });

  test("empty-label exposed action uses catalog schema name before humanized id", () => {
    // An action seeded with label="" should fall back to schemas[id].name ("Turn on"),
    // not the humanized service id ("Ambience Turn On").
    const action: ActionSpec = {
      service: "ambience.turn_on",
      entity_ids: ["light.a"],
      params: {},
    };
    const emptyLabelExposed: ExposedAction[] = [
      { id: "ambience.turn_on", label: "", visible_fields: [], defaults: {} },
    ];
    const schemas: Record<string, ServiceSchema> = {
      "ambience.turn_on": { name: "Turn on", fields: {}, target: null },
    };
    expect(
      summariseAction(action, { hass: noLocalize, exposedActions: emptyLabelExposed, schemas }),
    ).toBe("Turn on: 1 light");
  });

  test("empty-label exposed action without schema name falls back to humanized id", () => {
    // When schemas[id].name is absent, fall back to humanized id (existing behaviour).
    const action: ActionSpec = {
      service: "ambience.turn_on",
      entity_ids: ["light.a"],
      params: {},
    };
    const emptyLabelExposed: ExposedAction[] = [
      { id: "ambience.turn_on", label: "", visible_fields: [], defaults: {} },
    ];
    const schemas: Record<string, ServiceSchema> = {
      "ambience.turn_on": { fields: {}, target: null },
    };
    expect(
      summariseAction(action, { hass: noLocalize, exposedActions: emptyLabelExposed, schemas }),
    ).toBe("Ambience.turn on: 1 light");
  });

  test("uses domain prefix as fallback target noun (no exposed entry)", () => {
    const action: ActionSpec = {
      service: "x.unknown",
      entity_ids: ["x.a", "x.b"],
      params: {},
    };
    // Domain "x" is the noun; service id ("X.unknown") is the fallback label.
    expect(summariseAction(action, { hass: noLocalize })).toBe("X.unknown: 2 xs");
  });

  test("target noun comes from the entity domain, not the service domain (fado.fade_lights → lights)", () => {
    // fado.fade_lights is a fado-integration service that acts on light
    // entities. The count noun must follow the targets ("lights"), not the
    // service's own domain ("fados").
    const action: ActionSpec = {
      service: "fado.fade_lights",
      entity_ids: ["light.a", "light.b", "light.c"],
      params: { brightness: 40 },
    };
    const exposed: ExposedAction[] = [
      { id: "fado.fade_lights", label: "Fade lights", visible_fields: [], defaults: {} },
    ];
    expect(summariseAction(action, { hass: noLocalize, exposedActions: exposed })).toBe(
      "Fade lights: 3 lights, Brightness: 40",
    );
  });

  test("script.<id> service is just another action", () => {
    const action: ActionSpec = {
      service: "script.foo",
      entity_ids: [],
      params: { msg: "hello" },
    };
    const out = summariseAction(action, { hass: noLocalize });
    // Service id is used verbatim as the action name fallback (after the
    // snake-case → title-case humaniser).
    expect(out).toContain("Script.foo");
    expect(out).toContain("Msg: hello");
  });

  test("target-valued param renders friendly entity names", () => {
    const hass = {
      localize: () => undefined,
      states: { "light.kitchen": { attributes: { friendly_name: "Kitchen" } } },
    };
    const action: ActionSpec = {
      service: "script.dim",
      entity_ids: [],
      params: { target: { entity_id: ["light.kitchen"] } },
    };
    expect(summariseAction(action, { hass })).toBe("Script.dim: (no targets), Target: [Kitchen]");
  });
});

test("summariseWeather formats group labels + thresholds", () => {
  const ctx = {
    weatherGroups: [
      { id: "wet", label: "Wet", conditions: ["rainy"] },
      { id: "sunny", label: "Sunny", conditions: ["sunny"] },
    ],
  };
  expect(summariseWeather({ groups: ["wet", "sunny"], thresholds: [] }, ctx)).toBe("Wet/Sunny");
  expect(
    summariseWeather(
      {
        groups: [],
        thresholds: [{ attribute: "temperature", op: "<", value: 5 }],
      },
      ctx,
    ),
  ).toBe("Temperature < 5");
  expect(
    summariseWeather(
      {
        groups: ["wet"],
        thresholds: [{ attribute: "humidity", op: ">=", value: 80 }],
      },
      ctx,
    ),
  ).toBe("Wet, Humidity ≥ 80");
  expect(summariseWeather(null, ctx)).toBe("any");
});

test("summariseSun formats elevation bands, azimuth sectors and ranges", () => {
  expect(summariseSun({ elevation: { min: 0, max: 30 } })).toBe("0°–30°");
  expect(summariseSun({ elevation: { min: 10 } })).toBe("≥10°");
  expect(summariseSun({ elevation: { max: 30 } })).toBe("≤30°");
  expect(summariseSun({ azimuth: { sectors: ["S", "SW"] } })).toBe("S/SW");
  expect(summariseSun({ azimuth: { ranges: [{ from: 200, to: 250 }] } })).toBe("200°–250°");
  expect(summariseSun({ elevation: { max: 20 }, azimuth: { sectors: ["W"] } })).toBe("≤20°, W");
  expect(summariseSun(null)).toBe("any");
});

test("summariseCondition dispatches the sun condition", () => {
  expect(summariseCondition("sun", { azimuth: { sectors: ["W"] } }, {})).toBe("W");
});

test("summariseWeather renders dangling group ids title-cased (no '?' suffix)", () => {
  // `stormy` and `cold_snap` aren't in the configured groups — simulates a
  // scene whose referenced group was renamed or deleted in the condition config.
  const ctx = { weatherGroups: [{ id: "wet", label: "Wet", conditions: ["rainy"] }] };
  expect(summariseWeather({ groups: ["wet", "stormy"], thresholds: [] }, ctx)).toBe("Wet/Stormy");
  // Multi-word ids: split on underscore/dash/whitespace, capitalize each word.
  expect(summariseWeather({ groups: ["cold_snap", "heat-wave"], thresholds: [] }, ctx)).toBe(
    "Cold Snap/Heat Wave",
  );
});

test("summariseCondition delegates weather", () => {
  const ctx = { weatherGroups: [{ id: "wet", label: "Wet", conditions: ["rainy"] }] };
  expect(summariseCondition("weather", { groups: ["wet"], thresholds: [] }, ctx)).toBe("Wet");
});

test("summariseOccupancy: single sensor occupied", () => {
  const hass = {
    states: { "binary_sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(
    summariseCondition(
      "occupancy",
      { sensors: ["binary_sensor.lounge"], occupied: true },
      { hass },
    ),
  ).toBe("Lounge is detected");
});

test("summariseOccupancy: vacant with for", () => {
  const hass = {
    states: { "binary_sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(
    summariseCondition(
      "occupancy",
      { sensors: ["binary_sensor.lounge"], occupied: false, for: { h: 0, m: 5, s: 0 } },
      { hass },
    ),
  ).toBe("Lounge is clear for ≥5m");
});

test("summariseOccupancy: 'for' suffix uses '<' for less_than", () => {
  const hass = {
    states: { "binary_sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(
    summariseCondition(
      "occupancy",
      {
        sensors: ["binary_sensor.lounge"],
        occupied: false,
        for: { h: 0, m: 5, s: 0 },
        for_mode: "less_than",
      },
      { hass },
    ),
  ).toBe("Lounge is clear for <5m");
});

test("summariseOccupancy: multiple sensors with quant", () => {
  const hass = {
    states: {
      "binary_sensor.a": { attributes: { friendly_name: "Lounge" } },
      "binary_sensor.b": { attributes: { friendly_name: "Hall" } },
    },
  } as any;
  expect(
    summariseCondition(
      "occupancy",
      { sensors: ["binary_sensor.a", "binary_sensor.b"], occupied: true, quant: "all" },
      { hass },
    ),
  ).toBe("All of (Lounge, Hall) are detected");
});

test("summariseOccupancy: negated single sensor with for", () => {
  const hass = {
    states: { "binary_sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(
    summariseCondition(
      "occupancy",
      {
        sensors: ["binary_sensor.lounge"],
        occupied: false,
        negate: true,
        for: { h: 0, m: 20, s: 0 },
      },
      { hass },
    ),
  ).toBe("Lounge is not clear for ≥20m");
});

test("summariseOccupancy: negated multiple sensors with quant", () => {
  const hass = {
    states: {
      "binary_sensor.a": { attributes: { friendly_name: "Lounge" } },
      "binary_sensor.b": { attributes: { friendly_name: "Hall" } },
    },
  } as any;
  expect(
    summariseCondition(
      "occupancy",
      {
        sensors: ["binary_sensor.a", "binary_sensor.b"],
        occupied: true,
        quant: "any",
        negate: true,
      },
      { hass },
    ),
  ).toBe("Any of (Lounge, Hall) is not detected");
});

test("summariseOccupancy: null is 'any'", () => {
  expect(summariseCondition("occupancy", null, {})).toBe("(any)");
});

test("summariseLux: single sensor named range", () => {
  const hass = {
    states: { "sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(summariseCondition("lux", { sensors: ["sensor.lounge"], range: "dark" }, { hass })).toBe(
    "Lounge is Dark",
  );
});

test("summariseLux: single sensor inline band", () => {
  const hass = {
    states: { "sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(
    summariseCondition("lux", { sensors: ["sensor.lounge"], min: 50, max: 300 }, { hass }),
  ).toBe("Lounge is 50–300 lx");
});

test("summariseLux: open-ended bands", () => {
  const hass = {
    states: { "sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(summariseCondition("lux", { sensors: ["sensor.lounge"], min: 1000 }, { hass })).toBe(
    "Lounge is ≥1000 lx",
  );
  expect(summariseCondition("lux", { sensors: ["sensor.lounge"], max: 10 }, { hass })).toBe(
    "Lounge is <10 lx",
  );
});

test("summariseLux: multiple sensors with quant and custom label", () => {
  const hass = {
    states: {
      "sensor.a": { attributes: { friendly_name: "Lounge" } },
      "sensor.b": { attributes: { friendly_name: "Hall" } },
    },
  } as any;
  const luxRanges = {
    builtins: {},
    custom: { gloomy: { min: 5, max: 30, label: "Gloomy" } },
    hidden: [],
  };
  expect(
    summariseCondition(
      "lux",
      { sensors: ["sensor.a", "sensor.b"], range: "gloomy", quant: "all" },
      { hass, luxRanges },
    ),
  ).toBe("All of (Lounge, Hall) are Gloomy");
});

test("summariseLux: multiple sensors with 'any' quant reads 'Any of (...) is ...'", () => {
  const hass = {
    states: {
      "sensor.a": { attributes: { friendly_name: "Lounge" } },
      "sensor.b": { attributes: { friendly_name: "Hall" } },
    },
  } as any;
  expect(
    summariseCondition(
      "lux",
      { sensors: ["sensor.a", "sensor.b"], range: "dark", quant: "any" },
      { hass },
    ),
  ).toBe("Any of (Lounge, Hall) is Dark");
});

test("summariseLux: negated single sensor reads 'is not'", () => {
  const hass = {
    states: { "sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
  } as any;
  expect(
    summariseCondition(
      "lux",
      { sensors: ["sensor.lounge"], range: "dark", negate: true },
      { hass },
    ),
  ).toBe("Lounge is not Dark");
});

test("summariseLux: negated multiple sensors read 'is not' / 'are not'", () => {
  const hass = {
    states: {
      "sensor.a": { attributes: { friendly_name: "Lounge" } },
      "sensor.b": { attributes: { friendly_name: "Hall" } },
    },
  } as any;
  expect(
    summariseCondition(
      "lux",
      { sensors: ["sensor.a", "sensor.b"], range: "dark", quant: "any", negate: true },
      { hass },
    ),
  ).toBe("Any of (Lounge, Hall) is not Dark");
  expect(
    summariseCondition(
      "lux",
      { sensors: ["sensor.a", "sensor.b"], range: "dark", quant: "all", negate: true },
      { hass },
    ),
  ).toBe("All of (Lounge, Hall) are not Dark");
});

test("summariseLux: null is 'any'", () => {
  expect(summariseCondition("lux", null, {})).toBe("(any)");
});

test("summariseState renders a single atom", () => {
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "person.bob",
        states: ["home", "work"],
      },
      {},
    ),
  ).toBe("person.bob is home/work");
});

test("summariseState renders is_not", () => {
  expect(
    summariseState(
      {
        kind: "is_not",
        entity_id: "binary_sensor.door",
        states: ["on"],
      },
      {},
    ),
  ).toBe("binary_sensor.door is not on");
});

test("summariseState renders 'for' duration", () => {
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "binary_sensor.door",
        states: ["on"],
        for: { h: 0, m: 5, s: 0 },
      },
      {},
    ),
  ).toBe("binary_sensor.door is on for ≥5m");
});

test("summariseState renders 'for' with '<' for less_than", () => {
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "binary_sensor.door",
        states: ["on"],
        for: { h: 0, m: 5, s: 0 },
        for_mode: "less_than",
      },
      {},
    ),
  ).toBe("binary_sensor.door is on for <5m");
});

test("summariseState renders 'for' with multiple units", () => {
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "x",
        states: ["on"],
        for: { h: 1, m: 30, s: 15 },
      },
      {},
    ),
  ).toBe("x is on for ≥1h 30m 15s");
});

test("summariseState renders AND group", () => {
  expect(
    summariseState(
      {
        kind: "and",
        items: [
          { kind: "is", entity_id: "a", states: ["on"] },
          { kind: "is", entity_id: "b", states: ["off"] },
        ],
      },
      {},
    ),
  ).toBe("a is on AND b is off");
});

test("summariseState renders OR group", () => {
  expect(
    summariseState(
      {
        kind: "or",
        items: [
          { kind: "is", entity_id: "a", states: ["on"] },
          { kind: "is", entity_id: "b", states: ["off"] },
        ],
      },
      {},
    ),
  ).toBe("a is on OR b is off");
});

test("summariseState inlines NOT into a simple 'is' clause", () => {
  expect(
    summariseState(
      {
        kind: "not",
        item: { kind: "is", entity_id: "a", states: ["on"] },
      },
      {},
    ),
  ).toBe("a is NOT on");
});

test("summariseState negates the verb of a simple is clause, keeping the 'for' suffix", () => {
  expect(
    summariseState(
      {
        kind: "not",
        item: {
          kind: "is",
          entity_id: "binary_sensor.bed",
          states: ["off"],
          for: { h: 0, m: 20, s: 0 },
        },
      },
      {},
    ),
  ).toBe("binary_sensor.bed is NOT off for ≥20m");
});

test("summariseState keeps the NOT prefix for a numeric clause (inline reads badly)", () => {
  expect(
    summariseState(
      {
        kind: "not",
        item: { kind: ">=", entity_id: "sensor.t", states: ["20"] },
      },
      {},
    ),
  ).toBe("NOT sensor.t ≥ 20");
});

test("summariseState keeps the NOT prefix for an is_not clause (avoids a double negative)", () => {
  expect(
    summariseState(
      {
        kind: "not",
        item: { kind: "is_not", entity_id: "a", states: ["on"] },
      },
      {},
    ),
  ).toBe("NOT a is not on");
});

test("summariseState still parenthesises NOT around a group (so the scope is unambiguous)", () => {
  expect(
    summariseState(
      {
        kind: "not",
        item: {
          kind: "and",
          items: [
            { kind: "is", entity_id: "a", states: ["on"] },
            { kind: "is", entity_id: "b", states: ["off"] },
          ],
        },
      },
      {},
    ),
  ).toBe("NOT (a is on AND b is off)");
});

test("summariseState renders nested groups with parens around inner groups", () => {
  expect(
    summariseState(
      {
        kind: "or",
        items: [
          {
            kind: "and",
            items: [
              { kind: "is", entity_id: "a", states: ["on"] },
              { kind: "is", entity_id: "b", states: ["off"] },
            ],
          },
          { kind: "is_not", entity_id: "c", states: ["open"] },
        ],
      },
      {},
    ),
  ).toBe("(a is on AND b is off) OR c is not open");
});

test("summariseState null is 'any'", () => {
  expect(summariseState(null, {})).toBe("any");
});

test("summariseCondition dispatches state", () => {
  expect(
    summariseCondition(
      "state",
      {
        kind: "is",
        entity_id: "a",
        states: ["on"],
      },
      {},
    ),
  ).toBe("a is on");
});

test("summariseState renders an atom with an attribute as entity.attr", () => {
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "media_player.x",
        attribute: "source",
        states: ["Spotify", "Tidal"],
      },
      {},
    ),
  ).toBe("media_player.x.Source is Spotify/Tidal");
});

test("summariseState humanises state values via HA's formatEntityState", () => {
  const hass = {
    states: { "climate.x": { state: "heat", attributes: {} } },
    formatEntityState: (_s: unknown, v: string) => (v === "heat_cool" ? "Heat/cool" : v),
  } as any;
  expect(
    summariseState({ kind: "is", entity_id: "climate.x", states: ["heat_cool"] }, { hass }),
  ).toBe("climate.x is Heat/cool");
});

test("summariseState humanises attribute values via formatEntityAttributeValue", () => {
  const hass = {
    states: { "remote.cine": { state: "on", attributes: { current_activity: "nvidia" } } },
    formatEntityAttributeValue: (_s: unknown, _a: string, v: string) =>
      v === "nvidia" ? "Nvidia (TV)" : v,
  } as any;
  expect(
    summariseState(
      { kind: "is", entity_id: "remote.cine", attribute: "current_activity", states: ["nvidia"] },
      { hass },
    ),
  ).toBe("remote.cine.Current activity is Nvidia (TV)");
});

test("summariseState uses the registry name (area-prefixed) when the entity has no live state", () => {
  // Regression: the user's remote.cine had no live state, so friendly_name was
  // unavailable and the summary leaked "Lounge · remote.cine". The registry
  // knows it as "Cine" (same source the picker + area prefix read) — the summary
  // must show "Lounge · Cine.Current activity …" like the picker does.
  const hass = {
    states: {},
    entities: { "remote.cine": { entity_id: "remote.cine", area_id: "lounge", name: "Cine" } },
    areas: { lounge: { area_id: "lounge", name: "Lounge" } },
  } as any;
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "remote.cine",
        attribute: "current_activity",
        states: ["Nvidia (Projector)"],
      },
      { hass },
    ),
  ).toBe("Lounge · Cine.Current activity is Nvidia (Projector)");
});

test("summariseState humanises a multi-word attribute name (matches the editor's Where dropdown)", () => {
  expect(
    summariseState(
      {
        kind: ">",
        entity_id: "climate.x",
        attribute: "current_temperature",
        states: ["21"],
      },
      {},
    ),
  ).toBe("climate.x.Current temperature > 21");
});

test("summariseState renders attribute-mode is_not", () => {
  expect(
    summariseState(
      {
        kind: "is_not",
        entity_id: "light.x",
        attribute: "brightness",
        states: ["255"],
      },
      {},
    ),
  ).toBe("light.x.Brightness is not 255");
});

test("summariseState falls back to entity-state when attribute is null/empty", () => {
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "a",
        attribute: null,
        states: ["on"],
      },
      {},
    ),
  ).toBe("a is on");
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "a",
        attribute: "",
        states: ["on"],
      },
      {},
    ),
  ).toBe("a is on");
});

test("summariseState renders numeric ops without slashes", () => {
  expect(
    summariseState(
      {
        kind: ">",
        entity_id: "sensor.temp",
        states: ["21"],
      },
      {},
    ),
  ).toBe("sensor.temp > 21");
  expect(
    summariseState(
      {
        kind: ">=",
        entity_id: "sensor.temp",
        states: ["21"],
      },
      {},
    ),
  ).toBe("sensor.temp ≥ 21");
  expect(
    summariseState(
      {
        kind: "<",
        entity_id: "sensor.temp",
        states: ["5"],
      },
      {},
    ),
  ).toBe("sensor.temp < 5");
  expect(
    summariseState(
      {
        kind: "<=",
        entity_id: "sensor.temp",
        states: ["5"],
      },
      {},
    ),
  ).toBe("sensor.temp ≤ 5");
});

test("summariseState renders numeric ops on attributes as 'entity.attr op N'", () => {
  expect(
    summariseState(
      {
        kind: ">",
        entity_id: "light.x",
        attribute: "brightness",
        states: ["100"],
      },
      {},
    ),
  ).toBe("light.x.Brightness > 100");
});

test("summariseState appends 'for' clause to a numeric atom", () => {
  expect(
    summariseState(
      {
        kind: ">",
        entity_id: "sensor.x",
        states: ["10"],
        for: { h: 0, m: 5, s: 0 },
      },
      {},
    ),
  ).toBe("sensor.x > 10 for ≥5m");
});

test("summariseState uses the entity's friendly_name when one is available", () => {
  const hass = {
    states: {
      "binary_sensor.front_door": { attributes: { friendly_name: "Front door" } },
    },
  } as any;
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "binary_sensor.front_door",
        states: ["on"],
      },
      { hass },
    ),
  ).toBe("Front door is on");
});

test("summariseState combines friendly_name with the attribute name", () => {
  const hass = {
    states: {
      "light.kitchen": { attributes: { friendly_name: "Kitchen light", brightness: 200 } },
    },
  } as any;
  expect(
    summariseState(
      {
        kind: ">",
        entity_id: "light.kitchen",
        attribute: "brightness",
        states: ["100"],
      },
      { hass },
    ),
  ).toBe("Kitchen light.Brightness > 100");
});

test("summariseState falls back to entity_id when no friendly_name is set", () => {
  const hass = {
    states: { "sensor.x": { attributes: {} } },
  } as any;
  expect(
    summariseState(
      {
        kind: "is",
        entity_id: "sensor.x",
        states: ["on"],
      },
      { hass },
    ),
  ).toBe("sensor.x is on");
});

describe("summariseScript", () => {
  test("null predicate renders as '(any)'", () => {
    expect(summariseScript(null, { hass: noLocalize })).toBe("(any)");
  });

  test("uses the script's friendly name when available", () => {
    const hass = {
      localize: () => undefined,
      states: { "script.foobar": { attributes: { friendly_name: "Evening Scene" } } },
    };
    expect(summariseScript({ script: "script.foobar", args: {} }, { hass })).toBe("Evening Scene");
  });

  test("no args renders the humanised script name", () => {
    expect(summariseScript({ script: "script.foobar" }, { hass: noLocalize })).toBe("Foobar");
  });

  test("empty args object is treated as no args", () => {
    expect(summariseScript({ script: "script.foo", args: {} }, { hass: noLocalize })).toBe("Foo");
  });

  test("single arg renders with a humanised key when no alias is known", () => {
    expect(summariseScript({ script: "script.foo", args: { k: 7 } }, { hass: noLocalize })).toBe(
      "Foo (K: 7)",
    );
  });

  test("multiple args render alphabetically by key", () => {
    expect(
      summariseScript({ script: "script.foo", args: { z: "down", k: 7 } }, { hass: noLocalize }),
    ).toBe("Foo (K: 7, Z: down)");
  });

  test("object-valued arg renders via formatParamValue, not [object Object]", () => {
    expect(
      summariseScript({ script: "script.foo", args: { rgb: [210, 81, 81] } }, { hass: noLocalize }),
    ).toBe("Foo (Rgb: [210,81,81])");
  });

  test("arg key resolves to the script field's friendly name alias", () => {
    const hass = {
      localize: () => undefined,
      services: { script: { foo: { fields: { target: { name: "Target brightness" } } } } },
    };
    expect(summariseScript({ script: "script.foo", args: { target: 5 } }, { hass })).toBe(
      "Foo (Target brightness: 5)",
    );
  });

  test("target-shaped arg renders a bracketed list of friendly entity names", () => {
    const hass = {
      localize: () => undefined,
      states: {
        "sensor.cph2653_battery_level": { attributes: { friendly_name: "Battery Level" } },
        "sensor.cph2653_battery_state": { attributes: { friendly_name: "Battery State" } },
      },
    };
    expect(
      summariseScript(
        {
          script: "script.foo",
          args: {
            target: { entity_id: ["sensor.cph2653_battery_level", "sensor.cph2653_battery_state"] },
          },
        },
        { hass },
      ),
    ).toBe("Foo (Target: [Battery Level, Battery State])");
  });

  test("target with many entities is capped with '+N more'", () => {
    const ids = ["a", "b", "c", "d", "e"].map((s) => `sensor.${s}`);
    const states = Object.fromEntries(
      ids.map((id, i) => [id, { attributes: { friendly_name: `E${i + 1}` } }]),
    );
    expect(
      summariseScript(
        { script: "script.foo", args: { target: { entity_id: ids } } },
        { hass: { localize: () => undefined, states } },
      ),
    ).toBe("Foo (Target: [E1, E2 +3 more])");
  });

  test("single-string entity_id target renders one friendly name", () => {
    const hass = {
      localize: () => undefined,
      states: { "light.kitchen": { attributes: { friendly_name: "Kitchen" } } },
    };
    expect(
      summariseScript(
        { script: "script.foo", args: { target: { entity_id: "light.kitchen" } } },
        { hass },
      ),
    ).toBe("Foo (Target: [Kitchen])");
  });

  test("non-target object arg still renders as JSON", () => {
    expect(
      summariseScript(
        { script: "script.foo", args: { opts: { mode: "auto" } } },
        { hass: noLocalize },
      ),
    ).toBe('Foo (Opts: {"mode":"auto"})');
  });

  test("malformed predicate (non-string script) falls back to String(pred)", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const bad: any = { script: 123 };
    expect(summariseScript(bad, { hass: noLocalize })).toBe(String(bad));
  });

  test("malformed predicate (non-object) falls back to String(pred)", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const bad: any = "not-an-object";
    expect(summariseScript(bad, { hass: noLocalize })).toBe("not-an-object");
  });
});

test("summariseCondition dispatches script with no args", () => {
  expect(summariseCondition("script", { script: "script.foo" }, { hass: noLocalize })).toBe("Foo");
});

test("summariseCondition dispatches script with args (sorted)", () => {
  expect(
    summariseCondition(
      "script",
      { script: "script.foo", args: { z: "down", k: 7 } },
      { hass: noLocalize },
    ),
  ).toBe("Foo (K: 7, Z: down)");
});

test("summariseCondition script with null predicate yields '(any)'", () => {
  expect(summariseCondition("script", null, { hass: noLocalize })).toBe("(any)");
});

describe("summariseBlocker", () => {
  // hass with no translations (use English fallbacks) + a couple of friendly names.
  const hass = {
    localize: () => undefined,
    states: {
      "binary_sensor.island": { attributes: { friendly_name: "Island" } },
    },
  };
  const ctx = { hass };

  const blocker = (when: Record<string, unknown>): Scene => ({
    name: "x",
    when,
    actions: [],
  });

  test("pure dwell: negated occupancy renders as a positive 'until' release", () => {
    const when = {
      occupancy: {
        sensors: ["binary_sensor.island"],
        occupied: false,
        for: { h: 0, m: 3, s: 0 },
        negate: true,
      } as OccupancyPredicate,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe("Block until Island is clear for ≥3m");
  });

  test("pure blocker: negated lux renders as a positive 'until' release", () => {
    // lux `negate` wraps the whole match (kleene_not outside the quantifier),
    // exactly like occupancy, so de-negation by flag-drop is a valid release.
    const luxCtx = {
      hass: {
        localize: () => undefined,
        states: { "sensor.lounge": { attributes: { friendly_name: "Lounge" } } },
      },
    };
    const when = {
      lux: { sensors: ["sensor.lounge"], range: "bright", negate: true },
    };
    expect(summariseBlocker(blocker(when), luxCtx)).toBe("Block until Lounge is Bright");
  });

  test("release + guard: lead with the guard — 'While <guard>, block until <release>'", () => {
    const when = {
      occupancy: {
        sensors: ["binary_sensor.island"],
        occupied: false,
        for: { h: 0, m: 3, s: 0 },
        negate: true,
      } as OccupancyPredicate,
      time_of_day: { period: "daytime" },
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      "While Daytime, block until Island is clear for ≥3m",
    );
  });

  test("ambient guard (sun) carries its type label so the value makes sense", () => {
    // Sun renders abstract geometry ("N/NE") that is opaque without "Sun:".
    // The entity-naming occupancy release stays bare (it names its sensor).
    const when = {
      occupancy: {
        sensors: ["binary_sensor.island"],
        occupied: false,
        for: { h: 0, m: 3, s: 0 },
        negate: true,
      } as OccupancyPredicate,
      sun: { azimuth: { sectors: ["N", "NE"] } } as SunPredicate,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      "While Sun: N/NE, block until Island is clear for ≥3m",
    );
  });

  test("release + multiple guards: 'While <g1> and <g2>, block until <release>'", () => {
    const when = {
      occupancy: {
        sensors: ["binary_sensor.island"],
        occupied: false,
        for: { h: 0, m: 3, s: 0 },
        negate: true,
      } as OccupancyPredicate,
      time_of_day: { period: "daytime" },
      people: { who: ["person.alice"], where: "home" } as PeoplePredicate,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      "While Daytime and Alice is at Home, block until Island is clear for ≥3m",
    );
  });

  test("pure guard (no negation): 'Block while …'", () => {
    const when = {
      occupancy: { sensors: ["binary_sensor.island"], occupied: true } as OccupancyPredicate,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe("Block while Island is detected");
  });

  test("two guards join with 'and'", () => {
    const when = {
      occupancy: { sensors: ["binary_sensor.island"], occupied: true } as OccupancyPredicate,
      time_of_day: { period: "daytime" },
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe("Block while Island is detected and Daytime");
  });

  test("two releases (different types) join with 'or'", () => {
    const when = {
      occupancy: {
        sensors: ["binary_sensor.island"],
        occupied: false,
        for: { h: 0, m: 3, s: 0 },
        negate: true,
      } as OccupancyPredicate,
      people: { who: ["person.alice"], where: "home", negate: true } as PeoplePredicate,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      "Block until Island is clear for ≥3m or Alice is at Home",
    );
  });

  test("multi-person quantified people stays a guard (negate is per-person, not an outer wrap)", () => {
    // {everyone, negate} matches "all away" and releases when ANY arrives, so
    // dropping `negate` would mis-render "All of … is at Home" (wrong quantifier,
    // false to the engine). Render the truthful negated form as a guard instead.
    const when = {
      people: {
        who: ["person.alice", "person.bob"],
        quant: "everyone",
        where: "home",
        negate: true,
      } as PeoplePredicate,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      "Block while All of: (Alice, Bob) is not at Home",
    );
  });

  test("state top-level 'not' de-negates to its inner clause", () => {
    const inner = { kind: "is", entity_id: "light.lounge", states: ["on"] };
    const when = { state: { kind: "not", item: inner } as StatePredicate };
    // Tie to whatever summariseState produces for the inner clause, robust to
    // its exact wording — the point is the 'not' wrapper is gone.
    const expected = `Block until ${summariseCondition("state", inner, ctx)}`;
    const out = summariseBlocker(blocker(when), ctx);
    expect(out).toBe(expected);
    expect(out.toLowerCase()).not.toContain("not");
  });

  test("state AND-group: a negated dwell atom becomes an 'until' release; the rest stay guards", () => {
    const bedClear = {
      kind: "is",
      entity_id: "binary_sensor.bed_presence",
      states: ["Clear"],
      for: { h: 0, m: 2, s: 0 },
      for_mode: "at_least",
    };
    const bedNot = { kind: "not", item: bedClear };
    const ceiling = { kind: "is", entity_id: "light.ceiling", states: ["off"] };
    const painting = { kind: "is", entity_id: "light.painting", states: ["off"] };
    const windowSpots = { kind: "is", entity_id: "light.window_spots", states: ["off"] };
    const when = {
      state: { kind: "and", items: [bedNot, ceiling, painting, windowSpots] } as StatePredicate,
      time_of_day: { period: "daytime" },
    };
    // The remaining (positive) atoms render as one guard AND-group; the negated
    // dwell atom de-negates and moves to a positive 'until' release.
    const guard = { kind: "and", items: [ceiling, painting, windowSpots] };
    const expected =
      `While ${summariseCondition("state", guard, ctx)} and Daytime, ` +
      `block until ${summariseCondition("state", bedClear, ctx)}`;
    const out = summariseBlocker(blocker(when), ctx);
    expect(out).toBe(expected);
    expect(out).not.toContain("NOT"); // the negation moved into the positive release
  });

  test("state AND-group with no negated atoms stays a pure guard", () => {
    const group = {
      kind: "and",
      items: [
        { kind: "is", entity_id: "light.a", states: ["on"] },
        { kind: "is", entity_id: "light.b", states: ["off"] },
      ],
    };
    const when = { state: group as StatePredicate };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while ${summariseCondition("state", group, ctx)}`,
    );
  });

  test("state AND-group with multiple negated atoms yields releases joined by 'or'", () => {
    const lightOff = { kind: "is", entity_id: "light.a", states: ["off"] };
    const motionNot = { kind: "is_not", entity_id: "binary_sensor.motion", states: ["on"] };
    const bedNot = {
      kind: "not",
      item: { kind: "is", entity_id: "binary_sensor.bed", states: ["Clear"] },
    };
    const group = { kind: "and", items: [lightOff, motionNot, bedNot] };
    const when = { state: group as StatePredicate };
    const motionPos = { kind: "is", entity_id: "binary_sensor.motion", states: ["on"] };
    const bedPos = { kind: "is", entity_id: "binary_sensor.bed", states: ["Clear"] };
    const expected =
      `While ${summariseCondition("state", lightOff, ctx)}, block until ` +
      `${summariseCondition("state", motionPos, ctx)} or ${summariseCondition("state", bedPos, ctx)}`;
    expect(summariseBlocker(blocker(when), ctx)).toBe(expected);
  });

  test("all-negated state AND-group + a separate guard condition", () => {
    const group = {
      kind: "and",
      items: [
        { kind: "is_not", entity_id: "light.a", states: ["on"] },
        { kind: "is_not", entity_id: "light.b", states: ["on"] },
      ],
    };
    const when = { state: group as StatePredicate, time_of_day: { period: "daytime" } };
    const aPos = { kind: "is", entity_id: "light.a", states: ["on"] };
    const bPos = { kind: "is", entity_id: "light.b", states: ["on"] };
    const expected =
      `While Daytime, block until ${summariseCondition("state", aPos, ctx)} or ` +
      `${summariseCondition("state", bPos, ctx)}`;
    expect(summariseBlocker(blocker(when), ctx)).toBe(expected);
  });

  test("state OR-group of all-negated atoms becomes a single de Morgan release", () => {
    const group = {
      kind: "or",
      items: [
        {
          kind: "not",
          item: { kind: "is", entity_id: "binary_sensor.entrances", states: ["Detected"] },
        },
        {
          kind: "not",
          item: {
            kind: "is",
            entity_id: "binary_sensor.presence",
            states: ["Detected"],
            for: { h: 0, m: 0, s: 10 },
            for_mode: "less_than",
          },
        },
      ],
    };
    const when = { state: group as StatePredicate };
    // ¬A ∨ ¬B = ¬(A ∧ B): the block releases when BOTH de-negated atoms hold.
    const release = {
      kind: "and",
      items: [
        { kind: "is", entity_id: "binary_sensor.entrances", states: ["Detected"] },
        {
          kind: "is",
          entity_id: "binary_sensor.presence",
          states: ["Detected"],
          for: { h: 0, m: 0, s: 10 },
          for_mode: "less_than",
        },
      ],
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block until ${summariseCondition("state", release, ctx)}`,
    );
  });

  test("a not(group) sibling inside an AND-group is a whole-group release", () => {
    const inner = {
      kind: "and",
      items: [
        { kind: "is", entity_id: "light.a", states: ["on"] },
        { kind: "is", entity_id: "light.b", states: ["on"] },
      ],
    };
    const cOff = { kind: "is", entity_id: "light.c", states: ["off"] };
    const when = {
      state: { kind: "and", items: [{ kind: "not", item: inner }, cOff] } as StatePredicate,
    };
    // block = c_off ∧ ¬(a ∧ b): c_off is the guard, (a ∧ b) the release.
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `While ${summariseCondition("state", cOff, ctx)}, block until ${summariseCondition("state", inner, ctx)}`,
    );
  });

  test("state with nested groups and no negated atoms stays a pure guard", () => {
    const group = {
      kind: "and",
      items: [
        {
          kind: "or",
          items: [
            { kind: "is", entity_id: "light.a", states: ["on"] },
            { kind: "is", entity_id: "light.b", states: ["on"] },
          ],
        },
        { kind: "is", entity_id: "light.c", states: ["off"] },
      ],
    };
    const when = { state: group as StatePredicate };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while ${summariseCondition("state", group, ctx)}`,
    );
  });

  test("redundant single-child AND wrapper around a top-level NOT collapses to a release", () => {
    const inner = {
      kind: "and",
      items: [
        { kind: "is", entity_id: "binary_sensor.entrances", states: ["Detected"] },
        {
          kind: "is",
          entity_id: "binary_sensor.presence",
          states: ["Detected"],
          for: { h: 0, m: 0, s: 10 },
          for_mode: "less_than",
        },
      ],
    };
    const wrapped = { kind: "and", items: [{ kind: "not", item: inner }] };
    const when = { state: wrapped as StatePredicate };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block until ${summariseCondition("state", inner, ctx)}`,
    );
  });

  test("a bare top-level is_not state atom is a release", () => {
    const when = {
      state: { kind: "is_not", entity_id: "light.a", states: ["on"] } as StatePredicate,
    };
    const pos = { kind: "is", entity_id: "light.a", states: ["on"] };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block until ${summariseCondition("state", pos, ctx)}`,
    );
  });

  test("a negated dwell release preserves a 'less than' duration (<)", () => {
    const atomLt = {
      kind: "is",
      entity_id: "binary_sensor.bed",
      states: ["Clear"],
      for: { h: 0, m: 0, s: 10 },
      for_mode: "less_than",
    };
    const lightOff = { kind: "is", entity_id: "light.a", states: ["off"] };
    const group = { kind: "and", items: [{ kind: "not", item: atomLt }, lightOff] };
    const when = { state: group as StatePredicate };
    const out = summariseBlocker(blocker(when), ctx);
    expect(out).toBe(
      `While ${summariseCondition("state", lightOff, ctx)}, block until ` +
        `${summariseCondition("state", atomLt, ctx)}`,
    );
    expect(out).toContain("for <10s");
  });

  test("a durational is_not atom stays a guard (its 'for' gates the negated test)", () => {
    // `is_not Clear for ≥2m` means "(not Clear) has held ≥2m"; it releases the
    // instant the sensor returns to Clear, so the dwell does NOT transfer to a
    // positive "until … Clear for 2m". Leave it a truthful guard, don't overstate.
    const atom = {
      kind: "is_not",
      entity_id: "binary_sensor.bed",
      states: ["Clear"],
      for: { h: 0, m: 2, s: 0 },
      for_mode: "at_least",
    };
    const when = { state: atom as StatePredicate };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while ${summariseCondition("state", atom, ctx)}`,
    );
  });

  test("mixed AND-group: a retained OR is parenthesised as a guard while a sibling atom releases", () => {
    const orGroup = {
      kind: "or",
      items: [
        { kind: "is", entity_id: "light.a", states: ["on"] },
        { kind: "is", entity_id: "light.b", states: ["on"] },
      ],
    };
    const lightCOff = { kind: "is", entity_id: "light.c", states: ["off"] };
    const xNot = { kind: "is_not", entity_id: "binary_sensor.x", states: ["on"] };
    const when = { state: { kind: "and", items: [orGroup, lightCOff, xNot] } as StatePredicate };
    const guard = { kind: "and", items: [orGroup, lightCOff] };
    const xPos = { kind: "is", entity_id: "binary_sensor.x", states: ["on"] };
    const expected =
      `While ${summariseCondition("state", guard, ctx)}, block until ` +
      `${summariseCondition("state", xPos, ctx)}`;
    expect(summariseBlocker(blocker(when), ctx)).toBe(expected);
  });

  test("all-negated OR with no positives renders as a sole release (no parens)", () => {
    const a = { kind: "is", entity_id: "binary_sensor.bed", states: ["Clear"] };
    const b = { kind: "is", entity_id: "binary_sensor.door", states: ["Closed"] };
    const when = {
      state: {
        kind: "or",
        items: [
          { kind: "not", item: a },
          { kind: "not", item: b },
        ],
      } as StatePredicate,
    };
    const release = { kind: "and", items: [a, b] };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block until ${summariseCondition("state", release, ctx)}`,
    );
  });

  test("mixed OR nested inside an AND guard renders '(… OR until …) AND …'", () => {
    const a = { kind: "is", entity_id: "binary_sensor.tank", states: ["Empty"] };
    const d = { kind: "is", entity_id: "binary_sensor.flow", states: ["High"] };
    const c = { kind: "is", entity_id: "switch.pump", states: ["on"] };
    // and( or(¬A, D), C )  — the OR stays a guard (mixed), the AND wraps it.
    const when = {
      state: {
        kind: "and",
        items: [{ kind: "or", items: [{ kind: "not", item: a }, d] }, c],
      } as StatePredicate,
    };
    const dStr = summariseCondition("state", d, ctx);
    const aStr = summariseCondition("state", a, ctx);
    const cStr = summariseCondition("state", c, ctx);
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while (${dStr} OR until ${aStr}) AND ${cStr}`,
    );
  });

  test("durational is_not disjunct stays a guard inside an OR (no false 'until')", () => {
    const dwell = {
      kind: "is_not",
      entity_id: "binary_sensor.bed",
      states: ["Clear"],
      for: { h: 0, m: 2, s: 0 },
      for_mode: "at_least",
    };
    const b = { kind: "is", entity_id: "light.a", states: ["on"] };
    // or( is_not Clear for ≥2m, B ): the durational is_not can't become "until",
    // so the whole OR renders raw (both disjuncts as while-terms).
    const group = { kind: "or", items: [dwell, b] };
    const when = { state: group as StatePredicate };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while ${summariseCondition("state", group, ctx)}`,
    );
  });

  test("all-positive OR is unchanged (no 'until')", () => {
    const a = { kind: "is", entity_id: "light.a", states: ["on"] };
    const b = { kind: "is", entity_id: "light.b", states: ["on"] };
    const group = { kind: "or", items: [a, b] };
    const when = { state: group as StatePredicate };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while ${summariseCondition("state", group, ctx)}`,
    );
  });

  test("OR nested inside an OR recurses: '(B OR until A) OR C'", () => {
    const a = { kind: "is", entity_id: "binary_sensor.bed", states: ["Clear"] };
    const b = { kind: "is", entity_id: "light.a", states: ["on"] };
    const c = { kind: "is", entity_id: "light.b", states: ["on"] };
    // or( or(¬A, B), C ): the inner mixed OR recurses to "(B OR until A)" and
    // joins the outer positive C by OR; no outer parens (state is the sole key).
    const when = {
      state: {
        kind: "or",
        items: [{ kind: "or", items: [{ kind: "not", item: a }, b] }, c],
      } as StatePredicate,
    };
    const bStr = summariseCondition("state", b, ctx);
    const aStr = summariseCondition("state", a, ctx);
    const cStr = summariseCondition("state", c, ctx);
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while (${bStr} OR until ${aStr}) OR ${cStr}`,
    );
  });

  test("lone OR guard beside another condition is parenthesised: '(A OR B) and Daytime'", () => {
    const a = { kind: "is", entity_id: "light.a", states: ["on"] };
    const b = { kind: "is", entity_id: "light.b", states: ["on"] };
    const xPos = { kind: "is", entity_id: "binary_sensor.x", states: ["on"] };
    // and( or(A, B), is_not X ): the OR is the lone guard after the release is
    // pulled out. With another condition present (not sole), the guard OR must be
    // parenthesised so "While (A OR B) and Daytime, …" can't be misread.
    const when = {
      state: {
        kind: "and",
        items: [
          { kind: "or", items: [a, b] },
          { kind: "is_not", entity_id: "binary_sensor.x", states: ["on"] },
        ],
      } as StatePredicate,
      time_of_day: { period: "daytime" },
    };
    const aStr = summariseCondition("state", a, ctx);
    const bStr = summariseCondition("state", b, ctx);
    const xStr = summariseCondition("state", xPos, ctx);
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `While (${aStr} OR ${bStr}) and Daytime, block until ${xStr}`,
    );
  });

  test("zero-condition blocker reads 'Block always'", () => {
    expect(summariseBlocker(blocker({}), ctx)).toBe("Block always");
  });

  test("null condition values are ignored", () => {
    const when = {
      occupancy: { sensors: ["binary_sensor.island"], occupied: true } as OccupancyPredicate,
      time_of_day: null,
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe("Block while Island is detected");
  });

  test("priority ordering: higher-priority condition appears first regardless of insertion order", () => {
    // Insertion order: occupancy first, time_of_day second.
    // Priority map: time_of_day=10 (higher), occupancy=5 (lower).
    // With priorities, time_of_day should appear FIRST in the guards list.
    const when = {
      occupancy: { sensors: ["binary_sensor.island"], occupied: true } as OccupancyPredicate,
      time_of_day: { period: "daytime" },
    };
    const priorities = new Map([
      ["time_of_day", 10],
      ["occupancy", 5],
    ]);
    expect(summariseBlocker(blocker(when), { ...ctx, priorities })).toBe(
      "Block while Daytime and Island is detected",
    );
  });

  test("without priorities, insertion order is preserved", () => {
    // Same scene as above but no priorities → occupancy (inserted first) comes first.
    const when = {
      occupancy: { sensors: ["binary_sensor.island"], occupied: true } as OccupancyPredicate,
      time_of_day: { period: "daytime" },
    };
    expect(summariseBlocker(blocker(when), ctx)).toBe("Block while Island is detected and Daytime");
  });

  test("conditions absent from a non-empty priority map keep insertion order", () => {
    // Both keys are missing from the map, so the comparator must treat them as
    // equal (return 0) and preserve insertion order — never produce NaN.
    const when = {
      time_of_day: { period: "daytime" },
      occupancy: { sensors: ["binary_sensor.island"], occupied: true } as OccupancyPredicate,
    };
    const priorities = new Map([["weather", 999]]); // non-empty, neither key present
    expect(summariseBlocker(blocker(when), { ...ctx, priorities })).toBe(
      "Block while Daytime and Island is detected",
    );
  });

  test("defaults to English fallbacks when ctx is omitted", () => {
    expect(summariseBlocker(blocker({}))).toBe("Block always");
  });

  test("top-level mixed OR: 'Block while <positive> OR until <release>'", () => {
    const a = {
      kind: "is",
      entity_id: "binary_sensor.zone_shower",
      states: ["Clear"],
      for: { h: 0, m: 0, s: 5 },
      for_mode: "at_least",
    };
    const b = { kind: ">", entity_id: "sensor.flow", states: ["5"] };
    // or( not(and(A, A)), B )  — A duplicated verbatim (no dedup).
    const when = {
      state: {
        kind: "or",
        items: [{ kind: "not", item: { kind: "and", items: [a, a] } }, b],
      } as StatePredicate,
    };
    const release = { kind: "and", items: [a, a] };
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `Block while ${summariseCondition("state", b, ctx)} OR until (${summariseCondition("state", release, ctx)})`,
    );
  });

  test("top-level mixed OR beside another condition: the OR term is parenthesised", () => {
    const a = { kind: "is", entity_id: "binary_sensor.bed", states: ["Clear"] };
    const b = { kind: "is", entity_id: "light.a", states: ["on"] };
    // state = or(¬A, B): a mixed OR. Paired with a negated-occupancy release, so
    // state is NOT the sole condition (sole=false) → the OR term gets outer parens.
    const when = {
      state: { kind: "or", items: [{ kind: "not", item: a }, b] } as StatePredicate,
      occupancy: {
        sensors: ["binary_sensor.island"],
        occupied: false,
        for: { h: 0, m: 3, s: 0 },
        negate: true,
      } as OccupancyPredicate,
    };
    const bStr = summariseCondition("state", b, ctx);
    const aStr = summariseCondition("state", a, ctx);
    expect(summariseBlocker(blocker(when), ctx)).toBe(
      `While (${bStr} OR until ${aStr}), block until Island is clear for ≥3m`,
    );
  });
});

describe("blocker_summary i18n bundle", () => {
  test("every blocker_summary string is bundled (translatable), not inline-only", () => {
    // The inline fallbacks in summariseBlocker are a last resort; the canonical
    // source must live in the bundle so the strings are localizable like
    // day_summary (and unlike the still-inline occupancy/people/lux/unavailable
    // families — tracked for a separate i18n cleanup).
    const ns = AMBIENCE_STRINGS_BY_LOCALE.en.blocker_summary as Record<string, unknown> | undefined;
    for (const key of [
      "block",
      "block_mid",
      "until",
      "while",
      "while_lead",
      "or",
      "and",
      "always",
    ]) {
      expect(typeof ns?.[key]).toBe("string");
    }
  });
});

describe("summary prose — area-prefixed entity names", () => {
  const hassArea: any = {
    states: {
      "sensor.flow": { attributes: { friendly_name: "Water pump Flow" } },
      "binary_sensor.shower": { attributes: { friendly_name: "Zone Shower" } },
    },
    entities: {
      "sensor.flow": { entity_id: "sensor.flow", area_id: "kitchen" },
      "binary_sensor.shower": { entity_id: "binary_sensor.shower", area_id: "shower" },
    },
    devices: {},
    areas: {
      kitchen: { area_id: "kitchen", name: "Kitchen" },
      shower: { area_id: "shower", name: "Shower" },
    },
  };

  test("unavailable clause prefixes the area", () => {
    expect(summariseUnavailable({ entities: ["sensor.flow"] }, { hass: hassArea })).toBe(
      "Kitchen · Water pump Flow is unavailable",
    );
  });

  test("occupancy clause suppresses a redundant area", () => {
    expect(
      summariseOccupancy(
        { sensors: ["binary_sensor.shower"], occupied: false },
        { hass: hassArea },
      ),
    ).toBe("Zone Shower is clear");
  });
});

describe("wording that depends on the language", () => {
  const de = { language: "de" } as any;
  const action = (ids: string[]): ActionSpec => ({
    service: "homeassistant.turn_on",
    entity_ids: ids,
    params: {},
  });

  test("a mixed-domain target count uses the language's own plural", () => {
    expect(summariseAction(action(["light.a", "switch.b", "fan.c"]), { hass: de })).toContain(
      "3 Ziele",
    );
    expect(summariseAction(action(["light.a", "switch.b"]), { hass: {} as any })).toContain(
      "2 targets",
    );
  });

  test("a single-domain target count stays in the language", () => {
    expect(summariseAction(action(["light.a"]), { hass: de })).toContain("1 Ziel (light)");
    expect(summariseAction(action(["light.a", "light.b"]), { hass: de })).toContain(
      "2 Ziele (light)",
    );
    expect(summariseAction(action(["light.a"]), { hass: {} as any })).toContain("1 light");
  });

  test("dates follow the language's day and month order", () => {
    const date = { include: [{ kind: "date", month: 12, day: 24 }], exclude: [] } as DayPredicate;
    const range = {
      include: [{ kind: "date_range", from: { month: 6, day: 1 }, to: { month: 8, day: 31 } }],
      exclude: [],
    } as DayPredicate;
    expect(summariseDay(date, { hass: de })).toBe("24. Dezember");
    expect(summariseDay(range, { hass: de })).toBe("1. Juni → 31. August");
    expect(summariseDay(date, { hass: { language: "es" } as any })).toBe("24 de Diciembre");
    expect(summariseDay(date, { hass: { language: "pt" } as any })).toBe("24 de Dezembro");
    expect(summariseDay(date, { hass: { language: "fr" } as any })).toBe("24 Décembre");
  });

  test("compass sectors use the language's letters", () => {
    const sun = { azimuth: { sectors: ["E", "SE", "W"] } } as any;
    expect(summariseSun(sun, { hass: de })).toBe("O/SO/W");
    expect(summariseSun(sun, { hass: { language: "es" } as any })).toBe("E/SE/O");
    expect(summariseSun(sun)).toBe("E/SE/W");
  });
});

describe("sensor and people summaries are translated", () => {
  const de = { language: "de" } as any;

  test("a person's location reads in the language", () => {
    const home = { who: ["person.anna"], quant: "any" } as any;
    expect(summarisePeople(home, { hass: de })).toContain("ist: zu Hause");
    expect(summarisePeople({ ...home, negate: true }, { hass: de })).toContain(
      "ist nicht: zu Hause",
    );
    expect(summarisePeople(home, { hass: { language: "fr" } as any })).toContain("est à la maison");
  });

  describe("a plural subject takes a plural verb", () => {
    const everybody = { quant: "everyone", where: "home" } as any;
    const allOf = { who: ["person.anna", "person.ben"], quant: "everyone", where: "home" } as any;
    const hass = (language: string) => ({ language }) as any;

    test.each([
      ["de", "Alle sind: zu Hause", "Alle sind nicht: zu Hause"],
      ["es", "Todos están en casa", "Todos no están en casa"],
      ["pt", "Todos estão em casa", "Todos não estão em casa"],
      // "Tout le monde" is grammatically singular, unlike "Tous parmi :" below.
      ["fr", "Tout le monde est à la maison", "Tout le monde est hors de la maison"],
      ["en", "Everybody is at Home", "Everybody is not at Home"],
    ])("everybody in %s", (language, positive, negative) => {
      const ctx = { hass: hass(language) };
      expect(summarisePeople(everybody, ctx)).toBe(positive);
      expect(summarisePeople({ ...everybody, negate: true }, ctx)).toBe(negative);
    });

    test.each([
      ["de", "Alle von: (Anna, Ben) sind: zu Hause", "Alle von: (Anna, Ben) sind nicht: zu Hause"],
      ["es", "Todos: (Anna, Ben) están en casa", "Todos: (Anna, Ben) no están en casa"],
      ["pt", "Todos de: (Anna, Ben) estão em casa", "Todos de: (Anna, Ben) não estão em casa"],
      [
        "fr",
        "Tous parmi : (Anna, Ben) sont à la maison",
        "Tous parmi : (Anna, Ben) sont hors de la maison",
      ],
      ["en", "All of: (Anna, Ben) is at Home", "All of: (Anna, Ben) is not at Home"],
    ])("all of several people in %s", (language, positive, negative) => {
      const ctx = { hass: hass(language) };
      expect(summarisePeople(allOf, ctx)).toBe(positive);
      expect(summarisePeople({ ...allOf, negate: true }, ctx)).toBe(negative);
    });

    test("a duration still follows the plural connector", () => {
      const pred = { ...everybody, for: { h: 0, m: 20, s: 0 }, for_mode: "at_least" };
      expect(summarisePeople(pred, { hass: hass("es") })).toBe("Todos están en casa durante ≥20m");
      expect(summarisePeople(pred)).toBe("Everybody is at Home for ≥20m");
    });

    test("subjects that are grammatically singular keep the singular verb", () => {
      const ctx = { hass: hass("de") };
      const two = ["person.anna", "person.ben"];
      expect(summarisePeople({ quant: "any", where: "home" }, ctx)).toBe(
        "Irgendjemand ist: zu Hause",
      );
      expect(summarisePeople({ quant: "nobody", where: "home" }, ctx)).toBe(
        "Niemand ist: zu Hause",
      );
      expect(summarisePeople({ who: two, quant: "any", where: "home" }, ctx)).toBe(
        "Mindestens eine von: (Anna, Ben) ist: zu Hause",
      );
      expect(summarisePeople({ who: two, quant: "nobody", where: "home" }, ctx)).toBe(
        "Keine von: (Anna, Ben) ist: zu Hause",
      );
      expect(summarisePeople({ ...allOf, who: ["person.anna"] }, ctx)).toBe("Anna ist: zu Hause");
    });
  });

  test("occupancy reads in the language for one sensor and for several", () => {
    const one = { sensors: ["binary_sensor.flur"], occupied: true } as any;
    const two = { sensors: ["binary_sensor.a", "binary_sensor.b"], occupied: false, quant: "all" };
    expect(summariseOccupancy(one, { hass: de })).toContain("ist erkannt");
    expect(summariseOccupancy({ ...one, negate: true }, { hass: de })).toContain(
      "ist nicht erkannt",
    );
    const several = summariseOccupancy(two as any, { hass: de });
    expect(several).toContain("Alle von (");
    expect(several).toContain("sind frei");
  });

  describe("occupancy words agree with a plural subject", () => {
    const sensors = ["binary_sensor.a", "binary_sensor.b"];
    const ids = sensors.join(", ");
    const hass = (language: string) => ({ language }) as any;

    test.each([
      ["fr", true, `Tous parmi (${ids}) sont détectés`],
      ["fr", false, `Tous parmi (${ids}) sont libres`],
      ["es", true, `Todos de (${ids}) están detectados`],
      ["es", false, `Todos de (${ids}) están libres`],
      ["pt", true, `Todos de (${ids}) estão detetados`],
      ["pt", false, `Todos de (${ids}) estão livres`],
      ["de", true, `Alle von (${ids}) sind erkannt`],
      ["de", false, `Alle von (${ids}) sind frei`],
      ["en", true, `All of (${ids}) are detected`],
      ["en", false, `All of (${ids}) are clear`],
    ])("all of several sensors in %s, occupied %s", (language, occupied, text) => {
      const pred = { sensors, occupied, quant: "all" } as any;
      expect(summariseOccupancy(pred, { hass: hass(language) })).toBe(text);
    });

    test("the plural word carries through to the duration clause", () => {
      const pred = { sensors, occupied: false, quant: "all", for: { h: 0, m: 20, s: 0 } } as any;
      expect(summariseOccupancy(pred, { hass: hass("fr") })).toBe(
        `Tous parmi (${ids}) sont libres pendant ≥20m`,
      );
    });

    test.each([
      ["fr", true, "binary_sensor.a est détecté"],
      ["fr", false, "binary_sensor.a est libre"],
      ["es", true, "binary_sensor.a está detectado"],
      ["pt", false, "binary_sensor.a está livre"],
    ])("one sensor stays singular in %s, occupied %s", (language, occupied, text) => {
      const pred = { sensors: ["binary_sensor.a"], occupied, quant: "all" } as any;
      expect(summariseOccupancy(pred, { hass: hass(language) })).toBe(text);
    });

    test("any of several sensors stays singular", () => {
      const pred = { sensors, occupied: false, quant: "any" } as any;
      expect(summariseOccupancy(pred, { hass: hass("es") })).toBe(
        `Cualquiera de (${ids}) está libre`,
      );
    });
  });

  describe("negation is part of the verb", () => {
    const one = { sensors: ["binary_sensor.a"], occupied: true, negate: true } as any;
    const several = { sensors: ["binary_sensor.a", "binary_sensor.b"], negate: true } as any;
    const ids = "binary_sensor.a, binary_sensor.b";
    const hass = (language: string) => ({ language }) as any;

    test.each([
      ["es", "binary_sensor.a no está detectado"],
      ["pt", "binary_sensor.a não está detetado"],
      ["fr", "binary_sensor.a n'est pas détecté"],
      ["de", "binary_sensor.a ist nicht erkannt"],
      ["en", "binary_sensor.a is not detected"],
    ])("one occupancy sensor in %s", (language, text) => {
      expect(summariseOccupancy(one, { hass: hass(language) })).toBe(text);
    });

    test.each([
      ["es", `Todos de (${ids}) no están detectados`],
      ["de", `Alle von (${ids}) sind nicht erkannt`],
      ["en", `All of (${ids}) are not detected`],
    ])("all of several occupancy sensors in %s", (language, text) => {
      const pred = { ...several, occupied: true, quant: "all" };
      expect(summariseOccupancy(pred, { hass: hass(language) })).toBe(text);
    });

    test.each([
      ["es", `Cualquiera de (${ids}) no está detectado`],
      ["de", `Mindestens eines von (${ids}) ist nicht erkannt`],
      ["en", `Any of (${ids}) is not detected`],
    ])("any of several occupancy sensors in %s", (language, text) => {
      const pred = { ...several, occupied: true, quant: "any" };
      expect(summariseOccupancy(pred, { hass: hass(language) })).toBe(text);
    });

    test.each([
      ["es", "binary_sensor.a no está 50–300 lx"],
      ["de", "binary_sensor.a ist nicht 50–300 lx"],
      ["en", "binary_sensor.a is not 50–300 lx"],
    ])("one lux sensor in %s", (language, text) => {
      const pred = { sensors: ["binary_sensor.a"], min: 50, max: 300, negate: true };
      expect(summariseCondition("lux", pred, { hass: hass(language) })).toBe(text);
    });

    test.each([
      ["es", `Todos de (${ids}) no están 50–300 lx`],
      ["de", `Alle von (${ids}) sind nicht 50–300 lx`],
      ["en", `All of (${ids}) are not 50–300 lx`],
    ])("all of several lux sensors in %s", (language, text) => {
      const pred = { ...several, min: 50, max: 300, quant: "all" };
      expect(summariseCondition("lux", pred, { hass: hass(language) })).toBe(text);
    });

    test.each([
      ["es", "a NO es on"],
      ["pt", "a NÃO é on"],
      ["fr", "a n'est PAS on"],
      ["de", "a ist NICHT on"],
      ["en", "a is NOT on"],
    ])("an inlined state negation in %s", (language, text) => {
      const pred = { kind: "not", item: { kind: "is", entity_id: "a", states: ["on"] } };
      expect(summariseState(pred as StatePredicate, { hass: hass(language) })).toBe(text);
    });
  });

  test("unavailable reads in the language", () => {
    const pred = { entities: ["sensor.a", "sensor.b"] } as any;
    const text = summariseUnavailable(pred, { hass: de });
    expect(text).toContain("Mindestens eines von (");
    expect(text).toContain("ist nicht verfügbar");
  });
});

describe("summaries of partial, empty and unusual values", () => {
  const ctx = { hass: noLocalize };

  test("template: the template text, (any) when absent, and the raw value otherwise", () => {
    expect(summariseTemplate({ template: "{{ a }}" }, ctx)).toBe("{{ a }}");
    expect(summariseTemplate(null, ctx)).toBe("(any)");
    expect(summariseTemplate("legacy" as any, ctx)).toBe("legacy");
  });

  test("occupancy and lux without sensors read as any", () => {
    expect(summariseOccupancy({ sensors: [] }, ctx)).toBe("any");
    expect(summariseLux({ sensors: [] }, ctx)).toBe("any");
    expect(summariseLux(null as any, ctx)).toBe("any");
  });

  test.each([
    [50, 300, "50–300 lx"],
    [null, 10, "<10 lx"],
    [1000, null, "≥1000 lx"],
    [null, null, "any lux"],
  ])("lux band %s..%s reads %s", (min, max, expected) => {
    expect(fmtLuxBand(min, max)).toBe(expected);
  });

  test("weather with only groups or only thresholds", () => {
    expect(summariseWeather({ groups: ["very_wet"] } as any, ctx)).toBe("Very Wet");
    const threshold = { attribute: "temperature", op: "<", value: 5 };
    expect(summariseWeather({ thresholds: [threshold] } as any, ctx)).toBe("Temperature < 5");
  });

  test("sun with an empty elevation and no azimuth reads as any", () => {
    expect(summariseSun({ elevation: {} } as SunPredicate, ctx)).toBe("any");
  });

  test("a zero-length 'for' is left out of the state summary", () => {
    const atom = { kind: "is", entity_id: "light.a", states: ["on"], for: { h: 0, m: 0, s: 0 } };
    expect(summariseState(atom as StatePredicate, ctx)).not.toContain("for");
  });

  test("a numeric comparison without a threshold shows no value", () => {
    const atom = { kind: ">", entity_id: "sensor.a", states: [] };
    expect(summariseState(atom as StatePredicate, ctx).trim()).toMatch(/>$/);
  });

  test("selectorUnit reads the unit, ignoring selectors without one", () => {
    expect(selectorUnit({ number: { unit_of_measurement: "%" } })).toBe("%");
    expect(selectorUnit({ text: null })).toBeUndefined();
    expect(selectorUnit(undefined)).toBeUndefined();
  });

  test("an argument that targets an area, not entities, is shown in full", () => {
    expect(formatArgValue(noLocalize, { area_id: "den" })).toBe('{"area_id":"den"}');
  });

  test("a target count ignores ids without a domain", () => {
    const action = (entity_ids: string[]): ActionSpec => ({
      service: "x.y",
      entity_ids,
      params: {},
    });
    expect(summariseAction(action(["orphan"]), ctx)).toContain("1 target");
    expect(summariseAction(action(["orphan", "stray"]), ctx)).toContain("2 targets");
    expect(summariseAction(action(["orphan", "light.a"]), ctx)).toContain("2 lights");
  });
});

describe("summariseBlocker — nested state logic", () => {
  const ctx = { hass: noLocalize };
  const is = (id: string) => ({ kind: "is", entity_id: `light.${id}`, states: ["on"] });
  const isNot = (id: string) => ({ ...is(id), kind: "is_not" });
  const and = (...items: unknown[]) => ({ kind: "and", items });
  const or = (...items: unknown[]) => ({ kind: "or", items });
  const not = (item: unknown) => ({ kind: "not", item });
  const summary = (state: unknown) =>
    summariseBlocker({ name: "x", when: { state }, actions: [] }, ctx);

  test("a double negation stays a guard, not a release", () => {
    expect(summary(not(isNot("a")))).toBe("Block while NOT light.a is not on");
  });

  test("an OR of negations inside an OR releases when all of them hold", () => {
    expect(summary(or(is("c"), or(isNot("a"), isNot("b"))))).toBe(
      "Block while light.c is on OR until (light.a is on AND light.b is on)",
    );
  });

  test("an AND nested in an OR is bracketed", () => {
    expect(summary(or(and(is("a"), is("b")), is("c")))).toBe(
      "Block while (light.a is on AND light.b is on) OR light.c is on",
    );
  });

  test("a negated atom inside a nested AND reads as 'is NOT'", () => {
    expect(summary(or(and(not(is("a")), is("b")), is("c")))).toBe(
      "Block while (light.a is NOT on AND light.b is on) OR light.c is on",
    );
  });
});
