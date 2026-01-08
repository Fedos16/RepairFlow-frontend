import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useSessionStore } from './store'

export function authGuard(
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext
) {
  const sessionStore = useSessionStore()
  
  if (!sessionStore.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
}

export function guestGuard(
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext
) {
  const sessionStore = useSessionStore()
  
  if (sessionStore.isAuthenticated) {
    next({ name: 'dashboard' })
  } else {
    next()
  }
}
