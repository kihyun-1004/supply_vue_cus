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
            handler(newData, oldData) {
                try {
                    console.log('=== chart_data 변경 감지 ===');
                    console.log('새 데이터:', newData);
                    console.log('새 데이터 길이:', newData ? newData.length : 'null/undefined');
                    console.log('이전 데이터:', oldData);
                    console.log('이전 데이터 길이:', oldData ? oldData.length : 'null/undefined');
                    
                    this.$nextTick(() => {
                        console.log('nextTick에서 renderCharts 호출');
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
        console.log('=== ChartComponent mounted ===');
        console.log('detail_charts:', this.detail_charts);
        console.log('disable_auto_search:', this.disable_auto_search);
        console.log('mounted 시점 chart_data:', this.chart_data);
        console.log('mounted 시점 chart_data 길이:', this.chart_data ? this.chart_data.length : 'null/undefined');
        
        // 마운트 시 자동으로 데이터 조회 (disable_auto_search가 false일 때만)
        if (!this.disable_auto_search) {
            this.$nextTick(() => {
                this.SEARCH();
            });
        } else {
            // disable_auto_search가 true인 경우, 기존 chart_data가 있으면 렌더링
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                console.log('mounted에서 기존 chart_data로 차트 렌더링');
                this.$nextTick(() => {
                    this.renderCharts();
                });
            } else {
                console.log('mounted에서 chart_data 없음, 대기 중...');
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
                console.log('hasChartData: chart_data prop 있음');
                return true;
            }
            // 내부 chartData 확인
            if (this.chartData && Array.isArray(this.chartData) && this.chartData.length > 0) {
                console.log('hasChartData: internal chartData 있음');
                return true;
            }
            console.log('hasChartData: 데이터 없음');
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
                console.error('차트 데이터 로드 오류:', error);
                this.rawData = [];
                this.chartData = [];
            }
        },
        
        processData() {
            console.log('차트 데이터 처리 시작 - rawData:', this.rawData);
            
            if (!this.rawData || this.rawData.length === 0) {
                console.log('rawData가 비어있습니다');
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
                
                console.log('추출된 숫자 키들:', numberKeys);
                
                numberKeys.forEach(key => {
                    values.push(Number(row[key] || 0));
                });
                
                return {
                    name: productName,
                    values: values,
                    keys: numberKeys // 나중에 라벨에 사용하기 위해 키들도 저장
                };
            });
            
            console.log('차트용 데이터 처리 완료:', this.chartData);
            
            // 데이터 처리 후 차트 렌더링
            this.$nextTick(() => {
                this.renderCharts();
            });
        },
        
        processExternalData(externalData) {
            console.log('외부 데이터 처리 시작 - externalData:', externalData);
            console.log('외부 데이터 타입:', typeof externalData);
            console.log('외부 데이터가 배열인가?', Array.isArray(externalData));
            
            if (!externalData) {
                console.log('외부 데이터가 null/undefined입니다');
                return [];
            }
            
            // 이미 body 데이터로 전달받았으므로 직접 사용
            const rawData = Array.isArray(externalData) ? externalData : (externalData.body || externalData);
            
            if (!rawData || rawData.length === 0) {
                console.log('처리할 raw 데이터가 비어있습니다:', rawData);
                return [];
            }
            
            console.log('rawData 샘플 (첫 번째 행):', rawData[0]);
            
            // 첫 번째 행에서 숫자 키들을 추출
            const firstRow = rawData[0];
            const numberKeys = Object.keys(firstRow)
                .filter(key => !isNaN(parseInt(key)))
                .sort((a, b) => parseInt(a) - parseInt(b));
            
            console.log('추출된 숫자 키들:', numberKeys);
            
            const filteredData = rawData.filter(row => {
                const productName = row.제품명 || row.PRODUCT_NAME || row.name;
                const isNotTotal = productName && 
                                  productName !== '합계' && 
                                  productName.toLowerCase() !== 'total' &&
                                  !productName.includes('합계') &&
                                  !productName.toLowerCase().includes('total');
                
                console.log(`행 필터링: ${productName} -> ${isNotTotal}`);
                return isNotTotal;
            });
            
            console.log('필터링된 데이터 개수:', filteredData.length);
            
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
                
                console.log(`처리된 행:`, result);
                return result;
            });
            
            console.log('✅ 외부 데이터 처리 완료:', processedData);
            console.log('처리된 데이터 개수:', processedData.length);
            return processedData;
        },
        
        renderCharts() {
            console.log('=== renderCharts 호출 ===');
            console.log('chart_data prop:', this.chart_data);
            console.log('chart_data 길이:', this.chart_data ? this.chart_data.length : 'null/undefined');
            console.log('internal chartData:', this.chartData);
            console.log('internal chartData 길이:', this.chartData ? this.chartData.length : 'null/undefined');
            
            // chart_data prop이 있으면 우선적으로 사용
            let dataToRender = [];
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                console.log('👍 chart_data prop 사용 - 외부 데이터 처리 시작');
                dataToRender = this.processExternalData(this.chart_data);
            } else if (this.chartData && Array.isArray(this.chartData) && this.chartData.length > 0) {
                console.log('👍 internal chartData 사용');
                dataToRender = this.chartData;
            } else {
                console.log('❌ 사용 가능한 데이터가 없습니다');
                console.log('chart_data 상태:', this.chart_data);
                console.log('chartData 상태:', this.chartData);
            }
            
            if (!dataToRender || dataToRender.length === 0) {
                console.log('❌ 렌더링할 차트 데이터가 없습니다.');
                console.log('최종 dataToRender:', dataToRender);
                return;
            }
            
            console.log('✅ 최종 렌더링 데이터:', dataToRender);
            console.log('데이터 개수:', dataToRender.length);
            
            try {
                const CanvasJS = require('@canvasjs/charts');
                console.log('CanvasJS 로드 성공');
                
                this.detail_charts.forEach((chart) => {
                    chart.forEach(c => {
                        console.log('차트 렌더링 시도:', c.chart_id);
                        const chartContainer = document.getElementById(c.chart_id);
                        if (!chartContainer) {
                            console.warn(`차트 컨테이너를 찾을 수 없습니다: ${c.chart_id}`);
                            return;
                        }
                        console.log('차트 컨테이너 찾음:', chartContainer);
                        
                        // 모든 데이터에서 사용할 키들을 추출 (첫 번째 항목의 keys 사용)
                        const allKeys = dataToRender.length > 0 && dataToRender[0].keys ? 
                                       dataToRender[0].keys : 
                                       (dataToRender.length > 0 ? Array.from({ length: dataToRender[0].values.length }, (_, i) => (i + 1).toString()) : []);
                        
                        console.log('사용할 키들:', allKeys);
                        
                        const dataSeries = dataToRender.map(row => ({
                            type: c.chart_type || 'stackedColumn',
                            name: row.name,
                            showInLegend: true,
                            dataPoints: row.values.map((y, i) => ({ 
                                x: parseInt(allKeys[i]) || (i + 1), // X 좌표를 숫자로 설정
                                y: y,
                                label: (parseInt(allKeys[i]) || (i + 1)) + '일' // 툴팁용 라벨
                            }))
                        }));
                        
                        // 차트 데이터 배열 시작
                        const chartData = [...dataSeries];
                        
                        // showTotal이 false가 아닌 경우에만 합계 라인 추가 (기본값: true)
                        if (c.showTotal !== false) {
                            // 합계 계산 (동적 길이 처리)
                            const maxLength = Math.max(...dataToRender.map(row => row.values.length));
                            const totalValues = Array(maxLength).fill(0);
                            dataToRender.forEach(row => {
                                row.values.forEach((val, idx) => {
                                    totalValues[idx] += Number(val);
                                });
                            });
                            
                            // 합계 라인 추가
                            chartData.push({
                                type: 'line',
                                name: '합계',
                                showInLegend: true,
                                color: '#d32f2f',
                                lineThickness: 3,
                                markerSize: 8,
                                dataPoints: totalValues.map((y, i) => ({ 
                                    x: parseInt(allKeys[i]) || (i + 1), // X 좌표를 숫자로 설정
                                    y: y,
                                    label: (parseInt(allKeys[i]) || (i + 1)) + '일' // 툴팁용 라벨
                                }))
                            });
                        }
                        
                        const chartConfig = {
                            animationEnabled: true,
                            title: { text: c.chart_title || '' },
                            toolTip: { shared: true },
                            legend: { verticalAlign: 'bottom' },
                            data: chartData
                        };
                        
                        // chart_max가 설정된 경우에만 axisY maximum 적용
                        if (c.chart_max && c.chart_max > 0) {
                            chartConfig.axisY = { maximum: c.chart_max };
                        }
                        // chart_max가 없으면 CanvasJS가 자동으로 데이터 범위에 맞춰 스케일링
                        
                        if (c.chart_config) {
                            Object.assign(chartConfig, c.chart_config);
                        }
                        
                        console.log('차트 설정:', chartConfig);
                        const chart = new CanvasJS.Chart(c.chart_id, chartConfig);
                        chart.render();
                        console.log('차트 렌더링 완료:', c.chart_id);
                    });
                });
            } catch (error) {
                console.error('차트 렌더링 오류:', error);
            }
        }
    }
}
</script>

<style scoped>
.section-wrap {
  margin-top: 20px;
}
.chart-wrap {
  position: relative;
}
.empty-message {
  border-radius: 4px;
  z-index: 2;
}
</style>
