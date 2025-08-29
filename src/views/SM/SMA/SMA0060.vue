<template>
    <div>
        <S3ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" />
            </template>
            <template #searchComponent>
            </template>
            <template #gridComponent>
                <TriGridComponent :grid_id1="grid_id1" :grid_columns1="g_array1" :grid_size1="grid_size1"
                    :grid_url1="grid_url" :grid_title1="grid_title1" :area_size1="area_size1" :grid_id2="grid_id2"
                    :grid_columns2="g_array2" :grid_size2="grid_size2" :grid_url2="grid_url" :grid_title2="grid_title2"
                    :grid_pk2="grid_pk2" :area_size2="area_size2" :grid_id3="grid_id3" :grid_columns3="g_array3"
                    :grid_size3="grid_size3" :grid_url3="grid_url" :grid_title3="grid_title3" :grid_pk3="grid_pk3"
                    :area_size3="area_size3" :menu_id="menu_id" />
            </template>
        </S3ViewComponent>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import TriGridComponent from '@/components/TriGridComponent.vue';
import S3ViewComponent from '@/components/S3ViewComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';
import * as commonjs from '@/assets/js/common.js';

export default {
    components: {
        ButtonComponent,
        TriGridComponent,
        S3ViewComponent
    },
    mounted() {
        this.setGridFocus();
        this.setComm();
        this.setGroupList();
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data() {
        return {
            menu_id: 'SMA0060',
            viewNm: '사용자별 프로그램 권한관리',
            area_size1: 'wp20',
            area_size2: 'wp25 mg-r10',
            area_size3: 'wp50',
            grid_id1: 'table1of3',
            grid_id2: 'table2of3',
            grid_id3: 'table3of3',
            grid_url: 'http://'+this.$store.state.Hostname+':'+this.$store.state.SupplyGatewayPort+'/common/SMA0060',
            grid_title1: '사용자 목록',
            grid_title2: '미 권한 프로그램 목록',
            grid_title3: '권한 프로그램 목록',
            grid_pk2: ['EMPLYR_ID', 'MENU_ID'],
            grid_pk3: ['EMPLYR_ID', 'MENU_ID'],
            grid_size1: { width: '200px' },
            grid_size2: { width: '300px' },
            grid_size3: { width: '400px' },
            g_array1: [
                { 
                    title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true 
                },
                {
                    title: '사용자 ID', width: 120, field: 'EMPLYR_ID', rowHandle: true, frozen: true, headerFilter:true 
                },
                {
                    title: '사용자명', width: 150, field: 'EMPLYR_NM', hozAlign: 'center', headerFilter:true 
                },
                {
                    title: '부서', width: 110, field: 'DEPT_CD', headerFilter:true 
                },
                {
                    title: '직책', width: 110, field: 'JBRP_CD', hozAlign: 'center', headerFilter:true 
                },
            ],
            g_array2: [
                { 
                    field: 'row', width: 44, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, 
                    frozen: true 
                },
                { 
                    title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true 
                },
                {
                    title: '프로그램 ID', width: 120, field: 'MENU_ID', headerFilter:true 
                },
                {
                    title: '프로그램명', width: 200, field: 'MENU_NM', hozAlign: 'left', headerFilter:true 
                },
            ],
            g_array3: [
                { 
                    field: 'row', width: 44, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, 
                    frozen: true 
                },
                { 
                    title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true 
                },
                {
                    title: '프로그램 ID', width: 120, field: 'MENU_ID', frozen: true, headerFilter:true 
                },
                {
                    title: '프로그램명', width: 200, field: 'MENU_NM', frozen: true, hozAlign: 'left', headerFilter:true 
                },
                {
                    title: '조회', width: 85, field: 'SELECT_AT', editor: 'tickCross', formatter: 'tickCross', hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '신규', width: 85, field: 'NEW_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '저장', width: 85, field: 'STRE_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '수정', width: 85, field: 'UPDT_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '삭제', width: 85, field: 'DELETE_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '엑셀 업로드', width: 120, field: 'EXCEL_UPLOAD_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '엑셀 다운', width: 120, field: 'EXCEL_DWLD_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '출력', width: 85, field: 'PRNTING_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '기타1', width: 85, field: 'ETC01_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '기타2', width: 85, field: 'ETC02_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '기타3', width: 85, field: 'ETC03_AT', editor: 'tickCross', formatter: "tickCross", hozAlign: 'center', 
                    editable: gridcol.tickCheck, headerFilter:true 
                },
                {
                    title: '사용여부', width: 120, field: 'USE_AT', editor: "list", hozAlign: 'center', formatter: gridcol.showcboText, 
                    headerFilter:true 
                },
            ],
        }
    },
    methods: {
        setGridFocus() {
            this.$store.dispatch('updateFG', this.grid_id1);
        },
        async setComm() {
            const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT"])
            return new Promise((resolve) => {
                resolve(retdata)
                console.log(retdata);
                this.$store.commit("setFM", retdata)
            })
        },
        setGroupList() {
            this.$store.commit('setBC', { TYPE: 'Q', DT: new Date() })
        },
        auth_btn(e) {
            const act = e.target.dataset.act;
            if (act == "D") {
                this.$store.dispatch('updateFG', this.grid_id3);
            } else {
                this.$store.dispatch('updateFG', this.grid_id2);
            }
            this.$store.commit('setBC', { TYPE: act, DT: Math.random().toString() })
        },
    }
}
</script>