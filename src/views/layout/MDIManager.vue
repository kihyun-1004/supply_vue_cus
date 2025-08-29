<template>
  <!-- MDI 영역 -->
  <div class="mdi-wrap">
    <div class="mdi">
      <ul class="tab">
        <li style="min-width: 50px;">
          <a href="#" title="HOME" class="btn-home" @click="HomeClick"></a>
        </li>
        <li class="tab-scroll" style="overflow-x: hidden;">
          <draggable tag="ul" class="tab-list" v-model="tabs" item-key="title">
            <template #item="{ element, index }">
              <li v-if="element" :key="element.title" :class="{ 'active-tab': element.active }">
                <a href="javascript:void(0)" class="components" :title="element.title" :data-tabcomponent="element.component" :data-index="index" @click="activateTab(element, $event.target)">{{ element.title }}</a>
                <a href="javascript:void(0)" title="닫기" class="btn-close" :data-tab="JSON.stringify(element)" :data-index="index" @click="removeTab"></a>
              </li>
            </template>
          </draggable>
        </li>
      </ul>
      <ul class="mdi-utill">
        <li><a href="javascript:void(0)" title="탭 왼쪽으로" @mousedown="mdLeft" @click="tabLeftMove" class="btn-left"></a></li>
        <li><a href="javascript:void(0)" title="탭 오른쪽으로" @mousedown="mdRight" @click="tabRightMove" class="btn-right active"></a></li>
        <li><a href="javascript:void(0)" title="탭 전체 닫기" @click="allRemoveTab" class="btn-allclose"></a></li>
      </ul>
    </div>
  </div>
</template>

<script>
import draggable from 'vuedraggable';
export default {
  components: {
    draggable
  },
  watch: {
    '$store.state.movePage': {
      handler() {
        const tgb = document.querySelectorAll(".components")
        setTimeout(() => {
          const tga = document.querySelectorAll(".components");
          let tg;
          if(tgb.length == tga.length){
            this.tabs.forEach((t, i) => {
              if (t.component == this.$store.state.movePage){
                tg = document.querySelectorAll(".components")[i];
                this.activateTab(this.tabs[i], tg);
              }
            })
          }else{
            tg = document.querySelectorAll(".components")[this.tabs.length - 1];
            this.activateTab(this.tabs[this.tabs.length - 1], tg);
          }
        }, 0);
      }
    }
  },
  data() {
    return {
      tabs: [],
      currentTabComponent: null,
    };
  },
  created() {
    this.emitter.on('addTab', this.addTab);
  },
  mounted() {
    setTimeout(async () => {
      await this.getLoadTab()

      this.tabs.forEach((t, i) => {
        if (t.active) {
          const tg = document.querySelectorAll(".components")[i];
          this.activateTab(this.tabs[i], tg);
          return
        }
      })
    }, 0);
  },
  methods: {
    async addTab(map) {
      document.querySelector('.btn-home').parentNode.classList.remove('active-tab')
      const url = map[0].url;
      const title = map[0].title;
      const component = map[0].component;
      const folderName = map[0].folderName;

      // 기존에 있는 탭 중에서 title이 같은 탭을 찾기
      const existingTab = this.tabs.find(tab => tab.title === title);

      // 현재 모든 탭의 active를 false로 설정
      this.tabs.forEach(tab => {
        tab.active = false;
      });

      if (!existingTab) {
        // 기존에 없는 탭이면 새 탭을 추가하고 해당 탭을 active로 설정
        const newTab = { title: title, active: true, value: url, component: component, folderName: folderName };
        this.tabs.push(newTab);
        this.loadComponent(newTab);
      } else {
        // 이미 있는 탭이면 해당 탭을 활성화
        existingTab.active = true;
      }
      this.setSession();
    },
    activateTab(tab, tg) {
      this.tabs.forEach(t => {
        t.active = t === tab
      });
      this.loadComponent(tab);
      this.setSession();
      // 현재 탭 title을 vuex에 저장
      this.$store.dispatch('updateCurrentTabTitle', tab.title);
      document.querySelector(".btn-home").parentElement.classList.remove("active-tab")

      const liSize = tg.offsetWidth + 30;
      const idx = parseInt(tg.getAttribute('data-index'));
      const ddd = tg.parentNode.parentNode.parentNode;
      const dddWidth = ddd.offsetWidth;
      const liCenter = liSize * idx + liSize / 2;
      let newScrollLeft = liCenter - dddWidth / 2;

      ddd.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });

    },
    allRemoveTab(e) {
      e.preventDefault();
      this.tabs = [];
      this.currentTabComponent = null;
      this.$router.push('/' + this.$route.params.cmpny_id + '/home');
      this.setSession();
    },
    removeTab(e) {
      e.preventDefault()
      const tab = JSON.parse(e.target.dataset.tab);
      const index = e.target.dataset.index;

      var map = []
      map.push({
        componentName: tab.component
        , closeYN: 'Y'
      })
      this.emitter.emit('componentCache', map); // 이벤트 발행
      this.tabs.splice(index, 1);
      if (tab.active && this.tabs.length > 0) {
        const newIndex = index == this.tabs.length? index -1 : index;
        const com = this.tabs[newIndex].component;
        document.querySelector(`[data-tabcomponent="${com}"]`).click();
      }
      else if (this.tabs.length == 0) {
        this.$router.push('/' + this.$route.params.cmpny_id + '/home');
        this.currentTabComponent = null;
      }
      this.setSession();
    },
    loadComponent(tab) {
      const url = tab.value;
      var map = []
      map.push({
        componentName: tab.component
        , closeYN: 'N'
      })
      this.emitter.emit('componentCache', map); // 이벤트 발행
      this.$router.push(url);
    },
    tabRightMove() {
      var index = -1; // 초기값을 0 설정
      this.tabs.forEach((r, idx) => {
        if (r.active) {
          index = idx;
        }
      });
      if (index < this.tabs.length - 1) {
        const newIndex = index + 1;
        const tg = document.querySelector(".active-tab a:first-child");
        this.activateTab(this.tabs[newIndex], tg);
      }
    },
    mdRight(e){
      const iv = setInterval(() => {
        this.tabRightMove()
      }, 250)
      e.target.addEventListener("mouseup", function mu() {
        clearInterval(iv)
        e.target.removeEventListener("mouseup", mu)
      })
    },
    tabLeftMove() {
      var index = 0; // 초기값을 0 설정
      this.tabs.forEach((r, idx) => {
        if (r.active) {
          index = idx;
        }
      });
      if (index < this.tabs.length) {
        if (index > 0) {
          const newIndex = index - 1;
          const tg = document.querySelector(".active-tab a:first-child");
          this.activateTab(this.tabs[newIndex], tg);
        }else{
        document.querySelector(".btn-home").click();
      }
      }
    },
    mdLeft(e){
      const iv = setInterval(() => {
        this.tabLeftMove()
      }, 250)
      e.target.addEventListener("mouseup", function mu() {
        clearInterval(iv)
        e.target.removeEventListener("mouseup", mu)
      })
    },
    async getLoadTab() {
      this.tabs = [];

      if (sessionStorage.getItem("tabItem"));
      var tabItems = sessionStorage.getItem("tabItem");
      if (tabItems) {
        try {
          const tabItemParse = JSON.parse(tabItems);
          if (this.tabs.length == 0) {
            this.tabs = [...tabItemParse]
          }
          // JSON 데이터가 유효한 경우 이제 tabItems를 사용할 수 있습니다.
        } catch (error) {
          // JSON 파싱 오류 처리
          console.error("Error parsing JSON data:", error);
        }
      } else {
        // tabItems가 null 또는 비어 있는 경우의 처리
        console.warn("tabItems is null or empty.");
      }
    },
    setSession() {
      sessionStorage.setItem("tabItem", JSON.stringify(this.tabs));
    },
    HomeClick(e) {
      e.preventDefault()
      this.$router.push('/' + this.$route.params.cmpny_id + '/home');
      this.tabs.forEach((t) => {
        t.active = false;
      })
      document.querySelector('.btn-home').parentNode.classList.add('active-tab')
      document.querySelector(".tab-scroll").scrollTo({
        left: 0,
        behavior: 'smooth'
      });
      this.setSession();
    },
  }
};
</script>

<style scoped>
  .tab-list li a:first-child{
    width: 140px !important;
  }
</style>