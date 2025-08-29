<template>
    <div class="section-wrap wp100">
        <div class="row" v-for="chart in detail_charts" :key="chart">
            <section :class="`${c.ver}`" v-for="c in chart" :key="c">
                <div class="chart-wrap">
                    <div v-if="hasGaugeData" :id="c.chart_id" :style="`height: ${c.chart_height}px; width: 100%;`"></div>
                    <div v-else class="empty-message" :style="`height: ${c.chart_height}px; display: flex; align-items: center; justify-content: center; background-color: #f5f5f5; border: 1px solid #ddd;`">
                        <p style="color: #666; font-size: 14px;">게이지 데이터를 불러오는 중입니다...</p>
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
        gauge_data: {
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
        gauge_data: {
            handler(newData, oldData) {
                try {
                    console.log('=== gauge_data 변경 감지 ===');
                    console.log('새 데이터:', newData);
                    console.log('새 데이터 길이:', newData ? newData.length : 'null/undefined');
                    console.log('이전 데이터:', oldData);
                    console.log('이전 데이터 길이:', oldData ? oldData.length : 'null/undefined');
                    
                    this.$nextTick(() => {
                        console.log('nextTick에서 renderGauges 호출');
                        this.renderGauges();
                    });
                } catch (error) {
                    console.error('gauge_data watch 오류:', error);
                }
            },
            deep: true,
            immediate: true
        }
    },
    mounted() {
        console.log('=== ChartGuageComponent mounted ===');
        console.log('detail_charts:', this.detail_charts);
        console.log('disable_auto_search:', this.disable_auto_search);
        console.log('mounted 시점 gauge_data:', this.gauge_data);
        console.log('mounted 시점 gauge_data 길이:', this.gauge_data ? this.gauge_data.length : 'null/undefined');
        
        // 마운트 시 자동으로 데이터 조회 (disable_auto_search가 false일 때만)
        if (!this.disable_auto_search) {
            this.$nextTick(() => {
                this.SEARCH();
            });
        } else {
            // disable_auto_search가 true인 경우, 기존 gauge_data가 있으면 렌더링
            if (this.gauge_data && Array.isArray(this.gauge_data) && this.gauge_data.length > 0) {
                console.log('mounted에서 기존 gauge_data로 게이지 렌더링');
                this.$nextTick(() => {
                    this.renderGauges();
                });
            } else {
                console.log('mounted에서 gauge_data 없음, 대기 중...');
            }
        }
    },
    data() {
        return {
            gaugeData: [],
            rawData: []
        }
    },
    computed: {
        searchParams() {
            return this.$store.state.searchData[this.menu_id] || {};
        },
        hasGaugeData() {
            // gauge_data prop이 있으면 우선 사용
            if (this.gauge_data && Array.isArray(this.gauge_data) && this.gauge_data.length > 0) {
                console.log('hasGaugeData: gauge_data prop 있음');
                return true;
            }
            // 내부 gaugeData 확인
            if (this.gaugeData && Array.isArray(this.gaugeData) && this.gaugeData.length > 0) {
                console.log('hasGaugeData: internal gaugeData 있음');
                return true;
            }
            console.log('hasGaugeData: 데이터 없음');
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
                console.error('게이지 데이터 로드 오류:', error);
                this.rawData = [];
                this.gaugeData = [];
            }
        },
        
        processData() {
            console.log('게이지 데이터 처리 시작 - rawData:', this.rawData);
            
            if (!this.rawData || this.rawData.length === 0) {
                console.log('rawData가 비어있습니다');
                this.gaugeData = [];
                return;
            }
            
            // 게이지 데이터 처리 - 각 행을 게이지로 변환
            this.gaugeData = this.rawData.map(row => {
                const name = row.name || row.제품명 || row.PRODUCT_NAME || 'Gauge';
                const value = Number(row.value || row.현재값 || row.CURRENT_VALUE || 0);
                const maximum = Number(row.maximum || row.최대값 || row.MAX_VALUE || 100);
                const color = row.color || row.색상 || row.COLOR || '#69C434';
                
                return {
                    name: name,
                    value: value,
                    maximum: maximum,
                    color: color
                };
            });
            
            console.log('게이지용 데이터 처리 완료:', this.gaugeData);
            
            // 데이터 처리 후 게이지 렌더링
            this.$nextTick(() => {
                this.renderGauges();
            });
        },
        
        processExternalData(externalData) {
            console.log('외부 게이지 데이터 처리 시작 - externalData:', externalData);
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
            
            const processedData = rawData.map(row => {
                const name = row.name || row.제품명 || row.PRODUCT_NAME || 'Gauge';
                const value = Number(row.value || row.현재값 || row.CURRENT_VALUE || 0);
                const maximum = Number(row.maximum || row.최대값 || row.MAX_VALUE || 100);
                const color = row.color || row.색상 || row.COLOR || '#69C434';
                
                const result = {
                    name: name,
                    value: value,
                    maximum: maximum,
                    color: color
                };
                
                console.log(`처리된 게이지 데이터:`, result);
                return result;
            });
            
            console.log('✅ 외부 게이지 데이터 처리 완료:', processedData);
            console.log('처리된 데이터 개수:', processedData.length);
            return processedData;
        },
        
        createGauge(chart, gaugeConfig) {
            console.log('createGauge 호출:', gaugeConfig);
            
            // 게이지 설정 객체 생성
            const gauge = {
                title: { text: gaugeConfig.title || gaugeConfig.name || "Gauge Chart" },
                data: { y: gaugeConfig.value || 0 },
                maximum: gaugeConfig.maximum || 100
            };
            
            // 나머지 영역 계산
            gauge.unoccupied = {
                y: gauge.maximum - gauge.data.y,
                color: "#DEDEDE",
                toolTipContent: null,
                highlightEnabled: false,
                click: function() { gauge.unoccupied.exploded = true; }
            };
            
            gauge.data.click = function() { gauge.data.exploded = true; };
            
            if (!gauge.data.color) {
                gauge.data.color = gaugeConfig.color || "#69C434";
            }
            
            // 중앙 값 표시
            gauge.valueText = {
                text: gauge.data.y.toString(),
                verticalAlign: "center"
            };
            
            // 도넛 차트 데이터 구성
            const data = {
                type: "doughnut",
                startAngle: 180,
                endAngle: 0,
                innerRadius: "60%",
                dataPoints: [
                    {
                        y: gauge.maximum,
                        color: "transparent",
                        toolTipContent: null
                    },
                    gauge.data,
                    gauge.unoccupied
                ]
            };
            
            if (!chart.options.data) {
                chart.options.data = [];
            }
            chart.options.data.push(data);
            
            if (gauge.title) {
                chart.options.title = gauge.title;
            }
            
            // 중앙 값 표시
            if (!chart.options.subtitles) {
                chart.options.subtitles = [];
            }
            chart.options.subtitles.push(gauge.valueText);
            
            console.log('게이지 설정 완료:', chart.options);
            chart.render();
        },
        
        renderGauges() {
            console.log('=== renderGauges 호출 ===');
            console.log('gauge_data prop:', this.gauge_data);
            console.log('gauge_data 길이:', this.gauge_data ? this.gauge_data.length : 'null/undefined');
            console.log('internal gaugeData:', this.gaugeData);
            console.log('internal gaugeData 길이:', this.gaugeData ? this.gaugeData.length : 'null/undefined');
            
            // gauge_data prop이 있으면 우선적으로 사용
            let dataToRender = [];
            if (this.gauge_data && Array.isArray(this.gauge_data) && this.gauge_data.length > 0) {
                console.log('👍 gauge_data prop 사용 - 외부 데이터 처리 시작');
                dataToRender = this.processExternalData(this.gauge_data);
            } else if (this.gaugeData && Array.isArray(this.gaugeData) && this.gaugeData.length > 0) {
                console.log('👍 internal gaugeData 사용');
                dataToRender = this.gaugeData;
            } else {
                console.log('❌ 사용 가능한 데이터가 없습니다');
                console.log('gauge_data 상태:', this.gauge_data);
                console.log('gaugeData 상태:', this.gaugeData);
            }
            
            if (!dataToRender || dataToRender.length === 0) {
                console.log('❌ 렌더링할 게이지 데이터가 없습니다.');
                console.log('최종 dataToRender:', dataToRender);
                return;
            }
            
            console.log('✅ 최종 렌더링 데이터:', dataToRender);
            console.log('데이터 개수:', dataToRender.length);
            
            try {
                const CanvasJS = require('@canvasjs/charts');
                console.log('CanvasJS 로드 성공');
                
                this.detail_charts.forEach((chart) => {
                    chart.forEach((c, index) => {
                        console.log('게이지 렌더링 시도:', c.chart_id);
                        const chartContainer = document.getElementById(c.chart_id);
                        if (!chartContainer) {
                            console.warn(`게이지 컨테이너를 찾을 수 없습니다: ${c.chart_id}`);
                            return;
                        }
                        console.log('게이지 컨테이너 찾음:', chartContainer);
                        
                        // 해당 인덱스의 게이지 데이터 사용
                        const gaugeConfig = dataToRender[index] || dataToRender[0];
                        if (!gaugeConfig) {
                            console.warn(`게이지 설정을 찾을 수 없습니다. 인덱스: ${index}`);
                            return;
                        }
                        
                        // 차트 제목 설정
                        gaugeConfig.title = c.chart_title || gaugeConfig.name || "Gauge Chart";
                        
                        const chart = new CanvasJS.Chart(c.chart_id, {
                            animationEnabled: true,
                            backgroundColor: "transparent"
                        });
                        
                        this.createGauge(chart, gaugeConfig);
                        console.log('게이지 렌더링 완료:', c.chart_id);
                    });
                });
            } catch (error) {
                console.error('게이지 렌더링 오류:', error);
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