import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/**
 * Returns true only once the component has mounted on the client.
 * Uses useSyncExternalStore (server snapshot = false, client snapshot =
 * true) instead of `useEffect(() => setState(true))` to avoid the
 * cascading-render lint rule while still preventing hydration mismatches
 * for theme-dependent UI.
 */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
