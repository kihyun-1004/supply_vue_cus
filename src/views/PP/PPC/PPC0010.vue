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
                <ChartComponent 
                    :detail_charts="charts" 
                    :menu_id="menu_id" 
                    :chart_data="chartData" 
                    :disable_auto_search="true" 
                />
            </template>
            <template #gridComponent>
                <section class="section-wrap">
                    <MonoGridComponent 
                        :grid_id="grid_id" 
                        :grid_size="grid_size" 
                        :grid_title="grid_title" 
                        :grid_url="grid_url"
                        :grid_columns="grid_columns" 
                        :menu_id="menu_id" 
                    />
                </section>
            </template>
        </S4ViewComponent>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S4ViewComponent from '@/components/S4ViewComponent.vue';
import ChartComponent from '@/components/ChartComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
    components: {
        ButtonComponent,
        MonoGridComponent,
        SearchComponent,
        S4ViewComponent,
        ChartComponent
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
        
        this.$nextTick(() => {
            this.fetchData();
        });
    },
    data(){
        return{
            s_array:[
                { name:'작업월', type:'month', column:'OPERT_MONTH', defval:'2005-09'},
                { name:'프로젝트번호', type:'text', column:'PRJCT_NO' },
            ],
            viewNm:'생산계획대비실적',
            menu_id:'PPC0010',
            chartData: null,
            charts: [
                [
                    {
                        sn: 1,
                        ver: 'wp100',
                        chart_id: 'chartContainer',
                        chart_title: '계획대비실적',
                        chart_height: 400,
                        chart_type: 'stackedColumn',
                        chart_url: null
                    }
                ]
            ],
            grid_id:'table1',
            grid_size: { width: '100%' },
            grid_title: '생산계획대비실적 목록',
            grid_url: "http://" + (typeof this.$store !== 'undefined' ? this.$store.state.Hostname : '') + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/ERP_PPC0010",
            grid_columns:[
                { title: '프로젝트번호', field: 'PROJECT_NO', hozAlign: "center", width: '150', frozen:true },
                { title: '생산처', field: 'OUTER_CD', hozAlign: "center", width: '100', frozen:true },
                { title: '작업공정', field: 'WORK_CD', hozAlign: "center", width: '120', frozen:true },
                { title: '작업지시일자', field: 'ORDER_DT', hozAlign: "center", width: '120', formatter: gridcol.DateFormatter },
                { title: '계획수량', field: 'PLAN_TOTAL_QUANTITY_QT', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
                { title: '실적수량', field: 'TOTAL_OUTPUT_QT', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
                { title: '작업일수', field: 'WORK_DAY_COUNT', hozAlign: "center", width: '100' },
                { title: '총 작업시간', field: 'TOTAL_WORK_HOURS', hozAlign: "right", width: '120', formatter:gridcol.AmountFormatter },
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
            const port = this.$store.state.CollectGatewayPort;
            const endpoint = '/collect/PP/ERP_PPC0010';
            
            // hostname이 이미 프로토콜을 포함하고 있는지 확인
            if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
                return `${hostname}:${port}${endpoint}`;
            } else {
                return `http://${hostname}:${port}${endpoint}`;
            }
        },
        /**
         * 차트용 API 요청 URL을 동적으로 생성
         * SP_PPC0011을 호출하여 차트 데이터를 가져옵니다.
         */
        chartDataUrl() {
            const hostname = this.$store.state.Hostname;
            const port = this.$store.state.CollectGatewayPort;
            const endpoint = '/collect/PP/ERP_PPC0011';
            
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
                            this.handleSearchExecuted();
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
         */
        handleSearchExecuted() {
            this.fetchData();
        },

        /**
         * 서버에서 데이터를 가져와서 차트에 설정
         */
        async fetchData() {
            try {
                let searchParams = this.$store.state.searchData[this.menu_id] || {};
                Object.keys(searchParams).forEach(key => {
                    if (searchParams[key] === '' || searchParams[key] === null || searchParams[key] === undefined) {
                        delete searchParams[key];
                    }
                });
                if (!searchParams.OPERT_MONTH) {
                    const now = new Date();
                    searchParams.OPERT_MONTH = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
                }
                searchParams.TYPE = 'Q';
                searchParams.CMPNY_ID = this.$route.params.cmpny_id;
                
                // 차트 데이터는 SP_PPC0011을 호출
                const chartResponse = await this.$http.get(this.chartDataUrl, { params: searchParams });
                
                if (chartResponse.data && chartResponse.data.body && Array.isArray(chartResponse.data.body)) {
                    const responseData = chartResponse.data.body;
                    
                    // 차트용 데이터 설정 (원본 데이터 그대로)
                    this.chartData = responseData;
                } else {
                    this.chartData = [];
                }
            } catch (error) {
                console.error('차트 데이터 조회 오류:', error);
                this.chartData = [];
            }
        },

        /**
         * 인쇄 기능 처리
         */
        handlePrint() {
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
                const printCSS = `
                    @media print {
                        @page { 
                            size: A4 landscape; 
                            margin: 1cm; 
                        }
                        
                        .btn, button, input[type="button"], input[type="submit"],
                        .pagebutton-box, .search-area, .print-hide {
                            display: none !important;
                        }
                        
                        body { 
                            font-size: 12px !important; 
                            color: black !important;
                            background: white !important;
                        }
                        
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
                
                const existingStyle = document.getElementById('print-style');
                if (existingStyle) {
                    existingStyle.remove();
                }
                
                const style = document.createElement('style');
                style.id = 'print-style';
                style.textContent = printCSS;
                document.head.appendChild(style);
                
                setTimeout(() => {
                    if (typeof window.print === 'function') {
                        window.print();
                    } else {
                        alert('이 브라우저는 자동 인쇄를 지원하지 않습니다.\n\n키보드 단축키 Ctrl+P (또는 Cmd+P)를 사용하여 인쇄해 주세요.');
                    }
                    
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
         */
        handleExcel() {
            try {
                if (!this.gridData || this.gridData.length === 0) {
                    alert('다운로드할 데이터가 없습니다.');
                    return;
                }
                
                const headers = this.dynamicColumns.map(col => col.title).join(',');
                const csvData = this.gridData.map(row => {
                    return this.dynamicColumns.map(col => {
                        const value = row[col.field] || '';
                        return typeof value === 'string' && value.includes(',') 
                            ? `"${value}"` 
                            : value;
                    }).join(',');
                });
                
                const csvContent = [headers, ...csvData].join('\n');
                
                const bom = '\uFEFF';
                const blob = new Blob([bom + csvContent], { 
                    type: 'text/csv;charset=utf-8;' 
                });
                
                const link = document.createElement('a');
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                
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
        },

        /**
         * 숫자 형식 변환 함수
         */
        numberFormatter(value) {
            if (value === null || value === undefined || value === '') {
                return '';
            }
            
            const numValue = parseFloat(value);
            
            if (isNaN(numValue)) {
                return value;
            }
            
            if (numValue === 0) {
                return '';
            }
            
            return numValue.toLocaleString('ko-KR');
        }
    }
}
</script>

<style scoped>
.section-wrap {
    margin-top: 20px;
}
</style>