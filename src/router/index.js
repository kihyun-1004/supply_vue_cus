import { createWebHistory, createRouter } from "vue-router";
import Login from '@/views/LoginView.vue'; // 페이지 컴포넌트 경로
import AutoLogin from '@/views/AutoLoginView.vue';
import store from '@/store'; // Vuex 스토어를 불러옵니다.
import axios from "axios";
import $ from "jquery";
const routes = [
  {
    path: '/:cmpny_id',
    name: 'Frame',
    component: () => import(/* webpackChunkName: "P" */'../views/layout/FrameView'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:cmpny_id/home',
    name: 'Home',
    component: () => import(/* webpackChunkName: "P" */'../views/HomeView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/:cmpny_id/login',
    name: 'Login',
    components:{
      default: Login
      ,login: Login
    }
  },
  {
    path: '/:cmpny_id/autoLogin',
    name: 'AutoLogin',
    components:{
      default: AutoLogin
      ,login: AutoLogin
    }
  },
  {
    path: '/:cmpny_id/testVie',
    name: 'TestVie',
    component:() => import(/* webpackChunkName: "P" */'../views/TestView.vue'),
    meta: { requiresAuth: true }
  },
  // {
  //   path: '/:cmpny_id/MDA0010',
  //   name: 'MDA0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDA/MDA0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDA0020',
  //   name: 'MDA0020',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDA/MDA0020.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDB0010',
  //   name: 'MDB0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDB/MDB0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDC0010',
  //   name: 'MDC0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDC/MDC0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDD0010',
  //   name: 'MDD0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDD/MDD0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDE0010',
  //   name: 'MDE0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDE/MDE0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDF0010',
  //   name: 'MDF0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDF/MDF0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDG0010',
  //   name: 'MDG0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDG/MDG0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDH0010',
  //   name: 'MDH0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDH/MDH0010.vue'),

  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDI0010',
  //   name: 'MDI0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDI/MDI0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/MDK0010',
  //   name: 'MDK0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/MDK/MDK0010.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMA0010',
  //   name: 'SMA0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0010.vue'),
  //   meta: { 
  //       requiresAuth: true,
  //   }
  // },
  // {
  //   path: '/:cmpny_id/SMA0020',
  //   name: 'SMA0020',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0020.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMA0022',
  //   name: 'SMA0022',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0022.vue'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMA0030',
  //   name: 'SMA0030',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0030'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMA0040',
  //   name: 'SMA0040',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0040'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMA0050',
  //   name: 'SMA0050',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0050'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMA0060',
  //   name: 'SMA0060',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMA/SMA0060'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMB0010',
  //   name: 'SMB0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMB/SMB0010'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMC0010',
  //   name: 'SMC0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMC/SMC0010'),
  //   meta: { requiresAuth: true }
  // },
  // {
  //   path: '/:cmpny_id/SMD0010',
  //   name: 'SMD0010',
  //   component: () => import(/* webpackChunkName: "P" */'../views/SMD/SMD0010'),
  //   meta: { requiresAuth: true }
  // },
  {
    path: '/:cmpny_id/TCC0030',
    name: 'TCC0030',
    component: () => import(/* webpackChunkName: "P" */'../views/TC/TCC/TCC0030'),
    meta: { requiresAuth: true }
  },
  // 임시 테스트용 MSC 라우터들
  {
    path: '/:cmpny_id/MSC0010',
    name: 'MSC0010',
    component: () => import(/* webpackChunkName: "P" */'../views/MS/MSC/MSC0010'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:cmpny_id/MSD0020',
    name: 'MSD0020',
    component: () => import(/* webpackChunkName: "P" */'../views/MS/MSD/MSD0020'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:cmpny_id/MSC0030',
    name: 'MSC0030',
    component: () => import(/* webpackChunkName: "P" */'../views/MS/MSC/MSC0030'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*', // 모든 일치하지 않는 경로에 대한 처리
    redirect: to => {
      const defaultCompanyCode = 'BN-BIP';

      const companyCode = to.params.pathMatch && to.params.pathMatch.length > 0 ? to.params.pathMatch[0] : defaultCompanyCode;
      console.log(to.params);
      if(store.state.isAuthenticated){
        resetTabActive();
        // return '/'+to.params.pathMatch[0]+'/home';
        return '/'+companyCode+'/home';
      }else{
        // return '/'+to.params.pathMatch[0]+'/login';
        return '/'+companyCode+'/login';
      }
    }
  },
  // 다른 페이지에 대한 라우트 추가
];

const resetTabActive = () => {
  const ti = JSON.parse(sessionStorage.getItem("tabItem"))
        ti.forEach((t) => {
          t.active = false;
        })
        sessionStorage.setItem("tabItem", JSON.stringify(ti))
        $(".active-tab").removeClass("active-tab")
}

const allroute = []

const menuRES = await axios.post(`http://${store.state.Hostname}:${store.state.SupplyGatewayPort}/getRoutes`, {
  CMPNY_ID: 'BN-GRU',
  EMPLYR_ID: 'admin',
});

function convertToRoute(Array, Id = "", Pid = null, se = "", Fullpath = "", Fullpathname = "") {
  const fullData = {
    pid: Pid,
    id: Id,
    Se: se,
    fullpath: Fullpath,
    fullpathname: Fullpathname
  }

  Array.forEach(r => {
    if (r.UPPER_MENU_ID == fullData.pid) {
      convertToRoute(Array, r.MENU_ID, r.MENU_ID, r.MENU_SE
        , `${Fullpath}/${r.MENU_ID == "ROOT" ? "views" : r.MENU_ID}`
        , `${Fullpathname}>${r.MENU_ID == "ROOT" ? "홈" : r.MENU_NM}`)
      fullData.fullpath = `${Fullpath}/${r.MENU_ID == "ROOT" ? "views" : r.MENU_ID}`;
      fullData.fullpathname = `${Fullpathname}>${r.MENU_ID == "ROOT" ? "홈" : r.MENU_NM}`;

      if (r.MENU_SE == "P") {
        const mRow = {
          path: r.MENU_ID,
          name: r.MENU_ID,
          component: fullData.fullpath,
          meta: {
            requiresAuth: true,
            pathfullname: fullData.fullpathname
          }
        }
        allroute.push(mRow)
      }
    }
  })
}

async function setRoute() {
  if (allroute != null) {
    for (var i = 0; i < allroute.length; i++) {
      const data = allroute[i];
        const componentName = data.component.substring(7);
        const routeRow = {
          path: `/:cmpny_id/${data.path}`,
          name: data.name,
          component: () => import(/* webpackChunkName: "P" */`../views/${componentName}`),
          meta: {
            requiresAuth: data.meta.requiresAuth,
            pathfullname: data.meta.pathfullname.replace(/^>/, '')
          }
        };
        routes.push(routeRow);
    }
  }
  return routes
}

convertToRoute(menuRES.data);

const router = createRouter({
  history: createWebHistory(),
  routes: await setRoute()
});
router.beforeEach((to, from, next) => {
  const isLoggedIn = sessionStorage.getItem('isAuthenticated')
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const cmpnyId = to.params.cmpny_id;

  // 로그인이 필요한 페이지이고 로그인되어 있지 않거나 cmpny_id가 다를 경우에만 리다이렉트
  if (requiresAuth && (!isLoggedIn || cmpnyId !== JSON.parse(sessionStorage.getItem('userInfo')).cmpny_id)) {
    sessionStorage.removeItem("userInfo");
    sessionStorage.removeItem("isAuthenticated");
    sessionStorage.removeItem("tabItem");
    sessionStorage.removeItem('bookMarkData')
    next(`/${cmpnyId}/login`);
  } else {
    const menuList = JSON.parse(sessionStorage.getItem("menuList"));
    if(menuList){
      let hasMenu = false;
      menuList.forEach((m) => {
        if(m.MENU_ID == to.name){
          hasMenu = true;
          return;
        }
      })
      
      if(hasMenu || to.name == "Home"){
        let fp = $(`.${from.name}`);
        let tp = $(`.${to.name}`);

        const fn = from.name == undefined ? "" : from.name.slice(0,2);
        const tn = to.name.slice(0,2);
        
        if (fp[0] == undefined && tp[0] == undefined){
          if(location.pathname.slice(cmpnyId.length + 2) != "Home"){
            setTimeout(() => {
              // const np = $(`.${location.pathname.slice(6)}`);
              const path = location.pathname;
              const lastSegment = path.replace(/\/$/, "").split("/").pop();
              // const np = $(`.${location.pathname.slice(6)}`);
              const np = $(`.${lastSegment}`);
              np.addClass("on");
              np.parents(".dep1-1").addClass("on np");
              np.parents(".dep2").slideDown(300);
              np.parents(".dep3").slideDown(300);
              np.parents(".dep3").parent().addClass("on");
            }, 10)
          }
        }
    
        if (fp != null && from.name != "home") {
          fp.removeClass("on");
          if (fn != tn) {
            fp.parents(".dep1-1").removeClass("on np");
            fp.parents(".dep2").slideUp(300);
          }
        }
    
        if (tp != null && to.name != "home") {
          tp.addClass("on");
          tp.parents(".dep1-1").addClass("on np");
          if (fn != tn) {
            tp.parents(".dep2").slideDown(300);
            tp.parents(".dep3").slideDown(300);
            tp.parents(".dep3").parent().addClass("on");
          }
        }
      
        next();
  
      } else {
        resetTabActive();
        next("/home");
      }

    }else{
      next();
    }
  }
});

export default router;