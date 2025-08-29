<template>
  <ChartBase ref="base" :chartId="chartId" :chartHeight="chartHeight" :chartStyle="chartStyle">
    <!-- 차트는 slot 내부에 렌더링됨 (chartId로 접근) -->
  </ChartBase>
</template>

<script>
import ChartBase from './ChartBase.vue';

export default {
  components: { ChartBase },
  props: {
    chartData: {
      type: Array,
      default: () => []
    },
    chartId: {
      type: String,
      default: 'chartContainer'
    },
    chartHeight: {
      type: Number,
      default: 400
    },
    chartTitle: {
      type: String,
      default: '공정별 가동률 분석'
    },
    showLegend: {
      type: Boolean,
      default: true
    },
    showAnimation: {
      type: Boolean,
      default: true
    },
    chartStyle: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      chart: null
    }
  },
  computed: {
    hasChartData() {
      return this.chartData && Array.isArray(this.chartData) && this.chartData.length > 0;
    }
  },
  watch: {
    chartData: {
      handler() {
        this.$nextTick(() => {
          this.renderChart();
        });
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.renderChart();
    });
  },
  methods: {
    renderChart() {
      if (!this.hasChartData) return;
      // ChartBase에서 CanvasJS를 가져옴
      const canvasJS = this.$refs.base ? this.$refs.base.getCanvasJS() : (window.CanvasJS || null);
      if (!canvasJS) return;
      try {
        const normalData = this.chartData.map(item => ({
          label: item.process,
          y: item.normal,
          color: '#4CAF50',
          legendText: '정상가동',
          indexLabel: item.normal + '%'
        }));
        const plannedData = this.chartData.map(item => ({
          label: item.process,
          y: item.planned,
          color: '#FF9800',
          legendText: '계획정지',
          indexLabel: item.planned + '%'
        }));
        const unplannedData = this.chartData.map(item => ({
          label: item.process,
          y: item.unplanned,
          color: '#F44336',
          legendText: '비계획정지',
          indexLabel: item.unplanned + '%'
        }));
        const chartConfig = {
          animationEnabled: this.showAnimation,
          title: {
            text: this.chartTitle,
            fontSize: 20,
            fontFamily: 'NanumSquareRoundR'
          },
          axisX: {
            title: '공정',
            titleFontSize: 14,
            titleFontFamily: 'NanumSquareRoundR'
          },
          axisY: {
            title: '가동률 (%)',
            titleFontSize: 14,
            titleFontFamily: 'NanumSquareRoundR',
            maximum: 100,
            minimum: 0,
            interval: 20
          },
          toolTip: {
            shared: true,
            content: function(e) {
              let content = '<div style="padding: 10px;">';
              content += '<strong>' + e.entries[0].dataPoint.label + '</strong><br/>';
              e.entries.forEach(entry => {
                content += '<span style="color: ' + entry.dataSeries.color + ';">●</span> ';
                content += entry.dataSeries.name + ': ' + entry.dataPoint.y + '%<br/>';
              });
              content += '</div>';
              return content;
            }
          },
          data: [
            {
              type: 'stackedColumn',
              name: '정상가동',
              showInLegend: this.showLegend,
              dataPoints: normalData
            },
            {
              type: 'stackedColumn',
              name: '계획정지',
              showInLegend: this.showLegend,
              dataPoints: plannedData
            },
            {
              type: 'stackedColumn',
              name: '비계획정지',
              showInLegend: this.showLegend,
              dataPoints: unplannedData
            }
          ]
        };
        if (this.showLegend) {
          chartConfig.legend = {
            cursor: 'pointer',
            itemclick: function(e) {
              if (typeof(e.dataSeries.visible) === 'undefined' || e.dataSeries.visible) {
                e.dataSeries.visible = false;
              } else {
                e.dataSeries.visible = true;
              }
              e.chart.render();
            }
          };
        }
        this.chart = new canvasJS.Chart(this.chartId, chartConfig);
        this.chart.render();
        this.$emit('chart-ready', this.chart);
      } catch (error) {
        console.error('차트 렌더링 오류:', error);
      }
    },
    printChart() {
      if (this.chart) {
        this.chart.print();
      }
    },
    exportChartData() {
      let csvContent = 'data:text/csv;charset=utf-8,';
      csvContent += '공정,정상가동(%),계획정지(%),비계획정지(%),총합(%)\n';
      this.chartData.forEach(item => {
        const total = item.normal + item.planned + item.unplanned;
        csvContent += `${item.process},${item.normal},${item.planned},${item.unplanned},${total}\n`;
      });
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', '공정별_가동률_분석.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
}
</script>

<style scoped>
.section-wrap {
  margin-top: 20px;
}
</style> 