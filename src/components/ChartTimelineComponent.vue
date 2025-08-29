<template>
    <div class="section-wrap">
        <div v-for="chart in detail_charts" :key="chart">
            <section :class="`${c.ver}`" v-for="c in chart" :key="c">
                <div>
                    <div v-if="hasChartData">
                        <div class="chart-title" v-if="c.chart_title">{{ c.chart_title }}</div>
                        <div class="timeline-chart" :style="`width: 100%;`">
                            <!-- 타임라인 행들 -->
                            <div>
                                <div 
                                    v-for="(row, rowIndex) in processedData" 
                                    :key="rowIndex"
                                    class="timeline-row"
                                >
                                    <!-- 날짜 라벨 -->
                                    <div class="date-label">{{ row.date }}</div>
                                    
                                    <!-- 시간 블록들 -->
                                    <div class="time-blocks">
                                        <div
                                            v-for="(block, blockIndex) in row.blocks"
                                            :key="blockIndex"
                                            class="time-block"
                                            :style="{
                                                left: (block.start / 1440 * 100) + '%',
                                                width: ((block.end - block.start) / 1440 * 100) + '%',
                                                backgroundColor: block.color,
                                                border: '1px solid rgba(255,255,255,0.2)'
                                            }"
                                            @mouseover="showTooltip($event, block, row.date)"
                                            @mouseleave="hideTooltip"
                                        >
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- 시간 헤더(축)를 하단으로 이동 -->
                            <div class="time-header">
                                <div class="date-label-column"></div>
                                <div class="time-axis">
                                    <div 
                                        v-for="hour in 13" 
                                        :key="hour"
                                        class="time-label"
                                        :style="{ left: ((hour - 1) * 100 / 12) + '%' }"
                                    >
                                        {{ String(((hour - 1) * 2 + 7) % 24).padStart(2, '0') }}:00
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else class="empty-message" :style="`height: ${c.chart_height}px; display: flex; align-items: center; justify-content: center; background-color: #f5f5f5; border: 1px solid #ddd;`">
                        <p style="color: #666; font-size: 14px;">차트 데이터를 불러오는 중입니다...</p>
                    </div>
                </div>
            </section>
        </div>
        
        <!-- 툴팁 -->
        <div 
            v-if="tooltip.show" 
            class="chart-tooltip" 
            :style="{
                position: 'absolute',
                left: tooltip.x + 'px',
                top: tooltip.y + 'px',
                backgroundColor: 'rgba(0,0,0,0.8)',
                color: 'white',
                padding: '8px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                zIndex: 1000
            }"
        >
            <div><strong>{{ tooltip.date }}</strong></div>
            <div>{{ tooltip.label }}: {{ tooltip.duration }}분</div>
            <div>{{ tooltip.timeRange }}</div>
        </div>
    </div>
</template>

<script>
import axios from 'axios'

export default {
    name: 'ChartTimelineComponent',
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
            handler(newData) {
                try {
                    console.log('=== ChartTimeline chart_data 변경 감지 ===');
                    console.log('새 데이터:', newData);
                    
                    this.$nextTick(() => {
                        this.processTimelineData();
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
        console.log('=== ChartTimelineComponent mounted ===');
        
        if (!this.disable_auto_search) {
            this.$nextTick(() => {
                this.SEARCH();
            });
        } else {
            if (this.chart_data && Array.isArray(this.chart_data) && this.chart_data.length > 0) {
                this.$nextTick(() => {
                    this.processTimelineData();
                });
            }
        }
    },
    data() {
        return {
            processedData: [],
            tooltip: {
                show: false,
                x: 0,
                y: 0,
                date: '',
                label: '',
                duration: 0,
                timeRange: ''
            }
        }
    },
    computed: {
        hasChartData() {
            return this.processedData && this.processedData.length > 0;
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
                            
                            this.processTimelineData(apiResData);
                        }
                    });
                });
            } catch (error) {
                console.error('타임라인 차트 데이터 로드 오류:', error);
                this.processedData = [];
            }
        },
        
        processTimelineData(data = null) {
            console.log('=== processTimelineData 호출 ===');
            
            // 외부 데이터 우선 사용
            const sourceData = data || this.chart_data;
            
            if (!sourceData || sourceData.length === 0) {
                console.log('타임라인 데이터 없음');
                this.processedData = [];
                return;
            }
            
            console.log('타임라인 데이터 처리 시작:', sourceData);
            
            // 날짜별로 정렬
            const sortedData = sourceData.sort((a, b) => new Date(a.OPERATION_DATE) - new Date(b.OPERATION_DATE));
            
            this.processedData = sortedData.map(dateData => {
                const dateLabel = dateData.OPERATION_DATE_LABEL || dateData.date;
                
                // 시간 데이터 (분 단위)
                const operationTime = parseInt(dateData.OPERATION_TIME_MIN || 0);
                const plannedStopTime = parseInt(dateData.PLANNED_STOP_TIME_MIN || 0);
                const unplannedStopTime = parseInt(dateData.STOP_TIME_MIN || 0) + parseInt(dateData.ETC_TIME_MIN || 0);
                
                // 시간 블록 생성
                const blocks = [];
                let currentTime = 0;
                
                // 가동 시간을 3개 블록으로 분할
                const operation1 = Math.floor(operationTime * 0.4); // 40% - 오전
                const operation2 = Math.floor(operationTime * 0.35); // 35% - 오후  
                const operation3 = operationTime - operation1 - operation2; // 나머지 - 야간
                
                // 정지 시간 분배
                const plannedStop1 = Math.min(plannedStopTime, 60); // 최대 1시간 - 오전 휴식
                const plannedStop2 = Math.min(plannedStopTime - plannedStop1, 60); // 최대 1시간 - 점심
                const plannedStop3 = plannedStopTime - plannedStop1 - plannedStop2; // 나머지 - 오후 휴식
                
                const unplannedStop = Math.min(unplannedStopTime, 120); // 최대 2시간
                
                // 블록 순서대로 배치
                const timeSchedule = [
                    { duration: operation1, color: '#77dd77', label: '가동' },
                    { duration: plannedStop1, color: '#ffe066', label: '휴식' },
                    { duration: operation2, color: '#77dd77', label: '가동' },
                    { duration: plannedStop2, color: '#ffe066', label: '점심' },
                    { duration: operation3, color: '#77dd77', label: '가동' },
                    { duration: unplannedStop, color: '#ff6b6b', label: '정지' },
                    { duration: plannedStop3, color: '#ffe066', label: '휴식' }
                ];
                
                timeSchedule.forEach(schedule => {
                    if (schedule.duration > 0) {
                        blocks.push({
                            start: currentTime,
                            end: currentTime + schedule.duration,
                            color: schedule.color,
                            label: schedule.label,
                            duration: schedule.duration
                        });
                        currentTime += schedule.duration;
                    }
                });
                
                // 남은 시간을 휴식으로 채우기
                if (currentTime < 1440) {
                    blocks.push({
                        start: currentTime,
                        end: 1440,
                        color: '#ddd',
                        label: '휴식',
                        duration: 1440 - currentTime
                    });
                }
                
                return {
                    date: dateLabel,
                    blocks: blocks
                };
            });
            
            console.log('타임라인 데이터 처리 완료:', this.processedData);
        },
        
        showTooltip(event, block, date) {
            const startHour = Math.floor(block.start / 60);
            const startMin = block.start % 60;
            const endHour = Math.floor(block.end / 60);
            const endMin = block.end % 60;
            
            this.tooltip = {
                show: true,
                x: event.clientX + 10,
                y: event.clientY - 10,
                date: date,
                label: block.label,
                duration: block.duration,
                timeRange: `${String(startHour).padStart(2, '0')}:${String(startMin).padStart(2, '0')} ~ ${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')}`
            };
        },
        
        hideTooltip() {
            this.tooltip.show = false;
        }
    }
}
</script>

<style scoped>
.timeline-chart-container {
    padding: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.chart-title {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 20px;
    text-align: center;
    color: #333;
}

.timeline-chart {
    position: relative;
    border: 1px solid #ddd;
    border-radius: 4px;
    background: #fafafa;
    padding-right: 180px;
}

.time-header {
    position: relative;
    height: 40px;
    background: #fff;
    display: flex;
}

.date-label-column {
    width: 80px;
    border-right: 1px solid #fff;
    background: #fff;
}

.time-axis {
    flex: 1;
    position: relative;
}

.time-label {
    position: absolute;
    font-size: 10px;
    color: #666;
    top: 50%;
    transform: translateX(-50%) translateY(-50%);
    white-space: nowrap;
    font-weight: bold;
}

.timeline-rows {
    /* max-height: calc(100% - 40px); */
    /* overflow-y: auto; */
}

.timeline-row {
    display: flex;
    height: 40px;
    border-bottom: 1px solid #eee;
    position: relative;
}

.timeline-row:hover {
    background: #f8f9fa;
}

.date-label {
    width: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
    background: #fff;
    color: #495057;
}

.time-blocks {
    flex: 1;
    position: relative;
    height: 100%;
}

.time-block {
    position: absolute;
    height: 100%;
    cursor: pointer;
    transition: opacity 0.2s;
}

.time-block:hover {
    opacity: 0.8;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.chart-tooltip {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.4;
}

.empty-message {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #666;
    font-size: 14px;
}

/* 스크롤바 스타일링 */
.timeline-rows::-webkit-scrollbar {
    width: 8px;
}

.timeline-rows::-webkit-scrollbar-track {
    background: #fff;
}

.timeline-rows::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;
}

.timeline-rows::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}
</style> 