/**
 * Shared `<ha-form>` schema item types and selector helper.
 *
 * `<ha-form>` is driven by an array of schema items, each naming a field and
 * carrying a selector that HA renders into the appropriate widget. These loose
 * shapes used to be redeclared in every view that builds a form; they live here
 * now so all views share a single definition.
 */

/** A single ha-form schema item with a required selector. */
export type HaFormSchema = {
  name: string;
  required?: boolean;
  selector: Record<string, unknown>;
};

/** ha-form schema item where the selector may be absent and an optional
 *  `description` carries a suggested value or hint suffix. */
export type HaFormSchemaEntry = {
  name: string;
  selector?: unknown;
  required?: boolean;
  description?: { suggested_value?: unknown } | string;
};

/** The selector for a form with no targeted entity. HA disables a `state`
 *  selector (e.g. a light's `effect`) that has no entity to read its options
 *  from, so that becomes a text box. */
export function targetlessSelector(selector: unknown): Record<string, unknown> {
  if (!selector) return { text: {} };
  const { state } = selector as {
    state?: { entity_id?: string | string[]; multiple?: boolean } | null;
  };
  if (state === undefined || state?.entity_id?.length) return selector as Record<string, unknown>;
  return { text: state?.multiple ? { multiple: true } : {} };
}
