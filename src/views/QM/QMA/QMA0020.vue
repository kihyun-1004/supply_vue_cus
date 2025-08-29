<template>
    <div>
        <S2ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="grid_url" :grid_data="currentGridData" />
            </template>
            <template #searchComponent>
                <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
            </template>
            <template #gridComponent>
                <HDGridComponent :detail_grids="grids" :menu_id="menu_id" :is_row="is_row" @update:gridData="handleGridDataUpdate" />
            </template>
        </S2ViewComponent>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import HDGridComponent from '@/components/HDGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
    components: {
        ButtonComponent,
        HDGridComponent,
        SearchComponent,
        S2ViewComponent
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data() {
        return {
            s_array: [
                { name: '검사일', type: 'date', fromto_at: true, defval: 'N', column: ['PRSEC_BEGIN_DE', 'PRSEC_END_DE'] },
                { name: '프로젝트번호', type: 'text', column: 'PRJCT_NO' },
                { name: '공정번호', type: 'list', column: 'PROCS_NO', options: [], all_at: 'Y' },
            ],
            menu_id: 'QMA0020',
            viewNm: '검사실적',
            is_row: true,
            grids:[
                [
                    {
                        sn:1,
                        hor:'h200',
                        ver:'wp100',
                        grid_id:'table1of2',
                        grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/QM/QMA0020",
                        grid_title: '검사실적 목록',
                        grid_size: { width: '500px' },
                        grid_columns:[
                            { title: '프로젝트번호', field: 'PRJCT_NO', hozAlign: "center", width: '150', frozen:true },
                            { title: '작업지시번호', field: 'OPERT_DRCT_NO', hozAlign: "center", width: '150', frozen:true },
                            { title: '검사유형', field: 'PRSEC_TY', hozAlign: "center", width: '120', frozen:true, visible: false}, //검사유형 code 값
                            { title: '검사유형명', field: 'PRSEC_TY_NM', hozAlign: "center", width: '120', frozen:true },             //검사유형 code_nm으로 변환
                            { title: '공정번호', field: 'PROCS_NO', hozAlign: "center", width: '150', frozen:true },
                            { title: '순번', field: 'ACMSLT_SN', hozAlign: "center", width: '80', },
                            { title: '검사항목번호', field: 'PRSEC_IEM_NO', hozAlign: "center", width: '120', },
                            { title: '검사계획일', field: 'PRSEC_PLAN_DE', hozAlign: "center", width: '150', },
                            { title: '검사일', field: 'PRSEC_DE', hozAlign: "center", width: '150', formatter: gridcol.DateFormatter },
                            { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '175'},
                            // { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '225', },
                            { title: '담당자', field: 'CHARGER_ID', hozAlign: "center", width: '175'}, //추가
                            { title: '그룹파일ID', field: 'GROUP_FILE_ID', hozAlign: "center", width: '225'},
                        ],
                        currentGridData: []
                    }
                ],
                [
                    {
                        sn:2,
                        hor:'h211',
                        ver:'wp100',
                        grid_id:'table2of2',
                        grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/QM/QMA0020_D",
                        grid_title: '검사실적 상세목록',
                        grid_size: { width: '500px' },
                        grid_columns:[
                            { title: '검사항목번호', field: 'PRSEC_IEM_NO', hozAlign: "center", width: '120', },
                            { title: '검사항목구분', field: 'PRSEC_IEM_SE', hozAlign: "center", width: '150', },
                            { title: '검사항목', field: 'PRSEC_IEM_NM', hozAlign: "center", width: '180', },
                            { title: '항목내용', field: 'PRSEC_IEM_CN', hozAlign: "left", width: '200', },
                            { title: '검사방법', field: 'PRSEC_MTH', hozAlign: "center", width: '150', },
                            { title: '단위', field: 'UNIT', hozAlign: "center", width: '120', },
                            { title: '측정값', field: 'RESULT_VALUE', hozAlign: "right", width: '100', },
                            { title: '판정', field: 'JDGMNT', hozAlign: "center", width: '120', },
                            { title: '비고', field: 'RM', hozAlign: "left", width: '150', }
                        ]
                    }
                ]
            ]
        }
    },
    computed: {
        grid_url() {
            return this.grids[0][0].grid_url;
        },
        g_array() {
            return this.grids[0][0].grid_columns;
        },
        grid_title() {
            return this.grids[0][0].grid_title;
        }
    },
    methods: {
        handleGridDataUpdate(val) {
            this.currentGridData = val;
        }
    }
}
</script>