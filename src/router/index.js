import { createRouter, createWebHistory } from 'vue-router'
import LoginView from './Views/LoginView.vue'
import HomeView from './Views/HomeView.vue'
import RegisterView from './Views/RegisterView.vue'
import { auth } from '../firebase/config'
import CreatePostView from './Views/createPostView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      name: 'login',
      path: '/login',
      component: LoginView,
      meta: {requiresAuth: false}
    },
    {
      name: 'register',
      path: '/register',
      component: RegisterView,
      meta: {requiresAuth: false}
    },
    {
      name: 'home',
      path: '/home',
      component: HomeView,
      meta: {requiresAuth: true}
    },
    {
      name: 'createPost',
      path: '/createPost',
      component:CreatePostView,
      meta: {requiresAuth: true}
    }

  ],
})
//authGuard
router.beforeEach((to, from, next) => {
 const user = auth.currentUser
 if (!user && to.meta.requiresAuth) {
  next('/login')
 } else {
  next()
 }
})
export default router
