import type { RouteRecordRaw } from 'vue-router';

const NestedLayout = () => import('#/layouts/NestedLayout.vue');

const routes: RouteRecordRaw[] = [
  {
    component: NestedLayout,
    meta: {
      icon: 'lucide:user-pen',
      order: 20,
      title: 'page.author.title',
    },
    name: 'Author',
    path: '/author',
    redirect: 'list',
    children: [
      {
        name: 'AuthorList',
        path: 'list',
        component: () => import('#/views/author/list.vue'),
        meta: {
          icon: 'lucide:list',
          title: 'page.author.list',
        },
      },
      {
        name: 'AuthorCreate',
        path: 'create',
        component: () => import('#/views/author/create.vue'),
        meta: {
          hideInMenu: true,
          title: 'page.author.create',
        },
      },
      {
        name: 'AuthorEdit',
        path: ':id/edit',
        component: () => import('#/views/author/edit.vue'),
        meta: {
          hideInMenu: true,
          title: 'page.author.edit',
        },
      },
    ],
  },
];

export default routes;
