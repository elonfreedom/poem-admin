import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:tags',
      order: 20,
      title: 'page.category.title',
    },
    name: 'CategoryList',
    path: '/category',
    component: () => import('#/views/category/list.vue'),
  },
];

export default routes;
