import Vue from 'vue'
import Router from 'vue-router'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _b0ded928 = () => interopDefault(import('../pages/adminio/index.vue' /* webpackChunkName: "pages/adminio/index" */))
const _4dc91cbb = () => interopDefault(import('../pages/coming-soon.vue' /* webpackChunkName: "pages/coming-soon" */))
const _0e865308 = () => interopDefault(import('../pages/dashboard.vue' /* webpackChunkName: "pages/dashboard" */))
const _1b8b18ea = () => interopDefault(import('../pages/dashboard/index.vue' /* webpackChunkName: "pages/dashboard/index" */))
const _59f53102 = () => interopDefault(import('../pages/dashboard/partners.vue' /* webpackChunkName: "pages/dashboard/partners" */))
const _72e6a49d = () => interopDefault(import('../pages/dashboard/rewards.vue' /* webpackChunkName: "pages/dashboard/rewards" */))
const _b2653e50 = () => interopDefault(import('../pages/dashboard/stats.vue' /* webpackChunkName: "pages/dashboard/stats" */))
const _0c2a849d = () => interopDefault(import('../pages/marketing/index.vue' /* webpackChunkName: "pages/marketing/index" */))
const _18a8d332 = () => interopDefault(import('../pages/partners.vue' /* webpackChunkName: "pages/partners" */))
const _bba85ede = () => interopDefault(import('../pages/r/_id.vue' /* webpackChunkName: "pages/r/_id" */))
const _0218df74 = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))

// TODO: remove in Nuxt 3
const emptyFn = () => {}
const originalPush = Router.prototype.push
Router.prototype.push = function push (location, onComplete = emptyFn, onAbort) {
  return originalPush.call(this, location, onComplete, onAbort)
}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/adminio",
    component: _b0ded928,
    name: "adminio"
  }, {
    path: "/coming-soon",
    component: _4dc91cbb,
    name: "coming-soon"
  }, {
    path: "/dashboard",
    component: _0e865308,
    children: [{
      path: "",
      component: _1b8b18ea,
      name: "dashboard"
    }, {
      path: "partners",
      component: _59f53102,
      name: "dashboard-partners"
    }, {
      path: "rewards",
      component: _72e6a49d,
      name: "dashboard-rewards"
    }, {
      path: "stats",
      component: _b2653e50,
      name: "dashboard-stats"
    }]
  }, {
    path: "/marketing",
    component: _0c2a849d,
    name: "marketing"
  }, {
    path: "/partners",
    component: _18a8d332,
    name: "partners"
  }, {
    path: "/r/:id?",
    component: _bba85ede,
    name: "r-id"
  }, {
    path: "/",
    component: _0218df74,
    name: "index"
  }],

  fallback: false
}

export function createRouter () {
  const router = new Router(routerOptions)
  const resolve = router.resolve.bind(router)

  // encodeURI(decodeURI()) ~> support both encoded and non-encoded urls
  router.resolve = (to, current, append) => {
    if (typeof to === 'string') {
      to = encodeURI(decodeURI(to))
    }
    return resolve(to, current, append)
  }

  return router
}
