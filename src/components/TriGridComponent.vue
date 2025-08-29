<template>
    <div class="section-wrap row">
        <section :class="area_size1">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ grid_title1 }}</h3>
                    <p class="total-txt">
                        <span>총</span>
                        <span class="grid_tot" :data-tot="grid_id1">0</span>
                        <span>건</span>
                    </p>
                </div>
            </div>
            <div class="grid-wrap">
                <div class="QWERTYUIOP" :id="grid_id1" @click="tableClick" :data-title="grid_title1">
                </div>
            </div>
        </section>
        <section :class="area_size2">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ grid_title2 }}</h3>
                    <p class="total-txt">
                        <span>총</span>
                        <span class="grid_tot" :data-tot="grid_id2">0</span>
                        <span>건</span>
                    </p>
                </div>
            </div>
            <div class="grid-wrap">
                <div class="ZXCVBNM" :id="grid_id2" @click="tableClick" :data-title="grid_title2">
                </div>
            </div>
        </section>
        <div class="btn-authority-wrap" :v-if="authority_At">
            <button @click="Auth_change" data-act="D" class="btn-left"></button>
            <button @click="Auth_change" data-act="S" class="btn-right"></button>
        </div>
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

export default {
    props: {
        //////////// 그리드1 ////////////
        grid_id1: {  //그리드 id
            default: () => ''
        },
        grid_columns1: { //그리드 컬럼
            default: () => []
        },
        grid_size1: { //그리드 높이, 넓이
            default: () => ''
        },
        grid_url1: { //api url
            default: () => ''
        },
        grid_title1: { //그리드 title
            default: () => ''
        },
        grid_pk1: {
            default: () => []
        },
        area_size1: { // 그리드1영역 넓이
            default: () => ''
        },
        ///////////////////////////////// 
        //////////// 그리드2 //////////// 
        grid_id2: {  //그리드 id
            default: () => ''
        },
        grid_columns2: { //그리드 컬럼
            default: () => []
        },
        grid_size2: { //그리드 높이, 넓이
            default: () => ''
        },
        grid_url2: { //api url
            default: () => ''
        },
        grid_title2: { //그리드 title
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
        /////////////////////////////////
        authority_At: {
            default: () => true
        },
        menu_id: {
            default: () => ''
        }
    },
    watch: {
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE

                if (TYPE == "Q") {
                    this.SEARCH();
                } else if (TYPE == "S") {
                    this.SAVE();
                } else if (TYPE == "D") {
                    this.DELETE();
                } else if (TYPE == "E") {
                    this.ed();
                    // const today = this.$luxon.DateTime.now().toFormat("yyyyMMddHHmm");
                    // if (this.grid_id1 == this.$store.state.FG.focus) {
                    //     this.table1.download("xlsx", this.grid_title1 + "_" + today + ".xlsx", { sheetName: this.grid_title1 });
                    // }
                    // if (this.grid_id2 == this.$store.state.FG.focus) {
                    //     this.table2.download("xlsx", this.grid_title2 + "_" + today + ".xlsx", { sheetName: this.grid_title2 });
                    // }
                    // if (this.grid_id3 == this.$store.state.FG.focus) {
                    //     this.table3.download("xlsx", this.grid_title3 + "_" + today + ".xlsx", { sheetName: this.grid_title3 });
                    // }
                }
            }
        },
        '$store.state.FM': {
            handler() {
                this.$store.state.FM.forEach(d => {
                    this.table1.getColumns().forEach(c => {
                        if (c.getField() == d.column) {
                            this.table1.updateColumnDefinition(d.column, {
                                formatterParams: d.value,
                                editorParams: { values: d.value },
                                headerFilterParams: { values: d.value },
                            })
                        }
                    }),
                        this.table2.getColumns().forEach(c => {
                            if (c.getField() == d.column) {
                                this.table2.updateColumnDefinition(d.column, {
                                    formatterParams: d.value,
                                    editorParams: { values: d.value },
                                    headerFilterParams: { values: d.value },
                                })
                            }
                        }),
                        this.table3.getColumns().forEach(c => {
                            if (c.getField() == d.column) {
                                this.table3.updateColumnDefinition(d.column, {
                                    formatterParams: d.value,
                                    editorParams: { values: d.value },
                                    headerFilterParams: { values: d.value },
                                })
                            }
                        })
                })
            }
        },
    },
    data(){
        return{
            iApiRes:'',
            iApiResData:'',
        }
    },
    mounted() {
        this.table1 = new Tabulator('#' + this.grid_id1, {
            index: "G_INDEX",
            validationMode: "highlight",
            columns: this.grid_columns1,
            columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
            width: this.grid_size1.width,
            layout: 'fitColumns',
            rowFormatter: function (row) {
                var data = row.getData();
                if (data.STAT == 'I') {
                    row.getElement().style.color = "blue";
                }
            },
        });
        this.table2 = new Tabulator('#' + this.grid_id2, {
            index: "G_INDEX",
            validationMode: "highlight",
            columns: this.grid_columns2,
            columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
            width: this.grid_size2.width,
            layout: 'fitColumns',
            rowFormatter: function (row) {
                var data = row.getData();
                if (data.STAT == 'I') {
                    row.getElement().style.color = "blue";
                }
            },
        });
        this.table3 = new Tabulator('#' + this.grid_id3, {
            index: "G_INDEX",
            validationMode: "highlight",
            columns: this.grid_columns3,
            columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
            width: this.grid_size3.width,
            layout: 'fitColumns',
            rowFormatter: function (row) {
                var data = row.getData();
                if (data.STAT == 'I') {
                    row.getElement().style.color = "blue";
                }
            },
        });
        this.table1.on("rowClick", (e, row) => {
            row.getElement().parentNode.querySelectorAll('.orange').forEach(d => { d.classList.remove('orange') })
            row.getElement().classList.add('orange')

            if (this.findParentWithClass(e.target).id == this.grid_id1) {
                let kParam = {}
                row.getTable().getColumns().forEach((c) => {
                    if (c.getDefinition().rowHandle) {
                        kParam = { ...kParam, [c.getField()]: row.getData()[c.getField()].replace(`\r\n`, "") }
                    }
                })
                console.log(kParam)
                const kArr = Object.keys(kParam);
                this.tableRowClick(kArr, kParam);
                this.$store.commit("setRN", row.getData().G_INDEX - 1);
            }
        });
        this.table3.on("cellEdited", function (cell) {
            var curcell = cell.getValue();
            var oldcell = cell.getOldValue();
            console.log(curcell == oldcell)
            if (oldcell == undefined && curcell == '') {
                return
            } else if (oldcell == undefined) {
                oldcell = ''
            }
            if (cell.getColumn().getDefinition().editor == 'number' && cell.getRow().getCell("row").getValue()) {
                cell.getRow().select()
                return
            }
            else if (cell.getColumn().getDefinition().editor == 'number' && !cell.getRow().getCell("row").getValue()) {
                cell.getRow().deselect()
                return
            }
            if (curcell != null || curcell != "") {
                if (cell.getColumn().getDefinition().editor == "tickCross" ||
                    cell.getColumn().getDefinition().editor == "list" ||
                    cell.getColumn().getDefinition().editor == "number") {
                    if (curcell != oldcell) {
                        cell.getRow().select()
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
                if ((curcell != oldcell) || (curcell.length != oldcell.length)) {
                    var row = cell.getRow();
                    row.select()
                    return
                }
            }
        });
    },
    methods: {
        tableClick(e) {
            const val = this.findParentWithClass(e.target)
            this.$store.dispatch('updateFG', val.id);
            this.$store.state.FG.title = val.title;
        },
        findParentWithClass(element) {
            while (element) {
                if (element.classList.contains('QWERTYUIOP')) {
                    return { id : element.id, title : element.dataset.title};
                } else if (element.classList.contains('ZXCVBNM')) {
                    return { id : element.id, title : element.dataset.title};
                } else if (element.classList.contains('ASDFGHJKL')) {
                    return { id : element.id, title : element.dataset.title};
                }
                element = element.parentElement;
            }
            return null;
        },
        async SEARCH() {
            try {
                if(this.grid_url1.includes('common')){
                    this.iApiRes = await axios.post(this.grid_url1, { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID: this.$route.params.cmpny_id, });
                    this.iApiResData = this.iApiRes.data;
                } else {
                    this.iApiRes = await axios.get(this.grid_url1, { 
                        params:{ ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID: this.$route.params.cmpny_id, }
                    });
                    this.iApiResData = this.iApiRes.data.body;
                }
                
                this.table1.setData(this.iApiResData);
                this.table1.clearSort();
                document.querySelectorAll(".grid_tot").forEach((t) => {
                    if (t.dataset.tot === this.grid_id1) {
                        t.innerHTML = this.iApiResData.length;
                    }
                });
                this.$store.dispatch("updateFG", this.grid_id1)
                this.table2.setData([])
                this.table3.setData([])
            } catch (error) {
                console.log(error);
            }
        },
        async SAVE() {
            var userinfo = JSON.parse(sessionStorage.getItem("userInfo"));
            let saveDatas = {}

            saveDatas = this.table3.getSelectedRows();
            if (saveDatas.length === 0) {
                this.$toast.info('저장할 행을 선택해주세요');
                return;
            }
            let cnt = 0
            saveDatas.forEach(async (row) => {
                const param = row.getData();
                param.TYPE = 'S';
                try {
                    const res = await axios.post(this.grid_url3, { CMPNY_ID: this.$route.params.cmpny_id, REGISTER_ID: userinfo.emplyr_id, ...param });

                    console.log(res.data);
                    this.table3.deselectRow();
                    this.table1.rowManager.activeRows[this.$store.state.RN].getElement().click()
                    cnt++
                } catch (error) {
                    console.log(error)
                }
            })
            setTimeout(() => {
                if (cnt == saveDatas.length) {
                    this.$toast.success('저장 성공')
                } else {
                    this.$toast.error('저장 실패')
                }
            }, 300)
        },

        async tableRowClick(kArr, kParam) {
            let Y = [];
            let N = [];

            if(this.grid_url1.includes('common')){
                this.iApiRes = await axios.post(this.grid_url1, { CMPNY_ID: this.$route.params.cmpny_id, TYPE: "Q2", ...kParam });
                this.iApiResData = this.iApiRes.data;
            } else {
                this.iApiRes = await axios.get(this.grid_url1, { params:{ CMPNY_ID: this.$route.params.cmpny_id, TYPE: "Q2", ...kParam } });
                this.iApiResData = this.iApiRes.data.body;
            }

            this.iApiResData.forEach((r) => {
                kArr.forEach((k) => {
                    if (r[k] == kParam[k]) {
                        Y.push(r)
                    }
                    else if (r[k] == undefined || r[k] == null) {
                        r[k] = kParam[k];
                        N.push(r)
                    }
                })
            });
            this.table2.setData(N)
            this.table3.setData(Y)
            document.querySelectorAll(".grid_tot").forEach((t) => {
                if (t.dataset.tot == this.grid_id2) {
                    t.innerHTML = N.length;
                }
                if (t.dataset.tot == this.grid_id3) {
                    t.innerHTML = Y.length;
                }
            })
            this.$store.commit("setRC", new Date());
        },
        async Auth_change(e) {
            const act = e.target.dataset.act;
            const REGISTER_ID = JSON.parse(sessionStorage.getItem('userInfo')).emplyr_id
            const CMPNY_ID = this.$route.params.cmpny_id

            if (act == "D") {
                let deleteDatas = this.table3.getSelectedRows()
                if (deleteDatas.length == 0) {
                    this.$toast.info('삭제할 행을 선택해주세요');
                    return;
                }
                deleteDatas.forEach(async (row) => {
                    const param = row.getData();
                    param.TYPE = 'D';

                    try {
                        const response = await axios.post(this.grid_url3, { ...param, CMPNY_ID, REGISTER_ID });
                        this.table1.rowManager.activeRows[this.$store.state.RN].getElement().click()
                        return response;
                    } catch (error) {
                        console.log(error);
                        throw error;
                    }
                });
            } else {
                let saveDatas = this.table2.getSelectedRows()
                if (saveDatas.length == 0) {
                    this.$toast.info('저장할 행을 선택해주세요');
                    return;
                }

                saveDatas.forEach(async (row) => {
                    const param = row.getData();
                    param.TYPE = 'S';

                    try {
                        const response = await axios.post(this.grid_url3, { ...param, CMPNY_ID, REGISTER_ID });
                        this.table1.rowManager.activeRows[this.$store.state.RN].getElement().click()
                        return response;
                    } catch (error) {
                        console.log(error);
                        throw error;
                    }
                })
            }
        },
        ed(){
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0] //focus에 맞춰진 테이블 정보 가져오기

            const cols = []
            table.getColumns().forEach((f, i) => {
                const def = f.getDefinition();
                if(def.title != undefined && def.title != "STAT" && def.title != "INDEX"){
                    const col = {field:def.field, title:def.title, idx: i}
                    cols.push(col)
                }
            })

            if(table.getData().length > 0){
                const tit = this.$store.state.FG.title;
                axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.CommonFileServicePort + "/generateExcel", {data:table.getData(), cols}, {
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