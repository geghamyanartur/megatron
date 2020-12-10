import Vue from 'vue'
import Router from 'vue-router'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _3d07ce51 = () => interopDefault(import('../pages/adminio/index.vue' /* webpackChunkName: "pages/adminio/index" */))
const _312bcce0 = () => interopDefault(import('../pages/coming-soon.vue' /* webpackChunkName: "pages/coming-soon" */))
const _52b0c86d = () => interopDefault(import('../pages/dashboard.vue' /* webpackChunkName: "pages/dashboard" */))
const _06ce8930 = () => interopDefault(import('../pages/dashboard/index.vue' /* webpackChunkName: "pages/dashboard/index" */))
const _16b7fd3d = () => interopDefault(import('../pages/dashboard/partners.vue' /* webpackChunkName: "pages/dashboard/partners" */))
const _9a6835fc = () => interopDefault(import('../pages/dashboard/rewards.vue' /* webpackChunkName: "pages/dashboard/rewards" */))
const _893d1306 = () => interopDefault(import('../pages/dashboard/stats.vue' /* webpackChunkName: "pages/dashboard/stats" */))
const _20be9a42 = () => interopDefault(import('../pages/marketing/index.vue' /* webpackChunkName: "pages/marketing/index" */))
const _354b3f3c = () => interopDefault(import('../pages/partners.vue' /* webpackChunkName: "pages/partners" */))
const _30cac076 = () => interopDefault(import('../pages/r/_id.vue' /* webpackChunkName: "pages/r/_id" */))
const _e4daffaa = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))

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
    component: _3d07ce51,
    name: "adminio"
  }, {
    path: "/coming-soon",
    component: _312bcce0,
    name: "coming-soon"
  }, {
    path: "/dashboard",
    component: _52b0c86d,
    children: [{
      path: "",
      component: _06ce8930,
      name: "dashboard"
    }, {
      path: "partners",
      component: _16b7fd3d,
      name: "dashboard-partners"
    }, {
      path: "rewards",
      component: _9a6835fc,
      name: "dashboard-rewards"
    }, {
      path: "stats",
      component: _893d1306,
      name: "dashboard-stats"
    }]
  }, {
    path: "/marketing",
    component: _20be9a42,
    name: "marketing"
  }, {
    path: "/partners",
    component: _354b3f3c,
    name: "partners"
  }, {
    path: "/r/:id?",
    component: _30cac076,
    name: "r-id"
  }, {
    path: "/",
    component: _e4daffaa,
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
