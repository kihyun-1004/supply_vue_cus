<template>
  <div id="app">
    <div class="main-container-wrap">
      <Header v-if="isAuthenticated"/> <!-- Header 컴포넌트 추가 -->
      <div class="container-wrap" v-if="isAuthenticated">
        <Splitpanes class="default-theme" >
          <pane size="10">
            <LeftSideBar v-if="isAuthenticated"/> <!-- LSideBar 컴포넌트 추가 -->
          </pane>
          <Pane>
            <div class="container">
              <MDI_tab v-if="isAuthenticated"/> <!-- Mdi 컴포넌트 -->
              <FrameView></FrameView>
              <!--<router-view />  현재 활성화된 페이지 컴포넌트를 렌더링 -->
              <Footer v-if="isAuthenticated"/> <!-- Footer 컴포넌트 추가 -->
          </div>
          </Pane>
        </Splitpanes>
       
      </div>
      <router-view name="login"></router-view> <!-- 현재 활성화된 페이지 컴포넌트를 렌더링 -->
    </div>
  </div>
</template>

<script>
import Header from './views/layout/HeaderView.vue';
import Footer from './views/layout/FooterView.vue';
import LeftSideBar from './views/layout/LeftSideBar.vue';
import MDI_tab from './views/layout/MDIManager.vue';
import FrameView from './views/layout/FrameView.vue';
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
export default {
  name: 'App',
  components: {
    Header,
    Footer,
    MDI_tab,
    FrameView,
    LeftSideBar,
    Splitpanes,
    Pane

  },
  computed: {
    /** 로그인 확인 */
    isAuthenticated() {
        return this.$store.getters.isAuthenticated;
    }
  }
}

</script>

<style>

@import "./assets/css/import.css";
@import url('https://webfontworld.github.io/sandbox/SBAggro.css');

</style>
