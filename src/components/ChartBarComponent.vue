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
        },
        use_average: {
            type: Boolean,
            default: false
        },
        average_label: {
            type: String,
            default: '평균'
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
                    // 에러 발생 시 조용히 처리
                }
            },
            deep: true,
            immediate: true
        }
    },
    mounted() {
        // 마운트 시 자동으로 데이터 조회 (disable_auto_search가 false일 때만)
        if (!this.disable_auto_search) {
            this.$nextTick(() => {
                this.SEARCH();
            });
        } else {
            // disable_auto_search가 true인 경우, 기존 chart_data가 있으면 렌더링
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
            // chart_data prop이 있으면 우선 사용
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                return true;
            }
            // 내부 chartData 확인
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
            
            const filteredData = this.rawData.filter(row => {
                const productName = row.제품명 || row.PRODUCT_NAME || row.name;
                const isNotTotal = productName && 
                                  productName !== '합계' && 
                                  productName.toLowerCase() !== 'total' &&
                                  !productName.includes('합계') &&
                                  !productName.toLowerCase().includes('total');
                return isNotTotal;
            });
            
            this.chartData = filteredData.map(row => {
                const productName = row.제품명 || row.PRODUCT_NAME || row.name;
                const values = [];
                
                // 숫자 키들을 동적으로 추출하고 정렬
                const numberKeys = Object.keys(row)
                    .filter(key => !isNaN(parseInt(key)))
                    .sort((a, b) => parseInt(a) - parseInt(b));
                
                numberKeys.forEach(key => {
                    values.push(Number(row[key] || 0));
                });
                
                return {
                    name: productName,
                    values: values,
                    keys: numberKeys // 나중에 라벨에 사용하기 위해 키들도 저장
                };
            });
            
            // 데이터 처리 후 차트 렌더링
            this.$nextTick(() => {
                this.renderCharts();
            });
        },
        
        processExternalData(externalData) {
            if (!externalData) {
                return [];
            }
            
            // 이미 처리된 데이터 구조인지 확인 (시리즈 형태)
            if (Array.isArray(externalData) && externalData.length > 0 && 
                externalData[0].name && externalData[0].values && externalData[0].keys) {
                return externalData;
            }
            
            // 기존 형태의 데이터 처리
            const rawData = Array.isArray(externalData) ? externalData : (externalData.body || externalData);
            
            if (!rawData || rawData.length === 0) {
                return [];
            }
            
            // 첫 번째 행에서 숫자 키들을 추출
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
            
            const processedData = filteredData.map(row => {
                const productName = row.제품명 || row.PRODUCT_NAME || row.name;
                const values = [];
                
                numberKeys.forEach(key => {
                    const dayValue = Number(row[key] || 0);
                    values.push(dayValue);
                });
                
                const result = {
                    name: productName,
                    values: values,
                    keys: numberKeys // 라벨에 사용하기 위해 키들도 저장
                };
                
                return result;
            });
            
            return processedData;
        },
        
        renderCharts() {
            // chart_data prop이 있으면 우선적으로 사용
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
                        if (!chartContainer) {
                            return;
                        }
                        
                        // 모든 데이터에서 사용할 키들을 추출 (첫 번째 항목의 keys 사용)
                        const allKeys = dataToRender.length > 0 && dataToRender[0].keys ? 
                                       dataToRender[0].keys : 
                                       (dataToRender.length > 0 ? Array.from({ length: dataToRender[0].values.length }, (_, i) => (i + 1).toString()) : []);
                        
                        // 군집 막대 차트용 데이터 시리즈 생성
                        const dataSeries = dataToRender.map(row => ({
                            type: 'column',  // 군집 막대 차트용 고정
                            name: row.name,
                            showInLegend: true,
                            dataPoints: row.values.map((y, i) => ({ 
                                label: allKeys[i] || (i + 1).toString(), 
                                y: Number(y) 
                            }))
                        }));
                        
                        // 평균값 또는 합계값 계산
                        const maxLength = Math.max(...dataToRender.map(row => row.values.length));
                        const calculatedValues = Array(maxLength).fill(0);
                        for (let i = 0; i < maxLength; i++) {
                            const valuesAtPosition = dataToRender.map(row => Number(row.values[i] || 0));
                            if (this.use_average) {
                                // 평균 계산
                                const sum = valuesAtPosition.reduce((acc, val) => acc + val, 0);
                                calculatedValues[i] = valuesAtPosition.length > 0 ? sum / valuesAtPosition.length : 0;
                            } else {
                                // 합계 계산 (기본값)
                                calculatedValues[i] = valuesAtPosition.reduce((acc, val) => acc + val, 0);
                            }
                        }
                        
                        const chartConfig = {
                            animationEnabled: true,
                            title: { text: c.chart_title || '' },
                            toolTip: { shared: true },
                            legend: { verticalAlign: 'bottom' },
                            axisY: {
                                minimum: 0  // Y축 최솟값을 0으로 고정
                            },
                            data: [
                                ...dataSeries,
                                {
                                    type: 'line',
                                    name: this.use_average ? this.average_label : '합계',
                                    showInLegend: true,
                                    color: '#d32f2f',
                                    lineThickness: 3,
                                    markerSize: 8,
                                    dataPoints: calculatedValues.map((y, i) => ({ 
                                        label: allKeys[i] || (i + 1).toString(), 
                                        y: this.use_average ? Number(y.toFixed(1)) : Number(y)
                                    }))
                                }
                            ]
                        };
                        
                        // chart_max가 설정된 경우 axisY maximum 추가 적용
                        if (c.chart_max && c.chart_max > 0) {
                            chartConfig.axisY.maximum = c.chart_max;
                        }
                        
                        if (c.chart_config) {
                            Object.assign(chartConfig, c.chart_config);
                        }
                        
                        const chart = new CanvasJS.Chart(c.chart_id, chartConfig);
                        chart.render();
                    });
                });
            } catch (error) {
                // 에러 발생 시 조용히 처리
            }
        }
    }
}
</script>
