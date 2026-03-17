import { createRouter, createWebHistory } from 'vue-router'
import  Home from '@/pages/Home.vue'
import Produtos from '@/pages/Produtos.vue'
import Contato from '@/pages/Contato.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: Home, name: "Home" },
    { path: "/produto", component: Produtos, name: "Produtos"},
    { path: "/contato", component: Contato, name: "Contato" }
  ],
})

export default router
