<template>
    <div>
        <S1ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="grid_url" :grid_data="currentGridData" />
            </template>
            <template #searchComponent>
                <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
            </template>
            <template #gridComponent>
                <MonoGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="grid_url"
                           :grid_title="grid_title" :menu_id="menu_id" @update:gridData="handleGridDataUpdate" />
            </template>
        </S1ViewComponent>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
    components:{
        ButtonComponent,
        MonoGridComponent,
        SearchComponent,
        S1ViewComponent
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data(){
        return{
            viewNm:'공정별 생산실적 정보',
            menu_id: 'PPB0010',
            grid_id:'table1',
            grid_size: { width: '500px' },
            grid_title: '공정별 생산실적 목록',
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/PPB0010",
            s_array:[
                { name:'작업지시일', type:'date', fromto_at:true, defval: 'W', column:['PRDCTN_DRCT_BEGIN_DE', 'PRDCTN_DRCT_END_DE'] },
                { name:'공정명', type:'list', column:'PROCS_NO', options:[], all_at:'Y' },
                { name:'프로젝트번호', type:'text', column:'PRJCT_NO' },
                { name:'자재코드', type:'list', column:'MTRIL_CODE', options:[], all_at:'Y'},
                { name:'작업조직', type:'list', column:'CHRG_DEPT', options:[], all_at:'Y' },
                { name:'LOT NO', type:'text', column:'LOT_NO' }
            ],
            g_array:[
                { title: '작업지시일',  field: 'PRDCTN_DRCT_DE', hozAlign: "center", width: '120', frozen: true},
                { title: '작업지시번호', field: 'OPERT_DRCT_NO', hozAlign: "center", width: '150', frozen: true, },
                { title: '순번', field: 'ACMSLT_SN', hozAlign: "center", width: '80', frozen: true, },
                { title: '공정번호', field: 'PROCS_NO', hozAlign: "center", width: '150', frozen: true, },
                { title: '프로젝트번호', field: 'PRJCT_NO', hozAlign: "center", width: '150', frozen: true, },
                { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '175', },
                { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '225', },
                { title: '작업조직', field: 'CHRG_DEPT_NM', hozAlign: "center", width: '150', },
                { title: '작업자', field: 'CHARGER_NM', hozAlign: "center", width: '120', },
                { title: '계획수량', field: 'PLAN_QY', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
                { title: '생산수량', field: 'PRDCTN_QY', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
                { title: '양품수량', field: 'FAIR_QY', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
                { title: '불량수량', field: 'BADN_QY', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
                { title: '작업시작일', field: 'PRDCTN_BEGIN_DE', hozAlign: "center", width: '120'},
                { title: '작업종료일', field: 'PRDCTN_END_DE', hozAlign: "center", width: '120' },
                { title: '자주검사여부', field: 'INDPND_PRSEC_AT', hozAlign: "center", width: '150', },
                { title: '공정검사여부', field: 'PROCS_PRSEC_AT', hozAlign: "center", width: '150', },
                { title: '외주여부', field: 'OUTORD_MNFCT_AT', hozAlign: "center", width: '150', },
                { title: 'LOT NO', field: 'LOT_NO', hozAlign: "center", width: '175', },
                { title: '비고', field: 'RM', hozAlign: "left", width: '150', },
            ],
            currentGridData: []
        }
    },
    methods: {
        handleGridDataUpdate(val) {
            this.currentGridData = val;
        }
    }

}
</script>