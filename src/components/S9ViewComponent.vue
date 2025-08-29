<template>
  <div class="contents-wrap">
    <div class="page-common">
      <!-- 상단 영역 -->
      <div class="left">
      </div>
    </div>
    <div class="page-home">
      <div class="section-wrap">
        <section>
          <slot name="gridComponent"></slot>
        </section>
      </div>
    </div>
    <!-- <div class="page-contents">
      <slot name="gridComponent"></slot>
    </div> -->
  </div>
</template>

<script>
export default {
  created() {
        const meta = this.$router.currentRoute.value.meta;
        
        if (meta && typeof meta.pathfullname === 'string') {
            this.pathArray = meta.pathfullname.split('>');
        } else {
            // HomeView.vue 같이 pathfullname이 없는 경우를 위한 기본값
            this.pathArray = ['HOME'];
        }
  },
  setup() {
      let showAt = true;
    
      return {
          showAt,
      }
  },
  data() {
    return {
      pathArray: [],
    }
  },
  components: {
  },
  props: {
    viewNm: {
      default: () => ''
    }
  },
}
</script>