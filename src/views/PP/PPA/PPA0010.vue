<template>
    <div>
        <S1ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" :grid_columns="grid_columns" :grid_title="grid_title" :grid_url="grid_url" :grid_data="currentGridData" />
            </template>
            <template #searchComponent>
                <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
            </template>
            <template #gridComponent>
                <MonoGridComponent :grid_id="grid_id" :grid_size="grid_size" :grid_title="grid_title" :grid_url="grid_url"
                    :grid_columns="grid_columns" :menu_id="menu_id" @update:gridData="handleGridDataUpdate" />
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
        S1ViewComponent,
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data() {
        return {
            viewNm: '생산계획정보',
            menu_id: 'PPA0010',
            grid_id: 'table1',
            grid_size: { width: '500px' },
            grid_title: '생산계획 목록',
            //grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/PPA0010",
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/PP/ERP_PPA0010",
            // grid_url: "http://localhost:6900/collect/PP/ERP_PPA0010",  //커밋 시 위 코드 주석 원복!!
            s_array: [
                { name: '계획년월', type: 'month', column: 'PLAN_YM' },
                // { name: '프로젝트번호', type: 'text', column: 'PRJCT_NO' },
                // { name: '자재명', type: 'text', column: 'MTRIL_NM' },
            ],
            grid_columns: [
                {
                    title: '년월', field: 'CUR_YM', hozAlign: "center", width: '120', frozen: true, visible: false, formatter: function (cell) {
                        const cTable = cell.getTable();
                        let rValue = window.luxon.DateTime.fromFormat(cell.getValue(), 'yyyy-MM').endOf('month').toFormat('dd');
                        if (rValue == 28) {
                            cTable.hideColumn("PLAN_29");
                            cTable.hideColumn("PLAN_30");
                            cTable.hideColumn("PLAN_31");
                        }
                        if (rValue == 29) {
                            cTable.showColumn("PLAN_29");
                            cTable.hideColumn("PLAN_30");
                            cTable.hideColumn("PLAN_31");
                        }
                        if (rValue == 30) {
                            cTable.showColumn("PLAN_29");
                            cTable.showColumn("PLAN_30");
                            cTable.hideColumn("PLAN_31");
                        }
                        if (rValue == 31) {
                            cTable.showColumn("PLAN_29");
                            cTable.showColumn("PLAN_30");
                            cTable.showColumn("PLAN_31");
                        }
                    }
                },
                { title: '프로젝트번호', field: 'PROJECT_NO', hozAlign: "center", width: '140', frozen: true, },
                { title: '생산처', field: 'OUTER_CD', hozAlign: "center", width: '90', frozen: true, },
                { title: '제품군코드', field: 'GROUP_CD', hozAlign: "center", width: '90', frozen: true, },
                { title: 'DECK', field: 'DECK_NM', hozAlign: "center", width: '90', frozen: true, },
                { title: 'BOM', field: 'BOM_CD', hozAlign: "center", width: '90', frozen: true, },
                { title: '외주처', field: 'OCUSTOM_CD', hozAlign: "center", width: '90', frozen: true, },
               // { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '175', frozen: true, },
               // { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '225', frozen: true, },
                { title: '합계', field: 'TOTAL_PLAN_QY', hozAlign: "right", width: '70', frozen: true, formatter:gridcol.AmountFormatter },
                {
                // title: '생산계획일자', field: 'PLAN_DE', hozAlign: "center",
                    title: '생산계획일자', field: 'PLAN_DT', hozAlign: "center",
                    columns: [
                        { title: '1일', field: 'PLAN_1', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '2일', field: 'PLAN_2', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '3일', field: 'PLAN_3', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '4일', field: 'PLAN_4', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '5일', field: 'PLAN_5', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '6일', field: 'PLAN_6', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '7일', field: 'PLAN_7', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '8일', field: 'PLAN_8', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '9일', field: 'PLAN_9', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '10일', field: 'PLAN_10', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '11일', field: 'PLAN_11', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter},
                        { title: '12일', field: 'PLAN_12', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '13일', field: 'PLAN_13', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '14일', field: 'PLAN_14', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '15일', field: 'PLAN_15', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '16일', field: 'PLAN_16', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '17일', field: 'PLAN_17', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '18일', field: 'PLAN_18', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '19일', field: 'PLAN_19', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '20일', field: 'PLAN_20', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '21일', field: 'PLAN_21', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '22일', field: 'PLAN_22', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '23일', field: 'PLAN_23', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '24일', field: 'PLAN_24', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '25일', field: 'PLAN_25', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '26일', field: 'PLAN_26', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '27일', field: 'PLAN_27', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '28일', field: 'PLAN_28', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '29일', field: 'PLAN_29', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '30일', field: 'PLAN_30', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                        { title: '31일', field: 'PLAN_31', hozAlign: "right", width: '80', formatter:gridcol.AmountFormatter },
                    ]
                },
            ],
            currentGridData: []
        }
    },
}
</script>