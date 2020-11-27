import Vue from 'vue'
import Router from 'vue-router'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _1906de1e = () => interopDefault(import('../pages/adminio/index.vue' /* webpackChunkName: "pages/adminio/index" */))
const _559e9100 = () => interopDefault(import('../pages/coming-soon.vue' /* webpackChunkName: "pages/coming-soon" */))
const _19c5b860 = () => interopDefault(import('../pages/dashboard/index.vue' /* webpackChunkName: "pages/dashboard/index" */))
const _0d0d34e2 = () => interopDefault(import('../pages/marketing/index.vue' /* webpackChunkName: "pages/marketing/index" */))
const _65f3de9d = () => interopDefault(import('../pages/dashboard/partners.vue' /* webpackChunkName: "pages/dashboard/partners" */))
const _744350bc = () => interopDefault(import('../pages/dashboard/rewards.vue' /* webpackChunkName: "pages/dashboard/rewards" */))
const _b09fddc6 = () => interopDefault(import('../pages/dashboard/stats.vue' /* webpackChunkName: "pages/dashboard/stats" */))
const _6a07b9d4 = () => interopDefault(import('../pages/r/_id.vue' /* webpackChunkName: "pages/r/_id" */))
const _27c3e2cb = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))

// TODO: remove in Nuxt 3
const emptyFn = () => {}
const originalPush = Router.prototype.push
Router.prototype.push = function push (location, onComplete = emptyFn, onAbort) {
  return originalPush.call(this, location, onComplete, onAbort)
}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: decodeURI('/'),
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/adminio",
    component: _1906de1e,
    name: "adminio"
  }, {
    path: "/coming-soon",
    component: _559e9100,
    name: "coming-soon"
  }, {
    path: "/dashboard",
    component: _19c5b860,
    name: "dashboard"
  }, {
    path: "/marketing",
    component: _0d0d34e2,
    name: "marketing"
  }, {
    path: "/dashboard/partners",
    component: _65f3de9d,
    name: "dashboard-partners"
  }, {
    path: "/dashboard/rewards",
    component: _744350bc,
    name: "dashboard-rewards"
  }, {
    path: "/dashboard/stats",
    component: _b09fddc6,
    name: "dashboard-stats"
  }, {
    path: "/r/:id?",
    component: _6a07b9d4,
    name: "r-id"
  }, {
    path: "/",
    component: _27c3e2cb,
    name: "index"
  }],

  fallback: false
}

export function createRouter () {
  return new Router(routerOptions)
}
