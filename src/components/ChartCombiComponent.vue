<template>
  <ChartBase ref="base" :chartId="chartId" :chartHeight="chartHeight" :chartStyle="chartStyle">
    <!-- 차트는 slot 내부에 렌더링됨 (chartId로 접근) -->
  </ChartBase>
</template>

<script>
import ChartBase from './ChartBase.vue';

export default {
  name: 'ChartCombiComponent',
  components: { ChartBase },
  props: {
    chartData: {
      type: Array,
      default: () => []
    },
    chartId: {
      type: String,
      default: 'chartCombiContainer'
    },
    chartHeight: {
      type: Number,
      default: 400
    },
    chartTitle: {
      type: String,
      default: 'Combi Chart'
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
    },
    legendLabels: {
      type: Array,
      default: () => ['수리시간', '고장건수', 'MTTR']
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
      const canvasJS = this.$refs.base ? this.$refs.base.getCanvasJS() : (window.CanvasJS || null);
      if (!canvasJS) return;
      try {
        // 데이터 분리: column(막대), line(왼쪽 Y), line2(오른쪽 Y)
        const columnData = this.chartData.map(item => ({
          label: item.label,
          y: item.columnValue
        }));
        const lineData = this.chartData.map(item => ({
          label: item.label,
          y: item.lineValue
        }));
        const line2Data = this.chartData.map(item => ({
          label: item.label,
          y: item.line2Value
        }));
        const chartConfig = {
          animationEnabled: this.showAnimation,
          title: {
            text: this.chartTitle,
            fontSize: 20,
            fontFamily: 'NanumSquareRoundR'
          },
          axisX: {
            title: '월',
            interval: 1,
            titleFontSize: 14,
            titleFontFamily: 'NanumSquareRoundR'
          },
          axisY: {
            title: '수리시간/고장건수',
            titleFontSize: 14,
            titleFontFamily: 'NanumSquareRoundR'
          },
          axisY2: {
            title: 'MTTR',
            titleFontSize: 14,
            titleFontFamily: 'NanumSquareRoundR'
          },
          toolTip: {
            shared: true,
            content: function(e) {
              let content = '<div style="padding: 10px;">';
              content += '<strong>' + e.entries[0].dataPoint.label + '</strong><br/>';
              e.entries.forEach(entry => {
                content += '<span style="color: ' + entry.dataSeries.color + ';">●</span> ';
                content += entry.dataSeries.name + ': ' + entry.dataPoint.y + '<br/>';
              });
              content += '</div>';
              return content;
            }
          },
          data: [
            {
              type: 'column',
              name: this.legendLabels[0] || '수리시간',
              showInLegend: this.showLegend,
              dataPoints: columnData
            },
            {
              type: 'line',
              name: this.legendLabels[1] || '고장건수',
              showInLegend: this.showLegend,
              dataPoints: lineData
            },
            {
              type: 'line',
              name: this.legendLabels[2] || 'MTTR',
              axisYType: 'secondary',
              showInLegend: this.showLegend,
              dataPoints: line2Data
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
      csvContent += '월,수리시간,고장건수,MTTR\n';
      this.chartData.forEach(item => {
        csvContent += `${item.label},${item.columnValue},${item.lineValue},${item.line2Value}\n`;
      });
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', 'CombiChart_Data.csv');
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