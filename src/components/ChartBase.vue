<template>
  <div class="section-wrap wp100">
    <div class="row">
      <section class="wp100">
        <div class="chart-wrap">
          <div :id="chartId" :style="computedStyle">
            <slot></slot>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import CanvasJS from '@canvasjs/charts';

export default {
  name: 'ChartBase',
  props: {
    chartId: {
      type: String,
      default: 'chartBaseContainer'
    },
    chartHeight: {
      type: Number,
      default: 400
    },
    chartStyle: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    computedStyle() {
      return Object.assign({
        height: this.chartHeight + 'px',
        width: '100%',
        position: 'relative',
        background: '#fff'
      }, this.chartStyle);
    }
  },
  methods: {
    getCanvasJS() {
      return CanvasJS;
    }
  }
};
</script>

<style scoped>
.section-wrap {
  margin-top: 20px;
}
.chart-wrap {
  position: relative;
}
</style> 