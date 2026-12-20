/**
 * Dispatch the standard `value-changed` event used by every editor component
 * to bubble a new value to its parent. `bubbles` + `composed` so it crosses
 * shadow-DOM boundaries, matching HA's own form components.
 */
export function emitValueChanged(target: EventTarget, value: unknown): void {
  target.dispatchEvent(
    new CustomEvent("value-changed", {
      detail: { value },
      bubbles: true,
      composed: true,
    }),
  );
}

/**
 * Tell the scene editor whether a condition's input currently has an error
 * (`null` when it has none), so it can refuse to save or close the condition.
 */
export function emitRenderInvalid(target: EventTarget, error: string | null): void {
  target.dispatchEvent(
    new CustomEvent("render-invalid-changed", {
      detail: { error },
      bubbles: true,
      composed: true,
    }),
  );
}
