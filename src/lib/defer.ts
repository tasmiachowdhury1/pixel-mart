/**
 * Runs `fn` in a microtask and returns a cancellation callback.
 *
 * Effects must not trigger state updates synchronously during the render
 * pass — that causes cascading renders (react-hooks/set-state-in-effect).
 * Scheduling the work in a microtask keeps it before the next paint (so
 * loading states still appear in the same frame) while moving every state
 * update out of the synchronous effect body.
 *
 * Usage inside an effect:
 *
 *   useEffect(() => defer(() => fetchItems()), [fetchItems]);
 */
export function defer(fn: () => void): () => void {
    let cancelled = false;

    queueMicrotask(() => {
        if (!cancelled) fn();
    });

    return () => {
        cancelled = true;
    };
}
