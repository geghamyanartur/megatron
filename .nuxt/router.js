import Vue from 'vue'
import Router from 'vue-router'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _366ee980 = () => interopDefault(import('../pages/adminio/index.vue' /* webpackChunkName: "pages/adminio/index" */))
const _faa43062 = () => interopDefault(import('../pages/coming-soon.vue' /* webpackChunkName: "pages/coming-soon" */))
const _328ad31c = () => interopDefault(import('../pages/dashboard.vue' /* webpackChunkName: "pages/dashboard" */))
const _42db949f = () => interopDefault(import('../pages/dashboard/index.vue' /* webpackChunkName: "pages/dashboard/index" */))
const _48bd876e = () => interopDefault(import('../pages/dashboard/partners.vue' /* webpackChunkName: "pages/dashboard/partners" */))
const _1fc3d0b1 = () => interopDefault(import('../pages/dashboard/rewards.vue' /* webpackChunkName: "pages/dashboard/rewards" */))
const _1122fc28 = () => interopDefault(import('../pages/dashboard/stats.vue' /* webpackChunkName: "pages/dashboard/stats" */))
const _5ccba5b1 = () => interopDefault(import('../pages/marketing/index.vue' /* webpackChunkName: "pages/marketing/index" */))
const _68fb7aa5 = () => interopDefault(import('../pages/r/_id.vue' /* webpackChunkName: "pages/r/_id" */))
const _74798b4c = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))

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
    component: _366ee980,
    name: "adminio"
  }, {
    path: "/coming-soon",
    component: _faa43062,
    name: "coming-soon"
  }, {
    path: "/dashboard",
    component: _328ad31c,
    children: [{
      path: "",
      component: _42db949f,
      name: "dashboard"
    }, {
      path: "partners",
      component: _48bd876e,
      name: "dashboard-partners"
    }, {
      path: "rewards",
      component: _1fc3d0b1,
      name: "dashboard-rewards"
    }, {
      path: "stats",
      component: _1122fc28,
      name: "dashboard-stats"
    }]
  }, {
    path: "/marketing",
    component: _5ccba5b1,
    name: "marketing"
  }, {
    path: "/r/:id?",
    component: _68fb7aa5,
    name: "r-id"
  }, {
    path: "/",
    component: _74798b4c,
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
