<template>
    <div class="section-wrap">
        <div class="row row-1">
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
                    <div :class="grid_id1" :id="grid_id1" @click="tableClick" :data-title="grid_title1">
                    </div>
                </div>
            </section>
        </div>
        <div class="row row-2">
            <template v-for="(grid, index) in detail_grids" :key="index">
                <section :class="grid.area_size">
                    <div class="grid-tit">
                        <div class="tit">
                            <h3>{{ grid.grid_title }}</h3>
                            <p class="total-txt">
                                <span>총</span>
                                <span class="grid_tot" :data-tot="grid.grid_id">0</span>
                                <span>건</span>
                            </p>
                        </div>
                    </div>
                    <div class="grid-wrap">
                        <div :class="grid.grid_id" :id="grid.grid_id" @click="tableClick" :data-title="grid.grid_title">
                        </div>
                    </div>
                </section>
            </template>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'

export default {
    props: {
        //////////// 그리드1 ////////////
        area_size1: { // 그리드1영역 넓이
            default: () => ''
        },
        grid_columns1: { //그리드 컬럼
            default: () => []
        },
        grid_defval1:{ // mastergrid에 행 추가시, 기본으로 넣을 값
            default: () => {}
        },
        grid_id1: {  //그리드 id
            default: () => ''
        },
        grid_pk1: { //데이터 저장 시, 검증해야 하는 컬럼
            default: () => []
        },
        grid_size1: { //그리드 넓이
            default: () => ''
        },
        grid_title1: { //그리드 title
            default: () => ''
        },
        grid_url1: { //api url
            default: () => ''
        },
        detail_grids: {
            default: () => []
        },
        ///////////////////////////////// 
        ///////////////////////////////// 
        menu_id: {
            default: () => '' //메뉴ID
        }
    },
    watch: {
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE

                if (TYPE == "Q") {
                    this.SEARCH();
                } else if (TYPE == "A") {
                    this.gridRowAdd();
                } else if (TYPE == "S") {
                    this.SAVE();
                } else if (TYPE == "D") {
                    this.DELETE();
                } else if (TYPE == "E") {
                    this.ed();
                    // const table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0];
                    // const today = this.$luxon.DateTime.now().toFormat("yyyyMMddHHmm");

                    // if (table.element.id == this.grid_id1) {
                    //     this.table1.download("xlsx", this.grid_title1 + "_" + today + ".xlsx", { sheetName: this.grid_title1 });
                    // } else {
                    //     this.detail_grids.forEach(g => {
                    //         if (table.element.id == g.grid_id) {
                    //             table.download("xlsx", g.grid_title + "_" + today + ".xlsx", { sheetName: g.grid_title });
                    //         }
                    //     });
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
                                editorParams: {
                                    values: d.value
                                },
                            })
                        }
                    })
                    this.detail_grids.forEach((t, i) => {
                        this['table' + (i + 2)].getColumns().forEach(c => {
                            if (c.getField() == d.column) {
                                this['table' + (i + 2)].updateColumnDefinition(d.column, {
                                    formatterParams: d.value,
                                    editorParams: {
                                        values: d.value
                                    },
                                })
                            }
                        })
                    })
                })
            }
        },
        '$store.state.POC': {
            handler() {
                if (this.grid_id1 == this.$store.state.FG.focus) {
                    if (this.$store.state.popupData.length > 0) {
                        var G_INDEX = this.count--;
                        this.$store.state.popupData.forEach(r => {
                            const BV = { G_INDEX: G_INDEX, CMPNY_ID: this.$route.params.cmpny_id };
                            this.table1.addData([{ ...BV, ...r.getData(), STAT: 'I', }], true, 1);
                        })
                        this.$store.commit('setPopupData', [])
                    } else {
                        this.$store.commit('setPopupData', this.table.getSelectedRows())
                        this.$store.commit('setPC', new Date())
                    }
                }
            }
        }
    },
    mounted() {
        this.table1 = new Tabulator('#' + this.grid_id1, {
            index: "G_INDEX",
            validationMode: "highlight",
            columns: this.grid_columns1,
            width: this.grid_size1.width,
            layout: 'fitColumns',
            rowFormatter: function (row) {
                var data = row.getData();
                if (data.STAT == 'I') {
                    row.getElement().style.color = "blue";
                }
            },
        });
        this.detail_grids.forEach((t, i) => {
            this['table' + (i + 2)] = new Tabulator('#' + t.grid_id, {
                index: "G_INDEX",
                validationMode: "highlight",
                columns: t.grid_columns,
                width: t.grid_size.width,
                layout: 'fitColumns',
                rowFormatter: function (row) {
                    var data = row.getData();
                    if (data.STAT == 'I') {
                        row.getElement().style.color = "blue";
                    }
                },
            });
        })

        this.table1.on("rowClick", (e, row) => {
            row.getElement().parentNode.querySelectorAll('.orange').forEach(d => { d.classList.remove('orange') })
            row.getElement().classList.add('orange')
            this.tableRowCLick(row.getData());
            var objArray = [];
            this.detail_grids.forEach(grid => {
                if(grid.grid_getcol != undefined){
                    for(var i = 0; i < grid.grid_getcol.length; i++){
                        objArray.push({ [grid.grid_getcol[i]]: row.getData()[grid.grid_getcol[i]] });
                    }
                    this.$store.commit('setDV', Object.assign({}, ...Object.values(objArray), grid.grid_defval));
                } else {
                    console.log('null')
                }
            });
        });
        this.table1.on("rowAdded", function (row) {
            row.toggleSelect()
        });
        this.table1.on("cellEdited", function (cell) {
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

                if ((curcell != oldcell) || (curcell.length != oldcell.length)) {
                    var row = cell.getRow();
                    row.select()
                    return
                }

            }
            if (!cell.getRow().getCell("row").getValue()) {
                cell.getRow().deselect()
                cell.getRow().getCell("row").setValue(true)
                return
            }
        });
        this.detail_grids.forEach((t, i) => {
            this['table' + (i + 2)].on("rowAdded", function (row) {
                row.toggleSelect()
            });
            this['table' + (i + 2)].on("cellEdited", function (cell) {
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

                    if ((curcell != oldcell) || (curcell.length != oldcell.length)) {
                        var row = cell.getRow();
                        row.select()
                        return
                    }

                }
                if (!cell.getRow().getCell("row").getValue()) {
                    cell.getRow().deselect()
                    cell.getRow().getCell("row").setValue(true)
                    return
                }
            });
        })
    },
    data() {
        return {
            count1: -1,
            iApiRes: '',
            iApiResData: ''
        }
    },
    methods: {
        tableClick(e) {
            const val = this.findParentWithClass(e.target)
            this.$store.dispatch('updateFG', val.id);
            this.$store.state.FG.title = val.title;
        },
        findParentWithClass(element) {
            let array = [this.grid_id1]
            this.detail_grids.forEach(r => {
                array.push(r.grid_id)
            })
            while (element) {
                if (array.includes(element.id)) {
                    return { id : element.id, title : element.dataset.title}
                }
                element = element.parentElement;
            }
            return null;
        },
        gridRowAdd() {
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0] //focus에 맞춰진 테이블 정보 가져오기
            var G_INDEX = this.count1--;
            const BV = { G_INDEX: G_INDEX, STAT: 'I', CMPNY_ID: this.$route.params.cmpny_id };
            const DV = this.$store.state.DV;

            if(table.element.id == this.grid_id1){
                this.table1.addData([{...BV, ...this.grid_defval1}], true, 1);
            } else {
                console.log(DV);
                if('MJR_CODE' in DV){
                    table.addData([{...BV, ...DV}], true, 1);
                } else {
                    this.$toast.info("상세코드를 추가할 공통코드를 먼저 선택해 주세요."); return;
                }
            }
        },
        async SEARCH() {
            try {
                if (this.grid_url1.includes('common')) {
                    this.iApiRes = await axios.post(this.grid_url1, { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID: this.$route.params.cmpny_id });
                    this.iApiResData = this.iApiRes.data;
                } else {
                    this.iApiRes = await axios.get(this.grid_url1, {
                        params: { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID: this.$route.params.cmpny_id }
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

                this.detail_grids.forEach((t, i) => {
                    this['table' + (i + 2)].setData([])
                })
            } catch (error) {
                console.log(error);
            }
        },
        async SAVE() {
            var userinfo = JSON.parse(sessionStorage.getItem("userInfo"));
            let saveDatas = {}
            let savePks = []
            let saveurl = ''
            let isValid = true;
            let isRowValid = true;
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0]

            if (this.grid_id1 == this.$store.state.FG.focus) {
                saveDatas = this.table1.getSelectedRows()
                savePks = this.grid_pk1
                saveurl = this.grid_url1
            } else {
                saveDatas = table.getSelectedRows()
                this.detail_grids.forEach((t) => {
                    if (t.grid_id == this.$store.state.FG.focus) {
                        savePks = t.grid_pk
                        saveurl = t.grid_url
                        return
                    }
                })
            }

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
                this.$toast.error('검증 오류'); return;
            }

            const Arr = saveDatas.map(row => savePks.map(p => row.getData()[p]).join(''));
            const set = new Set(Arr);

            if (Arr.length !== set.size) {
                this.$toast.error('중복된 값이 존재합니다.');
                return;
            }
            if (typeof this.$store.state.BC.DT != "string") {
                if (confirm('저장 하시겠습니까?')) {
                    console.log("")
                } else {
                    return;
                }
            }
            for (const row of saveDatas) {
                const param = row.getData();
                param.TYPE = 'U';

                if (param.STAT === 'I') {
                    try {
                        param.CMPNY_ID = this.$route.params.cmpny_id
                        const res = await axios.post(saveurl, { ...param, REGISTER_ID: userinfo.emplyr_id });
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
                        const res = await axios.post(saveurl, { CMPNY_ID: this.$route.params.cmpny_id, REGISTER_ID: userinfo.emplyr_id, ...param });
                        cnt++;
                        console.log(res)
                        if (this.grid_id1 == this.$store.state.FG.focus) {
                            this.table1.deselectRow();
                        } else {
                            table.deselectRow();
                        }

                        if (row.getElement()) {
                            row.getElement().style.color = "black";
                        }
                        this.$store.commit("setOK", new Date());
                    } catch (error) {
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
            let deleteDatas = {}
            let deleteurl = ''
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0]

            if (this.grid_id1 == this.$store.state.FG.focus) {
                deleteDatas = this.table1.getSelectedRows();
                deleteurl = this.grid_url1
            } else {
                deleteDatas = table.getSelectedRows()
                this.detail_grids.forEach((t) => {
                    if (t.grid_id == this.$store.state.FG.focus) {
                        deleteurl = t.grid_url
                        return
                    }
                })
            }

            if (deleteDatas.length === 0) {
                this.$toast.info('삭제할 행을 선택해주세요');
                return;
            }
            if (typeof this.$store.state.BC.DT != "string") {
                if (this.$store.state.FG.focus == this.grid_id1) {
                    if (confirm('해당 데이터를 삭제하면 하위 데이터까지 삭제 됩니다. \n그래도 삭제 하시겠습니까?')) {
                        console.log("")
                    } else {
                        return;
                    }
                } else {
                    if (confirm('삭제 하시겠습니까?')) {
                        console.log("")
                    } else {
                        return;
                    }
                }
            }

            deleteDatas.map(async (row) => {
                if (this.grid_id1 == this.$store.state.FG.focus) {
                    this.table1.deleteRow(row);
                } else {
                    table.deleteRow(row);
                }
                const param = row.getData();
                param.TYPE = 'D';

                try {
                    const response = await axios.post(deleteurl, { ...param, CMPNY_ID: this.$route.params.cmpny_id, });
                    return response;
                } catch (error) {
                    console.log(error);
                    throw error;
                }
            });

            try {
                if (typeof this.$store.state.BC.DT != "string") {
                    this.$toast.success('삭제 완료');
                    table.setData([])
                }
                this.$store.commit("setOK", new Date());
            } catch (error) {
                this.$toast.error('삭제 실패');
            }

        },
        async tableRowCLick(cParam) {
            cParam.CMPNY_ID = this.$route.params.cmpny_id
            this.detail_grids.forEach(async (g, i) => {
                let SubiApiRes;
                let SubiApiResData;

                if (g.grid_url.includes('common')) {
                    SubiApiRes = await axios.post(g.grid_url, { ...cParam, TYPE: "Q2" });
                    SubiApiResData = SubiApiRes.data;
                } else {
                    SubiApiRes = await axios.post(g.grid_url, { params: { ...cParam, TYPE: "Q2" } });
                    SubiApiResData = SubiApiRes.data.body;
                }

                this['table' + (i + 2)].setData(SubiApiResData)

                document.querySelectorAll(".grid_tot").forEach((t) => {
                    if (t.dataset.tot == g.grid_id) {
                        t.innerHTML = SubiApiResData.length;
                    }
                })
            })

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
    },
}
</script>