<template>
    <div class="section-wrap wp100">
        <div class="row" v-for="chart in detail_charts" :key="chart">
            <section :class="`${c.ver}`" v-for="c in chart" :key="c">
                <div class="chart-wrap">
                    <div v-if="hasChartData" :id="c.chart_id" :style="`height: ${c.chart_height}px; width: 100%;`"></div>
                    <div v-else class="empty-message" :style="`height: ${c.chart_height}px; display: flex; align-items: center; justify-content: center; background-color: #f5f5f5; border: 1px solid #ddd;`">
                        <p style="color: #666; font-size: 14px;">차트 데이터를 불러오는 중입니다...</p>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>

<script>
import axios from 'axios'

export default {
    props: {
        detail_charts: {
            default: () => []
        },
        menu_id: {
            default: () => ''
        },
        chart_data: {
            default: () => []
        },
        disable_auto_search: {
            type: Boolean,
            default: false
        }
    },
    watch: {
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE
                if (TYPE == "Q" && !this.disable_auto_search) {
                    this.SEARCH();
                }
            }
        },
        chart_data: {
            handler() {
                try {
                    this.$nextTick(() => {
                        this.renderCharts();
                    });
                } catch (error) {
                    console.error('chart_data watch 오류:', error);
                }
            },
            deep: true,
            immediate: true
        }
    },
    mounted() {
        if (!this.disable_auto_search) {
            this.$nextTick(() => {
                this.SEARCH();
            });
        } else {
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                this.$nextTick(() => {
                    this.renderCharts();
                });
            }
        }
    },
    data() {
        return {
            chartData: [],
            rawData: []
        }
    },
    computed: {
        searchParams() {
            return this.$store.state.searchData[this.menu_id] || {};
        },
        hasChartData() {
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                return true;
            }
            if (this.chartData && Array.isArray(this.chartData) && this.chartData.length > 0) {
                return true;
            }
            return false;
        }
    },
    methods: {
        async SEARCH() {
            try {
                this.detail_charts.forEach((chart) => {
                    chart.forEach(async c => {
                        if (c.chart_url) {
                            let apiRes;
                            let apiResData;
                            if (c.chart_url.includes('common')) {
                                apiRes = await axios.post(c.chart_url, { 
                                    ...this.$store.state.searchData[this.menu_id], 
                                    TYPE: 'Q'
                                });
                                apiResData = apiRes.data.body;
                            } else {
                                apiRes = await axios.get(c.chart_url, {
                                    params: { 
                                        ...this.$store.state.searchData[this.menu_id], 
                                        TYPE: 'Q'
                                    }
                                });
                                apiResData = apiRes.data.body;
                            }
                            this.rawData = apiResData;
                            this.processData();
                        }
                    });
                });
            } catch (error) {
                this.rawData = [];
                this.chartData = [];
            }
        },
        processData() {
            if (!this.rawData || this.rawData.length === 0) {
                this.chartData = [];
                return;
            }
            this.chartData = this.processExternalData(this.rawData);
            this.$nextTick(() => {
                this.renderCharts();
            });
        },
        processExternalData(externalData) {
            const rawData = Array.isArray(externalData) ? externalData : (externalData.body || externalData);
            if (!rawData || rawData.length === 0) return [];
            // TCA0050 스타일: STATUS + 설비명 구조일 때
            const equipmentOrder = [
                '챔버1', '라인운휴', '조업시간', '물량대기', '휴식', 'OPCap비', 
                '고장시간', '공정대기', '준비시간', '품목활동교체', '순간정지', '비계획기타', '시간가동률'
            ];
            if (rawData[0] && rawData[0].STATUS && equipmentOrder.every(e => e in rawData[0])) {
                return rawData.map(row => ({
                    name: row.STATUS,
                    values: equipmentOrder.map(equip => Number(row[equip] || 0)),
                    keys: equipmentOrder
                }));
            }
            // 기존 ChartComponent 방식(숫자키 기반)
            const firstRow = rawData[0];
            const numberKeys = Object.keys(firstRow)
                .filter(key => !isNaN(parseInt(key)))
                .sort((a, b) => parseInt(a) - parseInt(b));
            const filteredData = rawData.filter(row => {
                const productName = row.제품명 || row.PRODUCT_NAME || row.name;
                const isNotTotal = productName && 
                                  productName !== '합계' && 
                                  productName.toLowerCase() !== 'total' &&
                                  !productName.includes('합계') &&
                                  !productName.toLowerCase().includes('total');
                return isNotTotal;
            });
            return filteredData.map(row => {
                const productName = row.제품명 || row.PRODUCT_NAME || row.name;
                const values = [];
                numberKeys.forEach(key => {
                    values.push(Number(row[key] || 0));
                });
                return {
                    name: productName,
                    values: values,
                    keys: numberKeys
                };
            });
        },
        renderCharts() {
            let dataToRender = [];
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                dataToRender = this.processExternalData(this.chart_data);
            } else if (this.chartData && Array.isArray(this.chartData) && this.chartData.length > 0) {
                dataToRender = this.chartData;
            }
            if (!dataToRender || dataToRender.length === 0) {
                return;
            }
            try {
                const CanvasJS = require('@canvasjs/charts');
                this.detail_charts.forEach((chart) => {
                    chart.forEach(c => {
                        const chartContainer = document.getElementById(c.chart_id);
                        if (!chartContainer) return;
                        const allKeys = dataToRender.length > 0 && dataToRender[0].keys ? 
                                       dataToRender[0].keys : 
                                       (dataToRender.length > 0 ? Array.from({ length: dataToRender[0].values.length }, (_, i) => (i + 1).toString()) : []);
                        const dataSeries = dataToRender.map(row => ({
                            type: c.chart_type || 'stackedColumn',
                            name: row.name,
                            showInLegend: true,
                            dataPoints: row.values.map((y, i) => ({ 
                                label: allKeys[i] || (i + 1).toString(), 
                                y: Number(y) 
                            }))
                        }));
                        const maxLength = Math.max(...dataToRender.map(row => row.values.length));
                        const totalValues = Array(maxLength).fill(0);
                        dataToRender.forEach(row => {
                            row.values.forEach((val, idx) => {
                                totalValues[idx] += Number(val);
                            });
                        });
                        const chartConfig = {
                            animationEnabled: true,
                            title: { text: c.chart_title || '' },
                            toolTip: { shared: true },
                            legend: { verticalAlign: 'bottom' },
                            data: [
                                ...dataSeries,
                                {
                                    type: 'line',
                                    name: '합계',
                                    showInLegend: true,
                                    color: '#d32f2f',
                                    lineThickness: 3,
                                    markerSize: 8,
                                    dataPoints: totalValues.map((y, i) => ({ 
                                        label: allKeys[i] || (i + 1).toString(), 
                                        y 
                                    }))
                                }
                            ]
                        };
                        if (c.chart_max && c.chart_max > 0) {
                            chartConfig.axisY = { maximum: c.chart_max };
                        }
                        if (c.chart_config) {
                            Object.assign(chartConfig, c.chart_config);
                        }
                        const chart = new CanvasJS.Chart(c.chart_id, chartConfig);
                        chart.render();
                    });
                });
            } catch (error) {
                console.error('차트 렌더링 오류:', error);
            }
        }
    }
}
</script> 