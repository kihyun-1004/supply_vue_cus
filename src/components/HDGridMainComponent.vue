<template>
    <template v-if="is_row">
        <div class="section-wrap">
            <div class="row" v-for="grid in detail_grids" :key="grid">
                <section :class="`${g.ver}`" v-for="g in grid" :key="g">
                    <div class="grid-tit">
                        <div class="tit">
                            <h3>{{ g.grid_title }}</h3>
                            <!-- <p class="total-txt">
                                <span>총</span>
                                <span class="grid_tot" :data-tot="g.grid_id">0</span>
                                <span>건</span>
                            </p> -->
                            <p class="total-txt">
                                <!-- <span class="today-date" :data-date="g.grid_id"></span> -->
                                 <span class="today-date">{{ g.grid_date }}</span>
                            </p>
                        </div>
                    </div>
                    <div class="grid-wrap" style="height: 145px; overflow-y: auto;">
                        <div :class="`${g.grid_id} ${g.hor}`" :id="g.grid_id" @click="tableClick"
                            :data-title="g.grid_title" :data-sn="g.sn">
                        </div>
                    </div>
                </section>
            </div>
        </div>
    </template>
    <template v-else>
        <div class="section-wrap row">
            <template v-for="(grid) in detail_grids" :key="grid">
                <template v-if="grid.length > 1">
                    <div class="col" :style="`width: ${100 / detail_grids.length}%;`">
                        <section :class="`${g.ver}`" v-for="g in grid" :key="g">
                            <div class="grid-tit">
                                <div class="tit">
                                    <h3>{{ g.grid_title }}</h3>
                                    <!-- <p class="total-txt">
                                        <span>총</span>
                                        <span class="grid_tot" :data-tot="g.grid_id">0</span>
                                        <span>건</span>
                                    </p> -->
                                    <p class="total-txt">
                                        <!-- <span class="today-date" :data-date="g.grid_id"></span> -->
                                         <span class="today-date">{{ g.grid_date }}</span>
                                    </p>
                                </div>
                            </div>
                            <div class="grid-wrap" style="height: 240px; overflow-y: auto;">
                                <div :class="`${g.grid_id} ${g.hor}`" :id="g.grid_id" @click="tableClick"
                                    :data-title="g.grid_title" :data-sn="g.sn">
                                </div>
                            </div>
                        </section>
                    </div>
                </template>
                <template v-else>
                    <section :class="`${g.ver}`" v-for="g in grid" :key="g">
                        <div class="grid-tit">
                            <div class="tit">
                                <h3>{{ g.grid_title }}</h3>
                                <!-- <p class="total-txt">
                                    <span>총</span>
                                    <span class="grid_tot" :data-tot="g.grid_id">0</span>
                                    <span>건</span>
                                </p> -->
                                <p class="total-txt">
                                    <!-- <span class="today-date" :data-date="g.grid_id"></span> -->
                                     <span class="today-date">{{ g.grid_date }}</span>
                                </p>
                            </div>
                        </div>
                        <div class="grid-wrap" style="height: 240px; overflow-y: auto;">
                            <div :class="`${g.grid_id} ${g.hor}`" :id="g.grid_id" @click="tableClick"
                                :data-title="g.grid_title" :data-sn="g.sn">
                            </div>
                        </div>
                    </section>
                </template>
            </template>
        </div>
    </template>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'
import { getCurrentDateTime } from '@/assets/js/common.js';

export default {
    props: {
        detail_grids: {
            default: () => [] //그리드 정보
        },
        menu_id: {
            type: String,
            required: false,
            default: ''
            //default: () => '' //메뉴ID
        },
        is_row: {
            default: () => false //그리드 가로배치 여부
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
                }
            }
        },
        '$store.state.FM': {
            handler() {
                this.$store.state.FM.forEach(d => {
                    this.detail_grids.forEach((grid) => {
                        grid.forEach(g => {
                            const table = Tabulator.findTable('#' + g.grid_id)[0];
                            table.getColumns().forEach(c => {
                                if (c.getField() == d.column) {
                                    table.updateColumnDefinition(d.column, {
                                        formatterParams: d.value,
                                        editorParams: {
                                            values: d.value
                                        },
                                    })
                                }
                            })
                        })
                    })
                })
            }
        },
        // '$store.state.POC': {
        //     handler() {
        //         if (this.grid_id1 == this.$store.state.FG.focus) {
        //             if (this.$store.state.popupData.length > 0) {
        //                 var G_INDEX = this.count--;
        //                 this.$store.state.popupData.forEach(r => {
        //                     const BV = { G_INDEX: G_INDEX, CMPNY_ID: this.$route.params.cmpny_id };
        //                     this.table1.addData([{ ...BV, ...r.getData(), STAT: 'I', }], true, 1);
        //                 })
        //                 this.$store.commit('setPopupData', [])
        //             } else {
        //                 this.$store.commit('setPopupData', this.table.getSelectedRows())
        //                 this.$store.commit('setPC', new Date())
        //             }
        //         }
        //     }
        // }
    },
    mounted() {
        // const todayStr = this.getTodayString();
        // document.querySelectorAll('.today-date').forEach(el => {
        //   el.textContent = `기준일자 : ${todayStr}`;
        // });
        
        this.detail_grids.forEach((grid) => {
            grid.forEach((g, i) => {
                this['table' + (i + 1)] = new Tabulator('#' + g.grid_id, {
                    index: "G_INDEX",
                    validationMode: "highlight",
                    columns: g.grid_columns,
                    columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
                    //width: g.grid_size.width,
                    height: 240,
                    width: g.grid_size && g.grid_size.width ? g.grid_soze.width : '100%',
                    layout: 'fitColumns',
                    rowFormatter: function (row) {
                        var data = row.getData();
                        if (data.STAT == 'I') {
                            row.getElement().style.color = "blue";
                        }
                    },
                });
            })
        });

        // 초기 포커스 설정 (첫 번째 그리드의 첫 번째 테이블)
        if (this.detail_grids.length > 0 && this.detail_grids[0].length > 0) {
            const firstGrid = this.detail_grids[0][0];
            this.$store.dispatch('updateFG', firstGrid.grid_id);
            this.$store.state.FG.title = firstGrid.grid_title;
        }

        this.detail_grids.forEach(grid => {
            grid.forEach(g => {
                this.$store.state.DV[g.sn] = Object.assign({}, this.$store.state.DV[g.sn], g.grid_defval);
                //해당 아이디를 같는 table 찾기
                let Table = Tabulator.findTable('#' + g.grid_id)[0];
                Table.on("rowClick", (e, row) => {
                    row.getElement().parentNode.querySelectorAll('.orange').forEach(d => { d.classList.remove('orange') });
                    row.getElement().classList.add('orange');
                    this.tableRowCLick(row.getData(), g.sn);
                    this.detail_grids.forEach(grid1 => {
                        grid1.forEach(g1 => {
                            if (g.sn == (g1.sn - 1)) {
                                var objArray = [];
                                if (g1.grid_getcol != undefined) {
                                    for (var i = 0; i < g1.grid_getcol.length; i++) {
                                        objArray.push({ [g1.grid_getcol[i]]: row.getData()[g1.grid_getcol[i]] });
                                    }
                                    this.$store.state.DV[g1.sn] = Object.assign({}, ...Object.values(objArray), g1.grid_defval);
                                }
                            }
                        })
                    });
                    console.log(this.$store.state.DV);
                });
                Table.on("rowAdded", (row) => {
                    row.toggleSelect();
                });
                Table.on("cellEdited", (cell) => {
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
            });
        });
    },
    data() {
        return {
            count1: -1,
            iApiRes: '',
            iApiResData: ''
        }
    },
    methods: {
        getTodayString() {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            return `${yyyy}-${mm}-${dd}`;
        },
        tableClick(e) {
            const val = this.findParentWithClass(e.target)
            this.$store.dispatch('updateFG', val.id);
            this.$store.state.FG.title = val.title;
        },
        findParentWithClass(element) {
            let array = [];
            this.detail_grids.forEach(grid => {
                grid.forEach(g => {
                    array.push(g.grid_id)
                })
            })
            while (element) {
                if (array.includes(element.id)) {
                    return { id: element.id, title: element.dataset.title }
                }
                element = element.parentElement;
            }
            return null;
        },
        gridRowAdd() {
            const id = '#' + this.$store.state.FG.focus;
            const sn = document.querySelector(id).dataset.sn;
            let table = Tabulator.findTable(id)[0]
            var G_INDEX = this.count1--;
            const BV = { G_INDEX: G_INDEX, STAT: 'I', CMPNY_ID: this.$route.params.cmpny_id };
            const DV = this.$store.state.DV[sn];
            table.addData([{ ...BV, ...DV }], true, 1);
        },
        async SEARCH() {
  try {
    await this.$nextTick();

    for (const grid of this.detail_grids) {
      for (const g of grid) {
        let table = null;
        let attempts = 0;
        const maxAttempts = 10;

        while (!table && attempts < maxAttempts) {
          const tables = Tabulator.findTable('#' + g.grid_id);
          if (tables && tables.length > 0) {
            table = tables[0];
          } else {
            await new Promise(resolve => setTimeout(resolve, 100));
            attempts++;
          }
        }

        if (!table) {
          console.warn(`Table ${g.grid_id} not found after ${maxAttempts} attempts`);
          continue;
        }

        const searchParams = this.menu_id && this.$store.state.searchData[this.menu_id]
          ? { ...this.$store.state.searchData[this.menu_id] }
          : {};

        const response = await axios.get(g.grid_url, {
          params: { ...searchParams, TYPE: 'Q', CMPNY_ID: this.$route.params.cmpny_id }
        });

        const resultData = response.data.body || [];

        // ▶︎ 5개 행으로 고정
        let paddedData = resultData;
        if (resultData.length < 3) {
          const neededRows = 3 - resultData.length;
          const defaultRows = g.grid_defval.slice(0, neededRows);
          paddedData = [...resultData, ...defaultRows];
        }

        // 테이블에 데이터 적용
        table.setData(paddedData);
        // table.setData(resultData);
        table.clearSort();

        document.querySelectorAll(".grid_tot").forEach((t) => {
          if (t.dataset.tot === g.grid_id) {
            t.innerHTML = resultData.length;
          }
        });

        if (resultData.length === 0) {
          //this.$toast.error(`${g.grid_title} 조회된 데이터가 없습니다.`);
        }
      }
    }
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
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0];

            this.detail_grids.forEach(grid => {
                grid.forEach(g => {
                    if (this.$store.state.FG.focus == g.grid_id) {
                        saveDatas = table.getSelectedRows();
                        savePks = g.grid_pk;
                        saveurl = g.grid_url;
                        return;
                    }
                })
            })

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
                        console.log(res);
                        table.deselectRow();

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
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0];

            this.detail_grids.forEach(grid => {
                grid.forEach(g => {
                    if (this.$store.state.FG.focus == g.grid_id) {
                        deleteDatas = table.getSelectedRows();
                        deleteurl = g.grid_url;
                        return;
                    }
                })
            })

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
                table.deleteRow(row);
                const param = row.getData();
                param.TYPE = 'D';

                try {
                    const response = await axios.post(deleteurl, { ...param, CMPNY_ID: this.$route.params.cmpny_id, });
                    return response;
                } catch (error) {
                    console.log(error);
                }
            });

            try {
                if (typeof this.$store.state.BC.DT != "string") {
                    this.$toast.success('삭제 완료');
                    // table.setData([])
                }
                this.$store.commit("setOK", new Date());
            } catch (error) {
                this.$toast.error('삭제 실패');
            }

        },
        async tableRowCLick(cParam, sn) {
            cParam.CMPNY_ID = this.$route.params.cmpny_id;
            this.detail_grids.forEach(async (grid) => {
                grid.forEach(async g => {
                    if (g.sn == (sn + 1)) {
                        let Table = Tabulator.findTable('#' + g.grid_id)[0];
                        let SubiApiRes;
                        let SubiApiResData;

                        if (g.grid_url.includes('common')) {
                            SubiApiRes = await axios.post(g.grid_url, { ...cParam, TYPE: "Q2" });
                            SubiApiResData = SubiApiRes.data;
                        } else {
                            SubiApiRes = await axios.get(g.grid_url, { params: { ...cParam, TYPE: "Q2" } });
                            SubiApiResData = SubiApiRes.data.body;
                        }

                        let paddedSubData = SubiApiResData;
                        if (SubiApiResData.length < 3) {
                          const neededRows = 3 - SubiApiResData.length;
                          const defaultRows = g.grid_defval.slice(0, neededRows);
                          paddedSubData = [...SubiApiResData, ...defaultRows];
                        }
                        
                        Table.setData(paddedSubData);
                        // Table.setData(SubiApiResData);

                        document.querySelectorAll(".grid_tot").forEach((t) => {
                            console.log(t.dataset.tot);
                            console.log(g.grid_id);
                            if (t.dataset.tot == g.grid_id) {
                                t.innerHTML = SubiApiResData.length;
                            }
                        })
                    }
                })
            })

        },
        ed() {
            let table = Tabulator.findTable('#' + this.$store.state.FG.focus)[0] //focus에 맞춰진 테이블 정보 가져오기
            console.log(this.$store.state.FG.focus);
            const cols = []
            table.getColumns().forEach((f, i) => {
                const def = f.getDefinition();
                if (def.field &&
                    def.title != undefined &&
                    def.title != 'STAT' &&
                    def.title != 'INDEX' &&
                    def.visible !== false) {
                    const col = { field: def.field, title: def.title, idx: i }
                    cols.push(col)
                }
            })

            if (table.getData().length > 0) {
                const tit = `${this.$store.state.FG.title}_${getCurrentDateTime()}`
                axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.CommonFileServicePort + "/generateExcel", { data: table.getData(), cols }, {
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
            } else {
                this.$toast.error("조회된 데이터가 없습니다.")
            }
        }
    },
}
</script>