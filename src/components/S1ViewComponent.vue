<template>
  <div class="contents-wrap"> <!-- 업무영역 -->
    <div class="page-common">
      <div class="left">
        <h1 class="pagetitle-box">
          <BookMark></BookMark>
          {{ viewNm }}
        </h1>
        <ul class="navi-box">
          <li v-for="(p, index) in this.pathArray" :key="index"><a>{{ p }}</a></li>
        </ul>
      </div>
      <div class="right">
        <div class="pagebutton-box">
          <ul>
            <slot name="etcButtonComponent"></slot><!-- SMA0010그외 버튼을 위한 공간 -->
            <slot name="buttonComponent"></slot>
          </ul>
        </div>
      </div>
    </div>
    <div class="page-contents">
      <div class="search-wrap">
        <section class="search-box">
          <slot name="searchComponent"></slot>
        </section>
      </div>
      <div class="section-wrap row">
        <section>
          <slot name="gridComponent"></slot>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import BookMark from '@/components/BookMarkComponent.vue';
export default {
  created() {
    if (this.$router.currentRoute.value.meta != undefined) {
      const pathValue = this.$router.currentRoute.value.meta.pathfullname;
      this.pathArray = pathValue.split('>');
    }
  },
  data() {
    return {
      pathArray: []
    }
  },
  components: {
    BookMark
  },
  props: {
    viewNm: {
      default: () => ''
    }
  },
}
</script>