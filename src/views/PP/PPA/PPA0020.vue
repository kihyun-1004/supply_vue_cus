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
            viewNm:'작업지시정보',
            menu_id: 'PPA0020',
            // s_array:[
            //     { name: '작업지시일', type:'date', fromto_at:true, defval: 'W', column:['PRDCTN_DRCT_BEGIN_DE', 'PRDCTN_DRCT_END_DE'] }
            // ],
            s_array: [
                { name: '공정구분', type: 'list', column: 'PROCS_SE'
                , options:[{ value: 'WL', label: 'WL' },
                           { value: 'UT', label: 'UT' },
                           { value: 'FM', label: 'FORMING' }]
                , all_at:'Y' },
                { name: '작업지시일', type:'date', fromto_at:true, defval: 'W', column:['ORDER_BEGIN_DE', 'ORDER_END_DE'] }
            ],
            grid_id:'table1',
            grid_size: { width: '500px' },
            grid_title: '작업지시 목록',
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/ERP_PPA0020",
            // grid_url: "http://localhost:7301/collect/PP/ERP_PPA0020",
            
            // g_array:[
            //     { title: '작업지시일',      field: 'PRDCTN_DRCT_DE',    hozAlign: "center", width: '120', frozen: true, formatter: gridcol.DateFormatter },
            //     { title: '작업지시번호',    field: 'OPERT_DRCT_NO',     hozAlign: "center", width: '150', frozen: true, },
            //     { title: '공정번호',        field: 'PROCS_NO',          hozAlign: "center", width: '150', frozen: true, },
            //     { title: '공정명',          field: 'PROCS_NM',          hozAlign: "let",    width: '150', frozen: true, visible: false, },
            //     { title: '프로젝트번호',    field: 'PRJCT_NO',          hozAlign: "center", width: '150', frozen: true, },
            //     { title: '자재코드',        field: 'MTRIL_CODE',        hozAlign: "center", width: '175', frozen: true, },
            //     { title: '자재명',          field: 'MTRIL_NM',          hozAlign: "left",   width: '225', frozen: true, },
            //     { title: '작업조직',        field: 'CHRG_DEPT_NM',      hozAlign: "center", width: '150', },
            //     { title: '작업자',          field: 'CHARGER_NM',        hozAlign: "center", width: '120', },
            //     { title: '계획수량',        field: 'PLAN_QY',           hozAlign: "right",  width: '150', formatter:gridcol.AmountFormatter },
            //     { title: '자주검사여부',    field: 'INDPND_PRSEC_AT',   hozAlign: "center", width: '150', },
            //     { title: '공정검사여부',    field: 'PROCS_PRSEC_AT',    hozAlign: "center", width: '150', },
            //     { title: '외주여부',        field: 'OUTORD_MNFCT_AT',   hozAlign: "center", width: '150', },
            //     { title: '비고',            field: 'RM',                hozAlign: "left",   width: '150', },
            // ],
            g_array:[
                { title: '회사', field: 'CMPNY_ID', width: 150, hozAlign: 'center', visible: false},  
                { title: '작업지시일자', field: 'ORDER_DT', hozAlign: "center", width: '170', formatter: gridcol.DateFormatter},
                { title: '일련번호', field: 'SEQ_NO', hozAlign: "center", width: '120'},
                { title: '프로젝트번호', field: 'PROJECT_NO', hozAlign: "center", width: '200'},               
                { title: '생산처', field: 'OUTER_NM', hozAlign: "center", width: '170'},                
                { title: '작업구분', field: 'GROUP_NM', hozAlign: "center", width: '150'},
                { title: '기계구분',  field: 'MACHINE_NM', hozAlign: "center", width: '200'},
                { title: 'PALLET NO', field: 'PALLET_NO', hozAlign: "center", width: '200', },
                { title: '수량', field: 'QUANTITY_QT', hozAlign: "right", width: '150', formatter:gridcol.AmountFormatter },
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