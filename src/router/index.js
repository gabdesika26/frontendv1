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
    meta: {requiereAut: true},
    path: '/perfildocview',
    name: 'Perfild',
    // route level code-splitting
    // this generates a separate chunk (perfildocview.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "perfildocview" */ '../views/perfildocview.vue')
    }
  },
       {
    meta: {requiereAut: true},    
    path: '/perfilpacview/:id?',
    name: 'Perfilp',
    // route level code-splitting
    // this generates a separate chunk (perfilpacview.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "perfilpacview" */ '../views/perfilpacview.vue')
    }
    
  },
       {
    meta: {requiereAut: true},
    path: '/perfilhosview',
    name: 'Perfilh',
    // route level code-splitting
    // this generates a separate chunk (perfilhosview.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "perfilhosview" */ '../views/perfilhosview.vue')
    }
  },
  {
    meta: {requiereAut: true},
    path: '/regisinterview',
    name: 'regisinter',
    // route level code-splitting
    // this generates a separate chunk (regisinter.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: function () {
      return import(/* webpackChunkName: "regisinter" */ '../views/regisinterview.vue')
    }
  }
]
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})
router.beforeEach((to, from, next)=>{
const token=localStorage.getItem('token');
const rutautenticada = to.matched.some(record=> record.meta.requiereAut)
if (rutautenticada && !token){
  next('/');
} else{
  next();
}
});
export default router
