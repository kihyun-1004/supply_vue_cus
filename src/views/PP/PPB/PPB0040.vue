<template>
    <div>
        <S1ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="grid_url" :grid_data="currentGridData"/>
            </template>
            <template #searchComponent>
                <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
            </template>
            <template #gridComponent>
                <MonoGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="grid_url"
                    :grid_title="grid_title" :menu_id="menu_id"   @update:gridData="handleGridDataUpdate"/>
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
    components: {
        ButtonComponent,
        MonoGridComponent,
        SearchComponent,
        S1ViewComponent
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data() {
        return {
            //viewNm: '포장출하정보',
            viewNm: '출하정보',
            menu_id: 'PPB0040',
            grid_id: 'table1',
            grid_size: { width: '500px' },
            //grid_title: '포장출하 목록',
            grid_title: '출하 목록',
            // grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/PPB0040",
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/ERP_PPB0040",
            // grid_url: "http://localhost:" + this.$store.state.CollectGatewayPort + "/collect/PP/PPB0040",
            // grid_url: "http://localhost:6900/collect/PP/ERP_PPB0040", // 로컬 테스트용
            s_array: [
                // { name: '프로젝트번호', type: 'text', column: 'PRJCT_NO' },
                // { name: '출고요청번호', type: 'text', column: 'DLIVY_REQUST_NO' },
                // { name: '자재명', type: 'text', column: 'MTRIL_NM', },
                // { name: '진행상태', type: 'list', column: 'PROGRS_STTUS', options: [], all_at: 'Y', },
                // { name: '포장완료', type: 'checkbox', column: 'FRMLC_DT' },   // 7/2 추가
                // { name: '출하완료', type: 'checkbox', column: 'SHIPMNT_DT' }  // 7/2 추가
                { name: '프로젝트번호', type: 'text', column: 'PROJECT_NO' },
                { name: '출고일자', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['OUTPUT_DT_ST', 'OUTPUT_DT_ED'] },
            ],
            g_array: [
                // { title: '프로젝트번호', field: 'PRJCT_NO', hozAlign: "center", width: '150', frozen:true },
                // { title: '출고요청번호', field: 'DLIVY_REQUST_NO', hozAlign: "center", width: '150', frozen:true },
                // { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '175', frozen:true },
                // { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '225', frozen:true },
                // { title: '요청수량', field: 'REQUST_QY', hozAlign: "right", width: '150', formatter: gridcol.AmountFormatter },
                // { title: '출하합계수량', field: 'SHIPMNT_SM_QY', hozAlign: "right", width: '150', formatter: gridcol.AmountFormatter },
                // { title: '요청잔량', field: 'REQUST_BNT', hozAlign: "right", width: '150', formatter: gridcol.AmountFormatter },
                // { title: '단위', field: 'UNIT', hozAlign: "center", width: '150'}, // 7/2 추가
                // { title: '진행상태', field: 'PROGRS_STTUS', hozAlign: "center", width: '150', },
                // { title: '포장완료여부', field: 'FRMLC_COMPT_AT', hozAlign: "center", width: '150', },
                // { title: '출하완료여부', field: 'SHIPMNT_COMPT_AT', hozAlign: "center", width: '150', },
                // { title: '출하수량', field: 'SHIPMNT_QY', hozAlign: "center", width: '150'}, // 7/2 추가
                // { title: '거래처ID', field: 'BCNC_ID', hozAlign: "center", width: '150', },
                // { title: '거래처명', field: 'CMPNY_NM', hozAlign: "center", width: '150', },
                // { title: '담당자ID', field: 'CHARGER_ID', hozAlign: "center", width: '150', },
                // { title: '담당자명', field: 'CHARGER_NM', hozAlign: "center", width: '150', },
                // { title: '포장일', field: 'FRMLC_DT', hozAlign: "center", width: '150' },
                // { title: '출하일', field: 'SHIPMNT_DT', hozAlign: "center", width: '150' },
                // { title: '비고', field: 'RM', hozAlign: "center", width: '150', },
                { title: '출고의뢰정보', field: 'DELIVORD_NO', hozAlign: "center", width: '150', frozen:true },
                { title: '프로젝트번호', field: 'PROJECT_NO', hozAlign: "center", width: '150', frozen:true },
                { title: '생산처', field: 'OUTER_CD', hozAlign: "center", width: '150', },
                { title: '제품군코드', field: 'GROUP_CD', hozAlign: "center", width: '150', },
                { title: 'PALLET NO', field: 'PALLET_NO', hozAlign: "center", width: '150', },
                { title: 'PALLET 구분', field: 'PALLET_KB', hozAlign: "center", width: '150', },
                { title: '출고일자', field: 'OUTPUT_DT', hozAlign: "center", width: '150', formatter: gridcol.DateFormatter },
                { title: '출고시간', field: 'OUTPUT_TM', hozAlign: "center", width: '150', },
                { title: '차량코드', field: 'TRUCK_CD', hozAlign: "center", width: '150', },
                { title: '차종', field: 'KIND_CD', hozAlign: "center", width: '150', },
                { title: '비고', field: 'REMARK_TX', hozAlign: "center", width: '150', },
            ],
            currentGridData: [],
        }
    },
    methods: {
        handleGridDataUpdate(val) {
            this.currentGridData = val;
        }
    }
}
</script>