import type { ProLayoutProps } from '@ant-design/pro-components';

/**
 * @name
 */
const Settings: ProLayoutProps & {
  logo?: string;
} = {
  navTheme: 'light',
  colorPrimary: '#0a2540',
  layout: 'mix',
  contentWidth: 'Fluid',
  fixedHeader: false,
  fixSiderbar: true,
  colorWeak: false,
  title: '要客运营平台',
  logo: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHJ4PSIxMiIgZmlsbD0idXJsKCNncmFkKSIvPjxwYXRoIGQ9Ik0xNiAyNGMwIDQuNCAyLjYgOC4yIDYuNCAxMC4yVjI2aC0yLjR2LTRoMi40di0zYzAtMi40IDEuNC0zLjggMy44LTMuOCAxLjEgMCAyLjMuMiAyLjMuMnYyLjVoLTEuM2MtMS4zIDAtMS43LjgtMS43IDEuNnYxLjVoMi44bC0uNCA0aC0yLjR2OC4yYzMuOC0xLjkgNi40LTUuOCA2LjQtMTAuMnMtNi4zLTgtOC04eiIgZmlsbD0id2hpdGUiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQiIHgxPSIwIiB5MT0iMCIgeDI9IjQ4IiB5Mj0iNDgiPjxzdG9wIHN0b3AtY29sb3I9IiMwYTI1NDAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxYTVjOGEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L3N2Zz4=',
  iconfontUrl: '',
  token: {
    sider: {
      colorMenuBackground: '#0a1628',
      colorBgMenuItemHover: 'rgba(255,255,255,0.08)',
      colorBgMenuItemSelected: '#1a5c8a',
      colorTextMenu: 'rgba(255,255,255,0.65)',
      colorTextMenuSelected: '#fff',
      colorTextMenuActive: '#fff',
    },
  },
};

export default Settings;
