<template>
    <div class="grid-tit">
        <div class="tit">
            <h3>{{ popup_grid_title }}</h3>
            <p class="total-txt">
                <span>총</span>
                <span class="grid_tot" :data-tot="popup_grid_id">0</span>
                <span>건</span>
            </p>
        </div>
    </div>
    <div class="grid-wrap">
        <div class="IUJM" :id="popup_grid_id"></div>
    </div>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'

export default {
    props: {
        popup_grid_id: {  //그리드 id
            default: () => ''
        },
        popup_grid_columns: { //그리드 컬럼
            default: () => []
        },
        popup_grid_size: { //그리드 높이, 넓이
            default: () => ''
        },
        popup_grid_url: { //api url
            default: () => ''
        },
        popup_grid_title: {
            default: () => ''
        }
    },
    mounted() {
        this.initializeTable();

        this.table.on("rowAdded", function (row) {
            row.toggleSelect()
        });

        this.table.on("cellEdited", function (cell) {
            var curcell = cell.getValue();
            var cellOldValue = cell.getOldValue();
            if (cellOldValue == undefined) {
                return false
            }
            if (curcell != null || curcell != "") {
                if (cell.getColumn().getDefinition().editor == "tickCross" ||
                    cell.getColumn().getDefinition().editor == "list" ||
                    cell.getColumn().getDefinition().editor == "number") {
                    if (curcell != cellOldValue) {
                        var checkrow = cell.getRow()
                        checkrow.select()
                    }
                    return
                }

                curcell = curcell.replace(' ', '')
                cellOldValue = cellOldValue.replace(' ', '')
                if (curcell != cellOldValue && curcell.length != cellOldValue.length) {
                    var row = cell.getRow();
                    row.select()
                }
            }
        });
    },
    watch: {
        '$store.state.PBC': {
            handler() {
                const TYPE = this.$store.state.PBC.TYPE
                if (TYPE == "Q") {
                    this.SEARCH();
                } else if (TYPE == 'S') {
                    this.$store.commit('setPopupData', this.table.getSelectedRows());
                    this.$store.commit('setPC', new Date());
                }
            }
        },
        '$store.state.FM': {
            handler() {
                this.$store.state.FM.forEach(d => {
                    this.table.getColumns().forEach(c => {
                        if (c.getField() == d.column) {
                            if (c.getDefinition().frozen) {
                                this.table.updateColumnDefinition(d.column, { frozen: false })
                                this.table.updateColumnDefinition(d.column, {
                                    formatterParams: d.value,
                                    editorParams: { values: d.value },
                                    frozen: true,
                                })
                            } else {
                                this.table.updateColumnDefinition(d.column, {
                                    formatterParams: d.value,
                                    editorParams: { values: d.value },
                                })
                            }
                        }
                    })
                })
            }
        },
    },
    methods: {
        initializeTable() { // Grid init
            this.table = new Tabulator('#' + this.popup_grid_id, {
                index: "G_INDEX",
                validationMode: "highlight",
                columns: this.popup_grid_columns,
                columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
                width: this.popup_grid_size.width,
                layout: 'fitColumns',
                rowFormatter: function (row) {
                    var data = row.getData();
                    if (data.STAT == 'I') {
                        row.getElement().style.color = "blue";
                    }
                },
            })
        },
        async SEARCH() {
            const CMPNY_ID = this.$route.params.cmpny_id;

            try {
                const res = await axios.post(this.popup_grid_url, { ...this.$store.state.searchData, TYPE: 'Q', CMPNY_ID });
                this.table.setData(res.data);

                document.querySelectorAll(".grid_tot").forEach((t) => {
                    if(t.dataset.tot === this.popup_grid_id){
                        t.innerHTML = res.data.length;
                    }
                });

                this.table.clearSort();
            } catch (error) {
                console.log(error);
            }
        },
    }
}
</script>
