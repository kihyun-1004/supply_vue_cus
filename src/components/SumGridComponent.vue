<template>
    <div class="grid-tit">
        <div class="tit">
            <h3>{{ grid_title }}</h3>
            <p class="total-txt">
                <span>총</span>
                <span class="grid_tot" :data-tot="grid_id">0</span>
                <span>건</span>
            </p>
        </div>
        <slot name="additions"></slot>
    </div>
    <div class="grid-wrap">
        <div :class="grid_id" :id="grid_id">
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'

export default {
    props: {
        //////////// 그리드 ////////////
        grid_columns: { //그리드 컬럼
            default: () => []
        },
        grid_defval:{ //grid에 행 추가시, 기본으로 넣을 값
            default:() => {}
        },
        grid_id: {  //그리드 id
            default: () => ''
        },
        grid_pk: { // 그리드 저장 시, 필수값
            default: () => []
        },
        grid_size: { //그리드 넓이
            default: () => ''
        },
        grid_title: { //그리드 title
            default: () => ''
        },
        grid_url: { //api url
            default: () => ''
        },
        grid_data: { //외부에서 전달받은 데이터
            default: () => []
        },
        disable_auto_search: { //자동 검색 비활성화
            type: Boolean,
            default: false
        },
        show_sum_row: { //합계행 표시 여부
            type: Boolean,
            default: false
        },
        disable_sort: { //정렬 기능 비활성화
            type: Boolean,
            default: false
        },
        ///////////////////////////////
        ///////////////////////////////
        menu_id: {
            default: () => '' //메뉴ID
        },
    },
    mounted() {
        // DOM이 완전히 준비된 후 테이블 초기화
        this.$nextTick(() => {
            this.initializeTable();
        });
    },
    data() {
        return {
            count: -1,
            axiosData: [],
            iApiRes: '',
            iApiResData: '',
            originalData: [], // 원본 데이터 저장용
            pendingData: null // 대기 중인 데이터 저장용
        }
    },
    watch: {
        //버튼
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE

                if (TYPE == "Q" && !this.disable_auto_search) {
                    this.SEARCH();
                }
                else if (TYPE == "A") {
                    if (typeof (this.$store.state.BC.DT) == "object") {
                        this.gridRowAdd();
                    }
                } else if (TYPE == "S") {
                    console.log(typeof (this.$store.state.BC.DT))
                    if (typeof (this.$store.state.BC.DT) == "object") {
                        this.SAVE();
                    }
                } else if (TYPE == "D") {
                    this.DELETE();
                } else if (TYPE == "E") {

                    this.ed();

                } else if (TYPE == "UPPW") {
                    if (this.grid_id == this.$store.state.FG.focus) {
                        let saveDatas = this.table.getSelectedRows()
                        let rowCheck = true;
                        if (saveDatas.length == 0) { this.$toast.info('패스워드를 초기화 할 행을 선택해주세요.'); return; }
                        else {
                            saveDatas.forEach(r => {
                                if (r.getData().EMPLYR_ID == undefined) {
                                    rowCheck = false;
                                    return;
                                }
                            });
                            if (rowCheck == false) {
                                this.$toast.error('잘못된 행이 포함되어있습니다. 다시 행을 선택해주세요.');
                            }
                            else if (confirm('초기화 하시겠습니까?')) {
                                saveDatas.forEach(row => {
                                    const param = row.getData()
                                    param.TYPE = 'UPPW'
                                    if (param.STAT == "U") {
                                        axios.post(this.grid_url, { ...param, CMPNY_ID: this.$route.params.cmpny_id, })
                                            .then((res) => {
                                                console.log(res.data);
                                                this.$toast.success('초기화 완료');
                                                this.table.deselectRow();
                                            })
                                            .catch((error) => { console.log(error) })
                                    }
                                });
                            }
                        }
                    }
                }
            }
        },
        '$store.state.FM': {
            handler() {
                // FM이 배열인지 확인하고 배열이 아니거나 비어있으면 처리하지 않음
                if (Array.isArray(this.$store.state.FM) && this.$store.state.FM.length > 0) {
                    this.$store.state.FM.forEach(d => {
                        this.table.getColumns().forEach(c => {
                            if (c.getField() == d.column) {
                                this.table.updateColumnDefinition(d.column, {
                                    formatterParams: d.value,
                                    editorParams: { values: d.value },
                                })
                            }
                        })
                    })
                }
            }
        },
        '$store.state.POC': {
            handler() {
                if (this.grid_id == this.$store.state.FG.focus) {
                    if (this.$store.state.popupData.length > 0) {
                        var G_INDEX = this.count--;
                        const BV = { G_INDEX: G_INDEX };
                        this.$store.state.popupData.forEach(r => {
                            this.table.addData([{ ...BV, ...r.getData(), STAT: 'I' }], true, 1);
                        })
                        this.$store.commit('setPopupData', []);
                    }
                }
            }
        },
        // 외부에서 전달받은 데이터 감지
        grid_data: {
            handler(newData) {
                console.log('SumGridComponent - grid_data 변경 감지:', newData);
                if (newData && newData.length >= 0) {
                    this.updateGridData(newData);
                }
            },
            deep: true
        },
        // 동적 컬럼 변경 감지
        grid_columns: {
            handler(newColumns) {
                console.log('SumGridComponent - grid_columns 변경 감지:', newColumns);
                if (newColumns && newColumns.length > 0) {
                    // setColumns 대신 테이블 재초기화로 안전하게 처리
                    this.$nextTick(() => {
                        console.log('동적 컬럼 변경으로 인한 테이블 재초기화');
                        this.initializeTable();
                    });
                }
            },
            deep: true,
            immediate: false
        }
    },
    methods: {
        async initializeTable() { // Grid init
            try {
                console.log('initializeTable 시작 - grid_id:', this.grid_id);
                
                // DOM 요소가 존재하는지 확인
                const tableElement = document.getElementById(this.grid_id);
                if (!tableElement) {
                    console.error('테이블 DOM 요소를 찾을 수 없습니다:', this.grid_id);
                    return;
                }
                
                // 기존 테이블이 있다면 제거
                if (this.table) {
                    try {
                        console.log('기존 테이블 제거 시도');
                        // 먼저 이벤트 리스너 제거
                        this.table.off();
                        // 테이블 destroy
                        this.table.destroy();
                        console.log('기존 테이블 제거 완료');
                    } catch (error) {
                        console.warn('기존 테이블 제거 중 오류 (무시):', error);
                    }
                    this.table = null;
                    
                    // 테이블 제거 후 DOM이 정리될 시간 확보
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
                
                // 컬럼이 없으면 기본 컬럼 사용
                let columns = this.grid_columns && this.grid_columns.length > 0 
                    ? this.grid_columns 
                    : [{ title: '제품명', field: 'PRODUCT_NAME', hozAlign: "left", width: '150' }];
                
                // 정렬 기능이 비활성화된 경우, 모든 컬럼에 headerSort: false 적용
                if (this.disable_sort) {
                    columns = columns.map(column => ({
                        ...column,
                        headerSort: false
                    }));
                    console.log('정렬 기능 비활성화 - 모든 컬럼에 headerSort: false 적용');
                }
                
                console.log('테이블 초기화 - 사용할 컬럼:', columns);
                
                // Tabulator 설정 객체 생성
                const tabulatorConfig = {
                    index: "G_INDEX",
                    validationMode: "highlight",
                    columns: columns,
                    columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
                    width: this.grid_size.width,
                    layout: 'fitColumns',
                    headerSort: !this.disable_sort, // 정렬 기능 제어
                    rowFormatter: function (row) {
                        var data = row.getData();
                        if (data.STAT == 'I') {
                            row.getElement().style.color = "blue";
                        } else if (data.IS_SUM_ROW) {
                            // 합계행 스타일 적용
                            row.getElement().style.color = "red";
                            row.getElement().style.fontWeight = "bold";
                            row.getElement().style.backgroundColor = "#f9f9f9";
                        }
                    },
                };
                
                console.log('Tabulator 설정:', tabulatorConfig);
                console.log('정렬 기능 활성화:', !this.disable_sort);
                
                this.table = new Tabulator('#' + this.grid_id, tabulatorConfig);
                
                // 테이블 이벤트 리스너 추가
                this.table.on("rowAdded", function (row) {
                    row.toggleSelect()
                });

                this.table.on("cellEdited", function (cell) {
                    var curcell = cell.getValue();
                    var oldcell = cell.getOldValue();

                    if (oldcell == undefined && curcell == '') {
                        return
                    } else if (oldcell == undefined) {
                        oldcell = ''
                    }

                    if (curcell != null || curcell != "") {
                        if (cell.getColumn().getDefinition().editor == "tickCross" ||
                            cell.getColumn().getDefinition().editor == "list" ||
                            cell.getColumn().getDefinition().editor == "number") {
                            if (curcell != oldcell) {
                                var checkrow = cell.getRow()
                                checkrow.select()
                            }
                            return
                        }
                        // editor가 number를 사용하면 edit 상태에서 값이 보이지 않는 형상이 있음
                        // 그래서, editor를 input으로 변경하여 사용
                        // edit 상태에서 다른 cell 클릭시, replace 에러 발생 type을 확인하여 아래의 로직 수행
                        if (typeof (oldcell) == "string" && typeof (curcell) == "string") {
                            curcell = curcell.replace(' ', '')
                            oldcell = oldcell.replace(' ', '')
                        }
                        if (curcell != oldcell && curcell.length != oldcell.length) {
                            var row = cell.getRow();
                            row.select()
                            return
                        }
                    }

                    if (!cell.getRow().getCell("row").getValue()) {
                        console.log("desel")
                        cell.getRow().deselect()
                        cell.getRow().getCell("row").setValue(true)
                        return
                    }
                });
                
                console.log('테이블 초기화 완료');
                
                // 대기 중인 데이터가 있으면 설정
                if (this.pendingData) {
                    console.log('대기 중인 데이터를 테이블에 설정');
                    // 테이블이 완전히 렌더링될 때까지 충분히 대기
                    setTimeout(() => {
                        // 테이블이 여전히 존재하고 제대로 초기화되었는지 재확인
                        if (this.table && this.pendingData) {
                            try {
                                console.log('대기 중인 데이터 설정 시도');
                                this.table.setData(this.pendingData);
                                
                                // 총 건수 업데이트 (합계행 제외하고 계산)
                                const dataCount = this.pendingData.filter(row => !row.IS_SUM_ROW).length;
                                document.querySelectorAll(".grid_tot").forEach((t) => {
                                    if (t.dataset.tot === this.grid_id) {
                                        t.innerHTML = dataCount;
                                    }
                                });

                                this.$store.dispatch("updateFG", this.grid_id);
                                this.table.clearSort();
                                
                                // 대기 중인 데이터 제거
                                this.pendingData = null;
                                console.log('대기 중인 데이터 설정 완료');
                            } catch (error) {
                                console.error('대기 중인 데이터 설정 실패:', error);
                                // 실패 시 나중에 다시 시도할 수 있도록 데이터 유지
                                console.log('대기 중인 데이터 유지하여 나중에 재시도');
                            }
                        }
                    }, 300); // 300ms 대기
                }
                
            } catch (error) {
                console.error('테이블 초기화 오류:', error);
            }
        },
        gridRowAdd() {
            var G_INDEX = this.count--;
            const BV = { G_INDEX: G_INDEX, STAT: 'I', CMPNY_ID: this.$route.params.cmpny_id };
            this.table.addData([{ ...BV, ...this.grid_defval }], true, 1);
        },
        updateGridData(data) {
            try {
                console.log('===== SumGridComponent updateGridData 시작 =====');
                console.log('show_sum_row 값:', this.show_sum_row);
                console.log('데이터:', data);
                
                // 서버 응답 데이터 구조 처리 (body 속성이 있는 경우)
                const gridData = data.body || data;
                
                // 원본 데이터 저장
                this.originalData = [...gridData];
                
                console.log('=== 원본 데이터 구조 분석 ===');
                console.log('gridData 타입:', typeof gridData, 'length:', gridData.length);
                if (gridData.length > 0) {
                    console.log('첫 번째 행 데이터:', gridData[0]);
                    console.log('첫 번째 행의 키들:', Object.keys(gridData[0]));
                    // 숫자 컬럼들의 실제 값 확인
                    const sampleRow = gridData[0];
                    console.log('1일 값:', sampleRow['1'], '타입:', typeof sampleRow['1']);
                    console.log('2일 값:', sampleRow['2'], '타입:', typeof sampleRow['2']);
                    console.log('3일 값:', sampleRow['3'], '타입:', typeof sampleRow['3']);
                    console.log('17일 값:', sampleRow['17'], '타입:', typeof sampleRow['17']);
                    console.log('18일 값:', sampleRow['18'], '타입:', typeof sampleRow['18']);
                }
                
                // 합계행이 필요한 경우 추가
                let finalData = [...gridData];
                
                console.log('합계행 조건 확인:');
                console.log('- this.show_sum_row:', this.show_sum_row);
                console.log('- gridData.length:', gridData.length);
                console.log('- 조건 결과:', this.show_sum_row && gridData.length > 0);
                
                if (this.show_sum_row && gridData.length > 0) {
                    console.log('✅ 합계행 계산 시작');
                    const sumRow = this.calculateSumRow(this.originalData); // 원본 데이터 사용
                    finalData.push(sumRow);
                    console.log('✅ 합계행 추가 완료');
                } else {
                    console.log('❌ 합계행 조건 불충족 - 합계행 생성 안함');
                }
                
                // 테이블이 존재하고 완전히 초기화되었는지 확인
                if (!this.table) {
                    console.log('테이블이 초기화되지 않음 - 데이터 저장 후 대기');
                    // 데이터를 저장해두고 테이블이 준비되면 설정
                    this.pendingData = finalData;
                    return;
                }
                
                // 테이블 DOM 요소 확인
                const tableElement = document.getElementById(this.grid_id);
                if (!tableElement) {
                    console.log('테이블 DOM 요소가 없음 - 데이터 저장 후 대기');
                    this.pendingData = finalData;
                    return;
                }
                
                // 안전하게 데이터 설정
                this.$nextTick(() => {
                    // 테이블이 완전히 렌더링될 때까지 충분히 대기
                    setTimeout(() => {
                        try {
                            console.log('테이블에 데이터 설정 시도');
                            this.table.setData(finalData);
                            
                            // 총 건수 업데이트 (합계행 제외)
                            document.querySelectorAll(".grid_tot").forEach((t) => {
                                if (t.dataset.tot === this.grid_id) {
                                    t.innerHTML = gridData.length;
                                }
                            });

                            this.$store.dispatch("updateFG", this.grid_id);
                            this.table.clearSort();
                            
                            // 성공적으로 설정되었으면 대기 중인 데이터 제거
                            this.pendingData = null;
                            
                            console.log('===== SumGridComponent updateGridData 완료 =====');
                        } catch (setDataError) {
                            console.error('setData 오류:', setDataError);
                            console.log('테이블 재초기화 후 데이터 설정 재시도');
                            
                            // 테이블 재초기화 후 데이터 설정
                            this.pendingData = finalData;
                            this.initializeTable();
                        }
                    }, 200); // 200ms 대기
                });
                
            } catch (error) {
                console.error('SumGridComponent - 그리드 데이터 업데이트 실패:', error);
            }
        },
        async SEARCH() {
            const CMPNY_ID = this.$route.params.cmpny_id

            try {
                if (this.grid_url.includes('common')) { //post
                    this.iApiRes = await axios.post(this.grid_url, { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID });
                    this.iApiResData = this.iApiRes.data;
                }
                else { // get
                    this.iApiRes = await axios.get(this.grid_url, { params: { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID } })
                    this.iApiResData = this.iApiRes.data.body;
                }
                
                // 원본 데이터 저장
                this.originalData = [...this.iApiResData];
                
                // 합계행이 필요한 경우 추가
                let finalData = [...this.iApiResData];
                if (this.show_sum_row && this.iApiResData.length > 0) {
                    const sumRow = this.calculateSumRow(this.originalData); // 원본 데이터 사용
                    finalData.push(sumRow);
                }
                
                this.table.setData(finalData);

                // 총 건수 업데이트 (합계행 제외)
                document.querySelectorAll(".grid_tot").forEach((t) => {
                    if (t.dataset.tot === this.grid_id) {
                        t.innerHTML = this.iApiResData.length;
                    }
                });

                this.$store.dispatch("updateFG", this.grid_id);
                this.table.clearSort();
            } catch (error) {
                console.error('SumGridComponent SEARCH 에러:', error);
            }
        },
        calculateSumRow(data) {
            if (!data || data.length === 0) return {};
            
            console.log('===== calculateSumRow 시작 =====');
            console.log('원본 데이터 건수:', data.length);
            console.log('원본 데이터 샘플:', data.slice(0, 2));
            
            // 첫 번째 행을 기준으로 합계행 초기화
            const sumRow = {};
            const firstRow = data[0];
            const allKeys = Object.keys(firstRow);
            
            console.log('첫 번째 행의 모든 키:', allKeys);
            
            // 각 컬럼에 대해 합계 계산
            allKeys.forEach((key) => {
                const isTargetColumn = key === '17' || key === '18'; // 특별 추적 대상
                const isProductNameColumn = key === 'PRODUCT_NAME' || key === '제품명';
                
                if (isTargetColumn) {
                    console.log(`\n🔍 특별 추적 - 컬럼 ${key} 처리 시작`);
                } else {
                    console.log(`\n--- 컬럼 ${key} 처리 시작 ---`);
                }
                
                // 제품명 컬럼에는 '합계' 텍스트 표시
                if (isProductNameColumn) {
                    sumRow[key] = '합계';
                    console.log(`✅ 제품명 컬럼 ${key}에 '합계' 설정`);
                    return;
                }
                
                // 숫자형 데이터인지 확인하고 합계 계산
                const values = data.map((row, rowIndex) => {
                    const value = row[key];
                    
                    if (isTargetColumn) {
                        console.log(`🔍 행${rowIndex} 컬럼${key} 원본값:`, value, `타입:`, typeof value);
                    }
                    
                    // null, undefined, 빈 문자열 처리
                    if (value === null || value === undefined || value === '') {
                        if (isTargetColumn) console.log(`  -> 빈값으로 0 반환`);
                        return 0;
                    }
                    
                    // 이미 숫자인 경우
                    if (typeof value === 'number' && !isNaN(value)) {
                        if (isTargetColumn) console.log(`  -> 숫자 그대로 사용: ${value}`);
                        return value;
                    }
                    
                    // 문자열 처리
                    let cleanValue = String(value);
                    
                    if (isTargetColumn) console.log(`  -> String() 후: "${cleanValue}"`);
                    
                    // 천단위 콤마, 공백, 기타 문자 제거 - 숫자와 소수점, 마이너스만 남김
                    cleanValue = cleanValue.replace(/[^0-9.-]/g, '');
                    
                    if (isTargetColumn) console.log(`  -> 정리된 문자열: "${cleanValue}"`);
                    
                    // 빈 문자열이 된 경우
                    if (cleanValue === '' || cleanValue === '-') {
                        if (isTargetColumn) console.log(`  -> 정리 후 빈값으로 0 반환`);
                        return 0;
                    }
                    
                    // 숫자로 변환
                    const numValue = parseFloat(cleanValue);
                    
                    if (isNaN(numValue)) {
                        if (isTargetColumn) console.log(`  -> NaN이므로 0 반환`);
                        return 0;
                    }
                    
                    if (isTargetColumn) console.log(`  -> 최종 숫자값: ${numValue}`);
                    return numValue;
                });
                
                if (isTargetColumn) {
                    console.log(`🔍 컬럼 ${key}의 모든 처리된 값들:`, values);
                } else {
                    console.log(`컬럼 ${key}의 처리된 값들:`, values);
                }
                
                // 모든 값이 0이 아닌 경우에만 합계 표시
                const sum = values.reduce((acc, val) => acc + val, 0);
                const hasNonZeroValues = values.some(val => val !== 0);
                
                if (isTargetColumn) {
                    console.log(`🔍 컬럼 ${key} - 합계: ${sum}, 0이 아닌 값 존재: ${hasNonZeroValues}`);
                    console.log(`🔍 values.reduce 상세:`, values.reduce((acc, val, idx) => {
                        console.log(`    ${idx}: ${acc} + ${val} = ${acc + val}`);
                        return acc + val;
                    }, 0));
                } else {
                    console.log(`컬럼 ${key} - 합계: ${sum}, 0이 아닌 값 존재: ${hasNonZeroValues}`);
                }
                
                if (hasNonZeroValues && sum !== 0) {
                    // 정수인 경우 정수로, 소수인 경우 소수점 2자리까지 표시 (천단위 컴마 제거)
                    const formattedSum = Number.isInteger(sum) ? sum : Math.round(sum * 100) / 100;
                    sumRow[key] = formattedSum; // formatNumber 제거
                    
                    if (isTargetColumn) {
                        console.log(`🔍 컬럼 ${key}에 합계 설정 (컴마 없음): ${formattedSum}`);
                    } else {
                        console.log(`컬럼 ${key}에 합계 설정 (컴마 없음): ${formattedSum}`);
                    }
                } else {
                    sumRow[key] = '';
                    if (isTargetColumn) {
                        console.log(`🔍 컬럼 ${key}에 빈 문자열 설정`);
                    } else {
                        console.log(`컬럼 ${key}에 빈 문자열 설정`);
                    }
                }
            });
            
            // 합계행 식별자 추가
            sumRow.IS_SUM_ROW = true;
            sumRow.G_INDEX = 'SUM_ROW';
            
            console.log('===== 최종 합계행 데이터 =====');
            console.log(sumRow);
            console.log('===== calculateSumRow 종료 =====\n');
            return sumRow;
        },
        formatNumber(num) {
            console.log('formatNumber 호출 - 입력값:', num, '타입:', typeof num);
            
            // null, undefined 처리
            if (num === null || num === undefined) {
                return '';
            }
            
            let numValue = num;
            
            // 이미 문자열인 경우 (콤마가 포함될 수 있음)
            if (typeof num === 'string') {
                // 이미 포맷된 문자열인지 확인 (콤마 포함)
                if (num.includes(',')) {
                    console.log('formatNumber - 이미 포맷된 문자열:', num);
                    return num; // 이미 포맷된 경우 그대로 반환
                }
                
                // 숫자로 변환 시도
                numValue = parseFloat(num);
                if (isNaN(numValue)) {
                    console.log('formatNumber - 숫자가 아닌 문자열:', num);
                    return num;
                }
            }
            
            // 숫자 타입 확인
            if (typeof numValue !== 'number' || isNaN(numValue)) {
                console.log('formatNumber - 유효하지 않은 숫자:', numValue);
                return num;
            }
            
            // 천단위 컴마 적용
            const result = numValue.toLocaleString('ko-KR');
            console.log('formatNumber 결과:', result);
            return result;
        },
        ed(){
            const cols = []
            this.table.getColumns().forEach((f, i) => {
                const def = f.getDefinition();
                if(def.title != undefined && def.title != "STAT" && def.title != "INDEX"){
                    const col = {field:def.field, title:def.title, idx: i}
                    cols.push(col)
                }
            })

            if(this.table.getData().length > 0){
                const tit = this.grid_title
                axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.CommonFileServicePort + "/generateExcel", {data:this.table.getData(), cols}, {
                    responseType: 'blob',  // 이진 데이터 요청 설정
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }).then(function (response) {
                    // Blob으로부터 URL 생성
                    var url = window.URL.createObjectURL(new Blob([response.data]));
    
                    // a 태그를 이용하여 다운로드 링크 생성
                    var link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', tit + '.xlsx');
                    document.body.appendChild(link);
    
                    // 다운로드 링크 클릭 및 제거
                    link.click();
                    document.body.removeChild(link);
                }).catch(function (error) {
                    console.error('Error:', error);
                });
            }else{
                this.$toast.error("조회된 데이터가 없습니다.")
            }
        },
        
        // 안전한 데이터 설정 메서드
        safeSetData(data, retryCount = 0) {
            const maxRetries = 3;
            
            return new Promise((resolve, reject) => {
                // 테이블이 존재하지 않으면 pendingData로 저장
                if (!this.table) {
                    console.log('테이블이 없음 - pendingData에 저장');
                    this.pendingData = data;
                    resolve();
                    return;
                }
                
                // 테이블 DOM 요소 확인
                const tableElement = document.getElementById(this.grid_id);
                if (!tableElement) {
                    console.log('테이블 DOM 요소가 없음 - pendingData에 저장');
                    this.pendingData = data;
                    resolve();
                    return;
                }
                
                // setData 시도
                setTimeout(() => {
                    try {
                        console.log(`안전한 setData 시도 (시도 횟수: ${retryCount + 1})`);
                        this.table.setData(data);
                        
                        // 총 건수 업데이트 (합계행 제외)
                        const dataCount = data.filter(row => !row.IS_SUM_ROW).length;
                        document.querySelectorAll(".grid_tot").forEach((t) => {
                            if (t.dataset.tot === this.grid_id) {
                                t.innerHTML = dataCount;
                            }
                        });

                        this.$store.dispatch("updateFG", this.grid_id);
                        if (this.table.clearSort) {
                            this.table.clearSort();
                        }
                        
                        // 성공 시 pendingData 제거
                        this.pendingData = null;
                        console.log('안전한 setData 성공');
                        resolve();
                        
                    } catch (error) {
                        console.error(`setData 오류 (시도 ${retryCount + 1}):`, error);
                        
                        if (retryCount < maxRetries) {
                            console.log(`재시도 예정... (${retryCount + 1}/${maxRetries})`);
                            // 재귀적으로 재시도
                            this.safeSetData(data, retryCount + 1).then(resolve).catch(reject);
                        } else {
                            console.log('최대 재시도 횟수 초과 - pendingData에 저장');
                            this.pendingData = data;
                            reject(error);
                        }
                    }
                }, 100 * (retryCount + 1)); // 재시도할 때마다 더 오래 대기
            });
        },
    }
}
</script>

<style scoped>
/* 정렬 기능 비활성화 시 컬럼 헤더 색상 설정 */
:deep(.tabulator-header .tabulator-col .tabulator-col-content .tabulator-col-title) {
    color: #000 !important;
}

/* 정렬 아이콘 숨기기 */
:deep(.tabulator-header .tabulator-col .tabulator-col-content .tabulator-col-title .tabulator-col-sorter) {
    display: none !important;
}

/* 마우스 오버 시에도 색상 유지 */
:deep(.tabulator-header .tabulator-col:hover .tabulator-col-content .tabulator-col-title) {
    color: #000 !important;
}

/* 컬럼 헤더 배경색 기본값으로 설정 */
:deep(.tabulator-header .tabulator-col) {
    background-color: #f5f5f5 !important;
}

/* 컬럼 헤더 테두리 색상 */
:deep(.tabulator-header .tabulator-col) {
    border-right: 1px solid #ddd !important;
}
</style>

<!-- <SumGridComponent :grid_column="array"/>
const array = [
    { title: 'ID', field: 'id' },
    { title: 'Name', field: 'name' },
    { title: 'Age', field: 'age' },
] -->