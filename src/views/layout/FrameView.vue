<template>
  <router-view v-slot="{ Component }">
    <!-- <keep-alive >
      <component :is="Component" />
    </keep-alive> -->
    <component :is="Component" />
  </router-view>
</template>

<script>
export default {
  name: 'FrameView',
  data() {
    return {
     // keepKey:0,
      componentCaches: []
    }
  },
  async created() {
    await this.emitter.on('componentCache', this.componentCache);
  },
  computed: {
    /** 로그인 확인 */
    isAuthenticated() {
      return this.$store.getters.isAuthenticated;
    }
  },
  methods: {
    async componentCache(data) {
      console.log(data);
      var tabItems = sessionStorage.getItem("tabItems");
      if(tabItems){
        tabItems = JSON.parse(tabItems);
        tabItems.forEach(r => {
          r.component;
        });
      }
      if(data[0].closeYN === "Y"){
        const indexToRemove = this.componentCaches.indexOf(data[0].componentName);
        // 요소를 삭제
        if (indexToRemove !== -1) {
          this.componentCaches.splice(indexToRemove, 1);
        }
      } else {
        if (!this.componentCaches.includes(data[0].componentName)) {
              this.componentCaches.push(data[0].componentName);
        }
      }
    },
   
  }
}
</script>
