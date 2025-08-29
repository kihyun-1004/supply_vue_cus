<template>
    <div class="section-wrap row">
        <section :class="area_size">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ tree_title }}</h3>
                </div>
            </div>
            <div style="display: flex; align-items: center;">
                <input type="text" id="treeSearch" placeholder="검색어 + Enter"> <button  @click=clearTable style="height: 31px; width: 31px; margin-left: 5px; background-color: #0173c7; color: #fff; font-size: 9px; border: none; border-radius: 5px;">초기화</button>
            </div>
            <div class="tree-menu-wrap">
                <ul id="zzz" class="on">
                </ul>
            </div>
        </section>
        <section :class="area_size2">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ grid_title }}</h3>
                    <p class="total-txt">
                        <span>총</span>
                        <span class="grid_tot" :data-tot="grid_id">0</span>
                        <span>건</span>
                    </p>
                </div>
            </div>
            <div class="grid-wrap">
                <div :id="grid_id">
                </div>
            </div>
        </section>
        <section :class="area_size3">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ grid_title3 }}</h3>
                    <p class="total-txt">
                        <span>총</span>
                        <span class="grid_tot" :data-tot="grid_id3">0</span>
                        <span>건</span>
                    </p>
                </div>
            </div>
            <div class="grid-wrap">
                <div class="ASDFGHJKL" :id="grid_id3" @click="tableClick" :data-title="grid_title3">
                </div>
            </div>
        </section>
    </div>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'
import * as tree from '@/assets/js/tree.js';
import { getCurrentDateTime } from '@/assets/js/common.js';
import { nextTick } from 'vue';

export default {
    name: 'TreeDoubleGridComponent',
    props: {
        menu_id: {
            default: () => ''
        },
        //////////////////////////
        grid_id: {
            default: () => ''
        },
        grid_columns: {
            default: () => []
        },
        grid_size: {
            default: () => ''
        },
        grid_url: {
            default: () => ''
        },
        grid_title: {
            default: () => ''
        },
        grid_pk: {
            default: () => []
        },
        ////////////////////////////
        tree_title: {
            default: () => ''
        },
        tree_url: { //api url
            default: () => ''
        },
        area_size: {
            default: () => ''
        },
        ////////////////////////////
        grid_getcol: {
            default: () => ''
        },
        grid_defval: {
            default: () => ''
        },
        tree_searchcol: {
            default: () => ''
        },
        lowest_yn: {
            default: () => false
        },
        //////////// 그리드2 //////////// 
        
        grid_columns2: { //그리드 컬럼
            default: () => []
        },
        grid_size2: { //그리드 높이, 넓이
            default: () => ''
        },
        grid_url2: { //api url
            default: () => ''
        },
        grid_pk2: {
            default: () => []
        },
        area_size2: { // 그리드2영역 넓이
            default: () => ''
        },
        ///////////////////////////////// 
        //////////// 그리드3 ////////////
        grid_id3: {  //그리드 id
            default: () => ''
        },
        grid_columns3: { //그리드 컬럼
            default: () => []
        },
        grid_size3: { //그리드 높이, 넓이
            default: () => ''
        },
        grid_url3: { //api url
            default: () => ''
        },
        grid_title3: { //그리드 title
            default: () => ''
        },
        grid_pk3: {
            default: () => []
        },
        area_size3: { // 그리드2영역 넓이
            default: () => ''
        },
        authority_At: {
            default: () => true
        }
    },
    data() {
        return {
            html: '',
            count: 0,
            clickcode: '',
            iApiRes:'',
            iApiResData: ''
        }
    },
    watch: {
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE

                if (TYPE == "A") {
                    this.gridRowAdd();
                } else if (TYPE == "S") {
                    this.SAVE();
                } else if (TYPE == "D") {
                    this.DELETE();
                } else if (TYPE == "E") {
                    if (this.grid_id == this.$store.state.FG.focus) {

                        this.ed();

                    }

                }
            }
        },
        '$store.state.FM': {
            handler() {
                this.$store.state.FM.forEach(d => {
                    this.table.getColumns().forEach(c => {
                        if (c.getField() == d.column) {
                            this.table.updateColumnDefinition(d.column, {
                                formatterParams: d.value,
                                editorParams: {
                                    values: d.value
                                },
                            })
                        }
                    })
                })
            }
        },
        grid_columns3(newCols) {
            if (this.table3) {
                this.table3.setColumns(newCols);
            }
        },
    },
    mounted() {
        this.initializeTable();
        this.initTree("");
        
        // 트리 클릭 이벤트 리스너 추가
        document.addEventListener('click', (e) => {
            if (e.target.closest('.tree-menu-wrap ul li')) {
                //const menuItem = e.target.closest('.tree-menu-wrap ul li');
                //const menuText = menuItem.textContent.trim();
                
                this.loadItemData();
                
            }
        });

        document.querySelector("#treeSearch").addEventListener("keydown", (e) => {
            if (e.keyCode == 13) {
                this.treeSearch();
            }
        });
        
        // this.table이 존재할 때만 이벤트 리스너 추가
        if (this.table) {
            this.table.on("rowAdded", function (row) {
                row.toggleSelect()
            });

            this.table.on("cellEdited", function (cell) {
                var curcell = cell.getValue();
                var oldcell = cell.getOldValue();

                if (oldcell == undefined) {
                    return false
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
                    cell.getRow().deselect()
                    cell.getRow().getCell("row").setValue(true)
                }
            });
        }
    },
    methods: {
        // USE_AT === 'Y' 체크박스 자동 선택 함수
        selectRowsByUseAtY() {
            if (!this.table) return;
            this.table.getRows().forEach(row => {
                const rowData = row.getData();
                if (rowData.USE_AT === 'Y') {
                    row.select();
                }
            });
        },
        // 항목 정보 데이터 로드
        async loadItemData() {
            try {
                const response = await axios.post(this.grid_url, {
                    menu_id: this.menu_id,
                    // 필요한 파라미터 추가
                });
                if (response.data && response.data.length > 0) {
                    // 항목 정보 그리드에만 데이터 로드
                    if (this.table) {
                        this.table.setData(response.data).then(() => {
                            this.selectRowsByUseAtY();
                        });
                    }
                    // 그리드3는 데이터 로드하지 않고 총 건수는 0으로 유지
                    if (this.table3) {
                        this.table3.setData([]);
                    }
                }
            } catch (error) {
                console.error('데이터 로드 오류:', error);
            }
        },
        
        // Tabulator 초기화
        initializeTable() {
            nextTick(() => {
                try {
                    const el = document.getElementById(this.grid_id);
                    if (el) {
                        this.table = new Tabulator(el, {
                            columns: this.grid_columns,
                            data: [],
                            layout: 'fitColumns',
                            height: '100%',
                            minRows: 0,
                        });
                    }
                } catch (e) {
                    console.error('Tabulator init error:', e);
                }
            });
            
            // 그리드3는 빈 상태로 유지
            if (this.grid_id3 && this.grid_id3 !== '#') {
                this.table3 = new Tabulator('#' + this.grid_id3, {
                    columns: this.grid_columns3,
                    data: [],
                    layout: 'fitColumns',
                    height: '100%',
                    minRows: 0,
                });
            }
        },
        async initTree(NAME) {
            await this.GET_TREE(NAME)
            this.html = '';
            let target = "이산공정";
            if (this.clickcode != "") {
                target = this.clickcode
            }
            document.querySelectorAll(".detail").forEach((t) => {
                if (t.dataset.name == target) {
                    t.click()
                }
            })
        },
        clearTable() {
            if (this.table) {
                this.table.clearData();
            }
            //우측 데이터 테이블 데이터 비우기
            this.clickcode = '';
            this.iApiResData = [];
            // 트리 노드의 주황색(.bg-orange, .white) 클래스 모두 제거
            document.querySelectorAll('.bg-orange, .white').forEach(el => {
                el.classList.remove('bg-orange');
                el.classList.remove('white');
            });
            // 검색창 input 비우기
            const input = document.getElementById('treeSearch');
            if (input) input.value = '';
            // 총 건수 0으로 변경
            document.querySelectorAll('.grid_tot').forEach(el => {
                el.innerText = '0';
            });
        },
        gridRowAdd() {
            var G_INDEX = this.count--;
            const BV = { G_INDEX: G_INDEX, STAT: 'I', CMPNY_ID: this.$route.params.cmpny_id };
            const DV = this.$store.state.DV
            this.table.addData([{ ...BV, ...DV }], true, 1);
        },
        async GET_TREE(NAME) {
            const CMPNY_ID = this.$route.params.cmpny_id
            const Array = []
            
            // props로 받아온 url에 시스템과 그외 구분을 위한 if
            if(this.tree_url.includes('common')){
                this.iApiRes = await axios.post(this.tree_url, { CMPNY_ID, TYPE: 'Q2', [this.tree_searchcol]: NAME })
                this.iApiResData = this.iApiRes.data;
            } else {
                this.iApiRes = await axios.get(this.tree_url, { params:{ CMPNY_ID, TYPE: 'Q2', [this.tree_searchcol]: NAME } });
                this.iApiResData = this.iApiRes.data.body;
            }
            
            this.iApiResData.forEach(row => {
                Array.push({
                    CODE: row.CODE,
                    NAME: row.NAME,
                    UPPER_CODE: row.UPPER_CODE,
                    UPPER_NAME: row.UPPER_NAME,
                    CP: row.CP,
                    DATA: row
                })
            });

            this.SET_TREE(tree.ArrayToTree(Array))
            document.querySelector('#zzz').innerHTML = this.html
            // 부모 노드(노란색)는 클릭 이벤트 바인딩하지 않음, 자식만 바인딩
            document.querySelectorAll('.detail.child-node').forEach(r => {
                r.addEventListener('click', (e) => {
                    this.NodeClick(e)
                })
            })
        },
        SET_TREE(list) {
            list.forEach((item) => {
                this.html += `<li class="tree-menu">`;
                this.html += `<ul class="line">`;
                this.html += `<li>`;
                if (item.CP == 'Y') {
                    // 부모(노란색) - 클릭 이벤트 없음, 배경색 제거
                    this.html += `<a class="active"></a>`;
                    this.html += `<span class="detail parent-node" data-code="${item.CODE}" data-name="${item.NAME}" style="color: #222; cursor:default;">${item.NAME}</span>`;
                }
                else {
                    // 자식(이벤트 가능)
                    this.html += `<span class="detail child-node" data-code="${item.CODE}" data-name="${item.NAME}" style="cursor:pointer;">${item.NAME}</span>`;
                }
                this.html += `</li>`
                this.html += `</ul>`
                if (item.LOWER_CODE && item.LOWER_CODE.length > 0) {
                    this.html += `<ul class="${item.CODE} menu">`;
                    this.SET_TREE(item.LOWER_CODE);
                    this.html += `</ul>`
                }
                this.html += `</li>`
            })
        },
        async TREE_SEARCH(params) {
            const CMPNY_ID = this.$route.params.cmpny_id
            try {
                // props로 받아온 url에 시스템과 그외 구분을 위한 if
                if(this.grid_url.includes('common')){
                    this.iApiRes = await axios.post(this.grid_url, { TYPE: 'Q', CMPNY_ID, params, });
                    this.iApiResData = this.iApiRes.data;
                } else {
                    this.iApiRes = await axios.get(this.grid_url, { params:{ TYPE: 'Q', CMPNY_ID, params, } });
                    this.iApiResData = this.iApiRes.data.body;
                }

                this.table.setData(this.iApiResData).then(() => {
                    this.selectRowsByUseAtY();
                });

                document.querySelectorAll(".grid_tot").forEach((t) => {
                    t.innerHTML = this.iApiResData.length;
                });

                this.table.clearSort();
            } catch (error) {
                console.log(error);
            }
        },
        async NodeClick(e) {
            const CMPNY_ID = this.$route.params.cmpny_id
            document.querySelectorAll('.bg-orange').forEach(t => {
                t.classList.remove('bg-orange')
                t.classList.remove('white')
            })
            e.target.classList.add('bg-orange')
            e.target.classList.add('white')

            // 트리 노드 클릭 시 그리드3(오른쪽 테이블)도 초기화
            if (this.table3) {
                this.table3.setColumns([]);
                this.table3.setData([]);
            }

            const targetcode = e.target.dataset.code;
            const targetname = e.target.dataset.name;

            if (targetcode == "ROOT") {
                this.clickcode = ""
            } else {
                this.clickcode = targetname
            }

            if (this.grid_defval.CODE != undefined) {
                const obj = { [this.grid_defval.CODE]: targetcode, [this.grid_defval.NAME]: targetname }
                this.$store.commit('setDV', obj)
            }
            // props로 받아온 url에 시스템과 그외 구분을 위한 if
            if(this.grid_url.includes('common')){
                this.iApiRes = await axios.post(this.grid_url, { CMPNY_ID, [this.grid_getcol]: targetcode, TYPE: 'Q' })
                this.iApiResData = this.iApiRes.data;
            } else {
                this.iApiRes = await axios.get(this.grid_url, { params:{ CMPNY_ID, [this.grid_getcol]: targetcode, TYPE: 'Q' } })
                this.iApiResData = this.iApiRes.data.body;
            }

            this.table.setData(this.iApiResData).then(() => {
                this.selectRowsByUseAtY();
            });
            this.$emit('update:gridData', this.iApiResData);

            document.querySelectorAll(".grid_tot").forEach((t) => {
                t.innerHTML = this.iApiResData.length;
            });
            // grid_getcol에 해당하는 값을 selectDept 이벤트로 emit
            this.$emit('selectDept', { [this.grid_getcol]: targetcode });
            if (this.table.getData().length === 0) { //데이터 조회시 데이터가 없으면 오류 메시지 출력
                this.$toast.error("조회된 데이터가 없습니다.")
            }
        },
        async SAVE() {
            var userinfo = JSON.parse(sessionStorage.getItem("userInfo"));
            let isValid = true;
            let isRowValid = true;

            let saveDatas = this.table.getSelectedRows();
            if (saveDatas.length === 0) {
                this.$toast.info('저장할 행을 선택해주세요');
                return;
            }

            for (const row of saveDatas) {
                if (row.validate().length > 0) {
                    isRowValid = false;
                    break;
                }
            }

            if (!isRowValid) {
                this.$toast.error('검증 오류');
                return;
            }

            const Arr = saveDatas.map(row => this.grid_pk.map(p => row.getData()[p]).join(''));
            const set = new Set(Arr);

            if (Arr.length !== set.size) {
                this.$toast.error('중복된 값이 존재합니다.');
                return;
            }

            if (confirm('저장 하시겠습니까?')) {
                console.log("")
            } else {
                return;
            }

            for (const row of saveDatas) {
                const param = row.getData();
                param.TYPE = 'U';

                if (param.STAT === 'I') {
                    try {
                        param.CMPNY_ID = this.$route.params.cmpny_id
                        const res = await axios.post(this.grid_url, { ...param, REGISTER_ID: userinfo.emplyr_id });
                        if (res.data[0].CNT > 0) {
                            isValid = false;
                        }
                    } catch (error) {
                        console.log(error);
                    }
                }
            }

            if (isValid) {
                let cnt = 0;
                for (const row of saveDatas) {
                    const param = row.getData();
                    param.TYPE = 'S';

                    try {
                        const res = await axios.post(this.grid_url, { CMPNY_ID: this.$route.params.cmpny_id, REGISTER_ID: userinfo.emplyr_id, ...param });
                        cnt++;
                        console.log(res.data);
                        this.table.deselectRow();
                        if (row.getElement()) {
                            row.getElement().style.color = "black";
                        }
                        document.querySelector("#treeSearch").value = ""
                        this.initTree("")
                    } catch (error) {
                        console.log(error);
                        this.$toast.error('저장 실패');
                    }
                }

                if (cnt === saveDatas.length) {
                    if (typeof this.$store.state.BC.DT != "string") {
                        this.$toast.success('저장 완료');
                    }
                }
            } else {
                this.$toast.error('검증 실패');
            }
        },
        async DELETE() {
            let deleteDatas = this.table.getSelectedRows();

            if (deleteDatas.length === 0) {
                this.$toast.info('삭제할 행을 선택해주세요');
                return;
            }
            if (confirm('삭제 하시겠습니까?')) {
                console.log("")
            } else {
                return;
            }

            deleteDatas.map(async (row) => {
                this.table.deleteRow(row);
                const param = row.getData();
                param.TYPE = 'D';

                try {
                    const response = await axios.post(this.grid_url, { ...param, CMPNY_ID: this.$route.params.cmpny_id, });
                    document.querySelector("#treeSearch").value = ""
                    this.initTree("")
                    return response;
                } catch (error) {
                    console.log(error);
                    throw error;
                }
            });

            this.$toast.success('삭제 완료');
        },
        treeSearch() {
            const search = document.querySelector("#treeSearch").value;
            this.initTree(search)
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
                const tit = `${this.grid_title}_${getCurrentDateTime()}`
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
        }
    }
}
</script>