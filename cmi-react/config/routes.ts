/**
 * @name umi 的路由配置
 * @description 只支持 path,component,routes,redirect,wrappers,name,icon 的配置
 * @param path  path 只支持两种占位符配置，第一种是动态参数 :id 的形式，第二种是 * 通配符，通配符只能出现路由字符串的最后。
 * @param component 配置 location 和 path 匹配后用于渲染的 React 组件路径。可以是绝对路径，也可以是相对路径，如果是相对路径，会从 src/pages 开始找起。
 * @param routes 配置子路由，通常在需要为多个路径增加 layout 组件时使用。
 * @param redirect 配置路由跳转
 * @param wrappers 配置路由组件的包装组件，通过包装组件可以为当前的路由组件组合进更多的功能。 比如，可以用于路由级别的权限校验
 * @param name 配置路由的标题，默认读取国际化文件 menu.ts 中 menu.xxxx 的值，如配置 name 为 login，则读取 menu.ts 中 menu.login 的取值作为标题
 * @param icon 配置路由的图标，取值参考 https://ant.design/components/icon-cn， 注意去除风格后缀和大小写，如想要配置图标为 <StepBackwardOutlined /> 则取值应为 stepBackward 或 StepBackward，如想要配置图标为 <UserOutlined /> 则取值应为 user 或者 User
 * @doc https://umijs.org/docs/guides/routes
 */
export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user/login',
        name: 'login',
        component: './user/login',
      },
      {
        path: '/user',
        redirect: '/user/login',
      },
      {
        name: 'register-result',
        icon: 'checkCircle',
        path: '/user/register-result',
        component: './user/register-result',
      },
      {
        name: 'register',
        icon: 'userAdd',
        path: '/user/register',
        component: './user/register',
      },
      {
        name: '404',
        component: './exception/404',
        path: '/user/*',
      },
    ],
  },
  {
    path: '/welcome',
    name: 'welcome',
    icon: 'home',
    component: './Welcome',
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    icon: 'dashboard',
    routes: [
      {
        path: '/dashboard',
        redirect: '/dashboard/analysis',
      },
      {
        name: 'analysis',
        icon: 'barChart',
        path: '/dashboard/analysis',
        component: './dashboard/analysis',
      },
      {
        name: 'monitor',
        icon: 'monitor',
        path: '/dashboard/monitor',
        component: './dashboard/monitor',
      },
      {
        name: 'workplace',
        icon: 'desktop',
        path: '/dashboard/workplace',
        component: './dashboard/workplace',
      },
    ],
  },
  {
    path: '/customer',
    name: 'customer',
    icon: 'idcard',
    routes: [
      {
        path: '/customer',
        redirect: '/customer/insight',
      },
      {
        name: 'insight',
        icon: 'eye',
        path: '/customer/insight',
        component: './dashboard/analysis',
      },
      {
        name: 'list',
        icon: 'table',
        path: '/customer/list',
        component: './table-list',
      },
    ],
  },
  {
    path: '/market',
    name: 'market',
    icon: 'fund',
    routes: [
      {
        path: '/market',
        redirect: '/market/opportunity',
      },
      {
        name: 'opportunity',
        icon: 'dollarCircle',
        path: '/market/opportunity',
        component: './list/card-list',
      },
      {
        name: 'intelligence',
        icon: 'global',
        path: '/market/intelligence',
        component: './list/search/articles',
      },
    ],
  },
  {
    path: '/operation',
    name: 'operation',
    icon: 'aim',
    routes: [
      {
        path: '/operation',
        redirect: '/operation/map',
      },
      {
        name: 'map',
        icon: 'compass',
        path: '/operation/map',
        component: './dashboard/monitor',
      },
      {
        name: 'tasks',
        icon: 'schedule',
        path: '/operation/tasks',
        component: './table-list',
      },
    ],
  },
  {
    path: '/workstation',
    name: 'workstation',
    icon: 'solution',
    routes: [
      {
        path: '/workstation',
        redirect: '/workstation/executive',
      },
      {
        name: 'executive',
        icon: 'crown',
        path: '/workstation/executive',
        component: './dashboard/workplace',
      },
      {
        name: 'operator',
        icon: 'team',
        path: '/workstation/operator',
        component: './profile/basic',
      },
    ],
  },
  {
    path: '/admin',
    name: 'admin',
    icon: 'setting',
    access: 'canAdmin',
    routes: [
      {
        path: '/admin',
        redirect: '/admin/system',
      },
      {
        path: '/admin/system',
        name: 'system',
        component: './Admin',
      },
    ],
  },
  {
    path: '/',
    redirect: '/welcome',
  },
  {
    component: './exception/404',
    path: '/*',
  },
];
