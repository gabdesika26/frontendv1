import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/aboutview',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "about" */ '../views/aboutview.vue')
    }
  },
    {
    path: '/regisview',
    name: 'regis',
    // route level code-splitting
    // this generates a separate chunk (regis.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "regis" */ '../views/regisview.vue')
    }
  },
   {
    path: '/contactview',
    name: 'contactview',
    // route level code-splitting
    // this generates a separate chunk (contactview.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "contactview" */ '../views/contactview.vue')
    }
  },
     {
    path: '/perfildocview',
    name: 'Perfild',
    // route level code-splitting
    // this generates a separate chunk (perfildocview.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "perfildocview" */ '../views/perfildocview.vue')
    }
  }
]
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
