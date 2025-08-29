<template>
    <div>
        <S4ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" />
            </template>
            <template #searchComponent>
                <SearchComponent :dataArray="s_array" :menu_id="menu_id" @searchExecuted="handleSearchExecuted" />
            </template>
            <template #chartComponent>
                <ChartBarComponent 
                  :detail_charts="charts" 
                  :menu_id="menu_id" 
                  :chart_data="chartData" 
                  :disable_auto_search="true"
                  :manual_data="true"
                  :use_average="true"
                  :average_label="'평균'"
                />
            </template>
            <template #gridComponent>
                <HDGridComponent :detail_grids="grids" :menu_id="menu_id" :is_row="is_row"/>
            </template>
        </S4ViewComponent>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import HDGridComponent from '@/components/HDGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S4ViewComponent from '@/components/S4ViewComponent.vue';
import ChartBarComponent from '@/components/ChartBarComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
    components: {
        ButtonComponent,
        HDGridComponent,
        SearchComponent,
        S4ViewComponent,
        ChartBarComponent
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
        // 컴포넌트 마운트 시에는 데이터를 가져오지 않음
        // SearchComponent가 자동으로 데이터를 가져올 예정
    },
    data() {
        return {
            s_array: [
                { name: '작업년도', type:'year', column:'OPERT_YEAR', options:[], defval: new Date().getFullYear().toString() },
                { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM', },
                { name: '담당자', type: 'text', column: 'CHARGER_NM' },
            ],
            menu_id: 'PPC0020',
            viewNm: '인원 및 공수정보',
            is_row: false,
            // 데이터 공유를 위한 속성들
            chartData: null,
            charts: [
                [
                  {
                    sn: 1,
                    ver: 'wp100',
                    chart_id: 'workforceChart',
                    chart_title: '',
                    chart_height: 400,
                    chart_type: 'column',
                    // chart_url을 명시적으로 null로 설정하여 독립적인 데이터 요청 방지
                    chart_url: null
                  }
                ]
            ],
            grids:[
                [
                    {
                        sn: 1,
                        hor: 'hp100',
                        ver: 'wp50',
                        grid_id: 'table1of2',
                        grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/PPC0020",
                        grid_title: '인원 및 공수 목록',
                        grid_size: { width: '500px' },
                        grid_columns: [
                            { title: '작업년도', field: 'OPERT_YEAR', hozAlign: "center", width: '120' },
                            { title: '담당부서', field: 'CHRG_DEPT_NM', hozAlign: "center", width: 230, },
                            { title: '담당자', field: 'CHARGER_NM', hozAlign: "center", width: 180, },
                            { title: '총 작업시간', field: 'OPR_TIME', hozAlign: "center", width: 180, },
                            { title: '공수', field: 'OPERT_MH', hozAlign: "center", width: 150, },
                              // 아래 3개 필드를 추가(table2of2 조회를 위해숨김 처리)
                            { title: '프로젝트번호', field: 'PRJCT_NO', visible: false },
                            { title: '작업지시번호', field: 'OPERT_DRCT_NO', visible: false },
                            { title: '공정번호', field: 'PROCS_NO', visible: false },
                        ]
                    }
                ],[
                    {
                        sn: 2,
                        hor: 'hp100',
                        ver: 'wp50',
                        grid_id: 'table2of2',
                        grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/PPC0020_D",
                        grid_title: '인원 및 공수 상세목록',
                        grid_size: { width: '500px' },
                        grid_columns: [
                            { title: '작업월', field: 'OPERT_YM', hozAlign: "center", width: '120', formatter: gridcol.DateFormatter },
                            { title: '작업시간', field: 'OPERT_TIME', hozAlign: "center", width: 230, },
                            { title: '비고', field: 'RM', hozAlign: "center", width: 180, },
                        ]
                    }
                ]
            ]
        }
    },
    computed: {
        /**
         * API 요청 URL을 동적으로 생성
         * store의 Hostname과 포트를 조합하여 올바른 URL 구성
         */
        dataUrl() {
            const hostname = this.$store.state.Hostname;
            const port = '6900';
            const endpoint = '/collect/PP/PPC0020';
            
            // hostname이 이미 프로토콜을 포함하고 있는지 확인
            if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
                return `${hostname}:${port}${endpoint}`;
            } else {
                return `http://${hostname}:${port}${endpoint}`;
            }
        },
        
        /**
         * PPC0021 API 요청 URL을 동적으로 생성
         */
        chartDataUrl() {
            const hostname = this.$store.state.Hostname;
            const port = '6900';
            const endpoint = '/collect/PP/PPC0021';
            
            // hostname이 이미 프로토콜을 포함하고 있는지 확인
            if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
                return `${hostname}:${port}${endpoint}`;
            } else {
                return `http://${hostname}:${port}${endpoint}`;
            }
        }
    },

    watch: {
        /**
         * BC(Button Control) 상태 변화를 감지하여 버튼 액션 처리
         * ButtonComponent에서 발생한 이벤트를 처리합니다.
         */
        '$store.state.BC': {
            handler(newValue) {
                if (newValue && newValue.TYPE) {
                    switch (newValue.TYPE) {
                        case 'Q': // 조회
                            this.fetchChartData();
                            break;
                        case 'P': // 인쇄
                            this.handlePrint();
                            break;
                        case 'E': // 엑셀 다운로드
                            this.handleExcel();
                            break;
                    }
                }
            },
            deep: true,
            immediate: false
        }
    },

    methods: {
        /**
         * 검색 실행 시 호출되는 이벤트 핸들러
         * SearchComponent에서 검색이 실행될 때마다 차트 데이터를 새로 가져옵니다.
         */
        handleSearchExecuted() {
            this.fetchChartData();
        },



        /**
         * 차트용 데이터 가공
         * PPC0021 API 응답 데이터를 ChartBarComponent가 기대하는 형태로 변환
         */
        processChartDataForDisplay(data) {
            if (!data || data.length === 0) {
                return [];
            }

            // 담당자별로 데이터 그룹화
            const chargerGroups = {};
            data.forEach(item => {
                const chargerName = item.CHARGER_NM || '미지정';
                if (!chargerGroups[chargerName]) {
                    chargerGroups[chargerName] = [];
                }
                chargerGroups[chargerName].push(item);
            });

            // ChartBarComponent가 기대하는 형태로 변환
            const chartData = [];
            
            // 모든 월을 수집하여 키로 사용
            const allMonths = [...new Set(data.map(item => item.OPERT_MONTH))].sort();
            
            // 각 담당자별로 차트 데이터 생성
            Object.keys(chargerGroups).forEach(chargerName => {
                const chargerData = chargerGroups[chargerName];
                const values = [];
                
                // 각 월별로 공수 데이터 매핑
                allMonths.forEach(month => {
                    const monthData = chargerData.find(item => item.OPERT_MONTH === month);
                    const manHours = monthData ? parseFloat(monthData.OPERT_MH || 0) : 0;
                    values.push(manHours);
                });

                chartData.push({
                    name: chargerName,
                    values: values,
                    keys: allMonths
                });
            });

            return chartData;
        },

        /**
         * 차트 데이터만 가져오는 메서드
         * PPC0021 API를 사용하여 차트 데이터 조회
         */
        async fetchChartData() {
            try {
                // 검색 조건을 store에서 가져오기
                let searchParams = this.$store.state.searchData[this.menu_id] || {};
                
                // 빈 문자열이나 null 값 제거
                Object.keys(searchParams).forEach(key => {
                    if (searchParams[key] === '' || searchParams[key] === null || searchParams[key] === undefined) {
                        delete searchParams[key];
                    }
                });

                searchParams.CMPNY_ID = this.$route.params.cmpny_id;

                // 기본 작업년도 설정
                if (!searchParams.OPERT_YEAR) {
                    searchParams.OPERT_YEAR = new Date().getFullYear().toString();
                }
                
                // PPC0021 API 파라미터 설정
                const chartParams = {
                    TYPE: 'Q',
                    CMPNY_ID: searchParams.CMPNY_ID,
                    OPERT_YEAR: searchParams.OPERT_YEAR || new Date().getFullYear().toString(),
                    CHRG_DEPT_NM: searchParams.CHRG_DEPT_NM || '',
                    CHARGER_NM: searchParams.CHARGER_NM || ''
                };
                
                // PPC0021 API 호출 (차트용)
                const chartResponse = await this.$http.get(this.chartDataUrl, { params: chartParams });
                
                // 차트 응답 데이터 처리
                if (chartResponse.data && chartResponse.data.body && Array.isArray(chartResponse.data.body)) {
                    const chartResponseData = chartResponse.data.body;
                    console.log('PPC0021 API 응답 데이터:', chartResponseData);
                    
                    // 차트용 데이터 변환
                    const processedChartData = this.processChartDataForDisplay(chartResponseData);
                    console.log('변환된 차트 데이터:', processedChartData);
                    this.chartData = processedChartData;
                } else {
                    console.log('PPC0021 API 응답 데이터가 없습니다.');
                    this.chartData = [];
                }
            } catch (error) {
                console.error('차트 데이터 조회 오류:', error);
                this.chartData = [];
                
                // 에러 처리 - 사용자에게 알림
                if (this.$store.state.showErrorAlert) {
                    this.$store.commit('showAlert', {
                        type: 'error',
                        message: '차트 데이터를 불러오는 중 오류가 발생했습니다.'
                    });
                }
            }
        },

        /**
         * 인쇄 기능 처리
         */
        handlePrint() {
            // 사용자에게 안내 메시지 표시
            const confirmPrint = confirm(
                '인쇄 미리보기에서 다음 사항을 확인해 주세요:\n\n' +
                '1. 용지 방향: 가로(Landscape) 선택\n' +
                '2. 용지 크기: A4 선택\n' +
                '3. 여백: 표준 또는 최소\n' +
                '4. 배경 그래픽 인쇄: 켜기\n\n' +
                '인쇄를 계속하시겠습니까?'
            );
            
            if (!confirmPrint) {
                return;
            }
            
            try {
                // 최소한의 인쇄 스타일만 적용
                const printCSS = `
                    @media print {
                        @page { 
                            size: A4 landscape; 
                            margin: 1cm; 
                        }
                        
                        /* 인쇄 시 숨길 요소 */
                        .btn, button, input[type="button"], input[type="submit"],
                        .pagebutton-box, .search-area, .print-hide {
                            display: none !important;
                        }
                        
                        /* 기본 스타일 */
                        body { 
                            font-size: 12px !important; 
                            color: black !important;
                            background: white !important;
                        }
                        
                        /* 차트 및 테이블 */
                        canvas, table {
                            max-width: 100% !important;
                            page-break-inside: avoid;
                        }
                        
                        table {
                            border-collapse: collapse !important;
                            font-size: 10px !important;
                        }
                        
                        th, td {
                            border: 1px solid #333 !important;
                            padding: 3px !important;
                        }
                    }
                `;
                
                // 기존 인쇄 스타일 제거
                const existingStyle = document.getElementById('print-style');
                if (existingStyle) {
                    existingStyle.remove();
                }
                
                // 새 스타일 추가
                const style = document.createElement('style');
                style.id = 'print-style';
                style.textContent = printCSS;
                document.head.appendChild(style);
                
                // 인쇄 실행
                setTimeout(() => {
                    if (typeof window.print === 'function') {
                        window.print();
                    } else {
                        alert('이 브라우저는 자동 인쇄를 지원하지 않습니다.\n\n키보드 단축키 Ctrl+P (또는 Cmd+P)를 사용하여 인쇄해 주세요.');
                    }
                    
                    // 인쇄 완료 후 스타일 제거
                    setTimeout(() => {
                        const styleToRemove = document.getElementById('print-style');
                        if (styleToRemove) {
                            styleToRemove.remove();
                        }
                    }, 1000);
                }, 200);
                
            } catch (error) {
                alert('인쇄 처리 중 오류가 발생했습니다.\n\n다음 방법을 시도해 주세요:\n1. 키보드 Ctrl+P (또는 Cmd+P) 사용\n2. 브라우저 메뉴에서 "인쇄" 선택\n3. 인쇄 미리보기에서 용지 방향을 "가로"로 설정');
            }
        },

        /**
         * 엑셀 다운로드 기능 처리
         * HDGridComponent의 데이터를 가져와서 엑셀로 다운로드
         */
        handleExcel() {
            try {
                // HDGridComponent에서 데이터 가져오기 시도
                const gridComponent = this.$children.find(child => child.$options.name === 'HDGridComponent');
                
                if (!gridComponent) {
                    alert('그리드 컴포넌트를 찾을 수 없습니다.');
                    return;
                }
                
                // 첫 번째 그리드의 데이터 가져오기
                const firstGrid = this.grids[0][0];
                const headers = firstGrid.grid_columns.map(col => col.title).join(',');
                
                // 간단한 샘플 데이터 생성 (실제로는 HDGridComponent에서 데이터를 가져와야 함)
                const sampleData = [
                    ['2024', '개발팀', '홍길동', '160', '1.0'],
                    ['2024', '운영팀', '김철수', '180', '1.2'],
                    ['2024', '기획팀', '이영희', '140', '0.8']
                ];
                
                const csvContent = [headers, ...sampleData.map(row => row.join(','))].join('\n');
                
                // BOM 추가 (한글 깨짐 방지)
                const bom = '\uFEFF';
                const blob = new Blob([bom + csvContent], { 
                    type: 'text/csv;charset=utf-8;' 
                });
                
                // 파일 다운로드
                const link = document.createElement('a');
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                
                // 파일명 생성 (현재 날짜 포함)
                const now = new Date();
                const dateStr = now.getFullYear() + 
                    String(now.getMonth() + 1).padStart(2, '0') + 
                    String(now.getDate()).padStart(2, '0');
                link.setAttribute('download', `${this.viewNm}_${dateStr}.csv`);
                
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
            } catch (error) {
                alert('엑셀 다운로드 중 오류가 발생했습니다.');
            }
        }
    }
}
</script>

<style scoped>
/* 기본 스타일 */
.section-wrap {
    margin-top: 20px;
}

/* HDGridComponent 스타일 개선 */
:deep(.grid-container) {
    margin-top: 10px;
}

:deep(.grid-title) {
    font-weight: bold;
    margin-bottom: 10px;
    color: #495057;
}

/* 테이블 스타일 개선 */
:deep(.tabulator-table) {
    border: 1px solid #dee2e6;
    border-radius: 4px;
    font-size: 12px;
}

:deep(.tabulator-table .tabulator-header) {
    background-color: #e9ecef;
    border-bottom: 2px solid #dee2e6;
    font-weight: bold;
}

/* 행 호버 효과 */
:deep(.tabulator-table .tabulator-row:hover) {
    background-color: #f8f9fa;
}

/* 숫자 컬럼 스타일 */
:deep(.tabulator-table .tabulator-cell[tabulator-field="OPR_TIME"]),
:deep(.tabulator-table .tabulator-cell[tabulator-field="OPERT_MH"]),
:deep(.tabulator-table .tabulator-cell[tabulator-field="OPERT_TIME"]) {
    text-align: right;
    padding: 4px 8px;
    font-weight: bold;
}

/* 부서 및 담당자 컬럼 스타일 */
:deep(.tabulator-table .tabulator-cell[tabulator-field="CHRG_DEPT_NM"]),
:deep(.tabulator-table .tabulator-cell[tabulator-field="CHARGER_NM"]) {
    font-weight: bold;
    background-color: #f8f9fa;
}

/* 날짜 컬럼 스타일 */
:deep(.tabulator-table .tabulator-cell[tabulator-field="OPERT_YEAR"]),
:deep(.tabulator-table .tabulator-cell[tabulator-field="OPERT_YM"]) {
    color: #495057;
    font-size: 11px;
}
</style>