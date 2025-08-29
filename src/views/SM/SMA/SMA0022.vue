<template>
    <div class="contents-wrap">
        <div class="page-common">
            <div class="left">
                <h1 class="pagetitle-box">
                    <a href="#" title="즐겨찾기" class="bookmark"></a>
                    프로그램 관리
                </h1>
                <ul class="navi-box">
                    <li><a href="#" title="홈">홈</a></li>
                    <li><a href="#" title="사용자권한관리">사용자권한관리</a></li>
                    <li><a href="#" title="프로그램관리">프로그램관리</a></li>
                </ul>
            </div>
            <div class="right">
                <div class="pagebutton-box">
                    <ul>
                        <ButtonComponent :menu_id="menu_id" />
                    </ul>
                </div>
            </div>
        </div>
        <div class="page-contents">
            <div class="search-wrap">
                <section class="search-box">
                </section>
            </div>
            <TreeGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_pk="grid_pk"
                               :grid_url="grid_url" :grid_title="grid_title" :menu_id="menu_id" :grid_getcol="grid_getcol"
                               :grid_defval="grid_defval" :tree_title="treelist_title" :tree_url="tree_url" :area_size="area_size"
                               :tree_searchcol="tree_searchcol"/>
        </div>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import TreeGridComponent from '@/components/TreeGridComponent.vue';
import * as commonjs from '@/assets/js/common.js';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
    components: {
        ButtonComponent,
        TreeGridComponent
    },
    mounted() {
        this.setGridFocus()
        this.setComm();
    },
    data() {
        return {
            grid_defval:{CODE:'UPPER_MENU_ID', NAME:'UPPER_MENU_ID_NM'},
            grid_getcol:'MENU_ID',
            tree_searchcol: 'MENU_NM',
            menu_id: "SMA0020",
            area_size: 'wp30',
            treeData: [],
            treelist_title: '프로그램 목록',
            tree_url: "http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/common/SMA0020",
            //Tree List
            grid_id: 'table1of1',
            g_array: [
                { field: 'row', width: '6px', formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen: true },
                { title: 'STAT', field: 'STAT', visible: false, frozen: true },
                { title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true },
                {
                    title: '메뉴ID', width: '12px', field: 'MENU_ID', editor: 'input', editable: gridcol.reteditable, validator: this.setPagevali,
                    hozAlign: 'center', frozen: true
                },
                { title: '메뉴명', width: '20px', field: 'MENU_NM', editor: 'input', hozAlign: 'left', frozen: true, validator: this.setPagevali },
                {
                    title: '상위메뉴ID', width: '10px', field: 'UPPER_MENU_ID', editor: 'input', editable: false, hozAlign: 'center',
                    validator: this.setPagevali
                },
                {
                    title: '상위메뉴명', width: '20px', field: 'UPPER_MENU_ID_NM', editor: 'input', editable: false, hozAlign: 'left',
                    validator: this.setPagevali
                },
                { title: '화면경로', width: '25px', field: 'SCRIN_COURS', editor: 'input', hozAlign: 'left', validator: this.setPagevali },
                {
                    title: '순번', width: '10px', field: 'SN', editor: 'input', hozAlign: 'right', validator: this.setPagevali,
                    cellEdited: gridcol.NumberCheck
                },
                {
                    title: '구분', width: '10px', field: 'MENU_SE', editor: "list", hozAlign: 'center', validator: this.setPagevali,
                    formatter: gridcol.showcboText,
                },
                {
                    title: '사용여부', width: '10px', field: 'USE_AT', editor: "list", hozAlign: 'center', formatter: gridcol.showcboText,
                },
                {
                    title: '조회', width: '9px', field: 'SELECT_AT', editor: 'tickCross', formatter: 'tickCross', hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '신규', width: '9px', field: 'NEW_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '저장', width: '9px', field: 'STRE_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '수정', width: '9px', field: 'UPDT_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '삭제', width: '9px', field: 'DELETE_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '엑셀 업로드', width: '10px', field: 'EXCEL_UPLOAD_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '엑셀 다운', width: '10px', field: 'EXCEL_DWLD_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '출력', width: '9px', field: 'PRNTING_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '기타1', width: '9px', field: 'ETC01_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '기타2', width: '9px', field: 'ETC02_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
                {
                    title: '기타3', width: '9px', field: 'ETC03_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', editable: gridcol.tickCheck
                },
            ],
            grid_size: { width: '500px' },
            grid_url: 'http://'+this.$store.state.Hostname+':'+this.$store.state.SupplyGatewayPort+'/common/SMA0020',
            grid_title: '프로그램 리스트',
            grid_pk: ['MENU_ID'],
        }
    },
    methods: {
        setGridFocus() {
            this.$store.dispatch('updateFG', this.grid_id);
        },
        async setComm() {
            const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT", "MENU_SE"])
            return new Promise((resolve) => {
                resolve(retdata)
                this.$store.commit("setFM", retdata)
            })
        },
        setPagevali(cell) {
            if (cell.getRow().getData().STAT == "I") {
                if (cell.getRow().getData().MENU_SE == "M") {
                    if (cell.getColumn().getField() == "MENU_ID" || cell.getColumn().getField() == "MENU_NM" ||
                        cell.getColumn().getField() == "SN") {
                        if (cell.getValue() == undefined || cell.getValue() == null) {
                            return false
                        }
                        else {
                            return true
                        }
                    }
                    else {
                        return true
                    }
                }
                else if (cell.getRow().getData().MENU_SE == "P") {
                    if (cell.getColumn().getField() == "MENU_ID" || cell.getColumn().getField() == "MENU_NM" ||
                        cell.getColumn().getField() == "UPPER_MENU_ID" || cell.getColumn().getField() == "SCRIN_ID" ||
                        cell.getColumn().getField() == "SCRIN_COURS" || cell.getColumn().getField() == "USE_AT" ||
                        cell.getColumn().getField() == "SN") {
                        if (cell.getValue() == undefined || cell.getValue() == null) {
                            return false
                        }
                        else {
                            return true
                        }

                    } else {
                        return true
                    }
                }
                else {
                    return false
                }
            } else {
                return true
            }
        },
        
    },
}
</script>