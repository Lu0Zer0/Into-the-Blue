import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// 这份表同时生成路由、顶栏和页脚。每个栏目有自己的 .vue 文件。
export const sections = [
  { name: 'dive', label: '深海探索', en: 'Deep Dive', component: () => import('../views/DiveView.vue') },
  { name: 'atlas', label: '生物图鉴', en: 'Marine Life', component: () => import('../views/AtlasView.vue') },
  { name: 'map', label: '海域地图', en: 'Ocean Map', component: () => import('../views/MapView.vue') },
  { name: 'technology', label: '探测科技', en: 'Technology', component: () => import('../views/TechnologyView.vue') },
  { name: 'conservation', label: '海洋保护', en: 'Conservation', component: () => import('../views/ConservationView.vue') },
  { name: 'quiz', label: '知识挑战', en: 'Ocean Quiz', component: () => import('../views/QuizView.vue') },
]
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    ...sections.map(({ name, label, en, component }) => ({
      path: '/' + name, name, component, meta: { label, en },
    })),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    return saved || { top: 0 }
  },
})

router.afterEach(to => {
  document.title = to.meta.label ? to.meta.label + ' · 深蓝之境' : '深蓝之境 · Into the Blue'
})
export default router
