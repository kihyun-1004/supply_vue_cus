<template>
    <div>
        <S2ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="url" :grid_data="currentGridData" />
            </template>
            <template #searchComponent>
                <SearchComponent :dataArray="s_array" :menu_id="menu_id" :form_at="true" />
            </template>
            <template #gridComponent>
                <FormGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
                    :grid_title="grid_title" :area_size1="area_size1" :menu_id="menu_id" :area_size2="area_size2"
                    :form_title="form_title" :form_data="f_array" :form_file="form_file" @update:gridData="handleGridDataUpdate" />
            </template>
        </S2ViewComponent>
    </div>
</template>
  
<script>
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import FormGridComponent from '@/components/FormGridComponent.vue';
import * as commonjs from '@/assets/js/common.js';

export default {
    components: {
        ButtonComponent,
        FormGridComponent,
        SearchComponent,
        S2ViewComponent,
    },
    mounted() {
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data() {
        return {
            viewNm: '설비정보',
            menu_id: 'MDI0010',
            url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MD/MDI0010",
            grid_id: 'tableToForm',
            grid_size: { width: '500px' },
            grid_title: "설비 목록",
            area_size1: 'wp40',
            area_size2: 'wp60',
            s_array: [
                { name: '설비명', type: 'text', column: 'EQP_NM' },
                { name: '사용여부', type: 'list', column: 'USE_AT', options: [], all_at: 'Y' },
            ],
            g_array: [
                { title: '순번', field: 'SN', hozAlign: 'center', width: 80, },
                { title: '설비번호', field: 'EQP_NO', hozAlign: 'center', width: 150, },
                { title: '설비명', field: 'EQP_NM', hozAlign: 'left', width: 200, },
                { title: '사용여부', field: 'USE_AT', hozAlign: 'center', width: 120, },
            ],
            currentGridData: [],
            form_title: '설비 상세 정보',
            f_array: [
                { field: 'EQP_NO', title: '설비번호', type: 'input', height: 'h70', colspan: '1', },
                { field: 'EQP_NM', title: '설비명', type: 'input', height: 'h70', colspan: '1', },
                { field: 'EQP_ABRV', title: '설비 약어', type: 'input', height: 'h70', colspan: '1', },
                { field: 'EQP_CL', title: '설비 분류', type: 'input', height: 'h70', colspan: '1', },
                { field: 'MODEL_NO', title: '모델번호', type: 'input', height: 'h70', colspan: '1', },
                { field: 'SERIAL_NO', title: '시리얼번호', type: 'input', height: 'h70', colspan: '1', },
                { field: 'LBH', title: '규격', type: 'input', height: 'h70', colspan: '1', },
                { field: 'MANAGE', title: '관리수량', type: 'input', height: 'h70', colspan: '1', },
                { field: 'CHRG_DEPT', title: '담당 부서', type: 'input', height: 'h70', colspan: '1', },
                { field: 'CHARGER', title: '담당자', type: 'input', height: 'h70', colspan: '1', },
                { field: 'INSTL_PLACE', title: '설비 위치', type: 'input', height: 'h70', colspan: '1', },
                { field: 'INSTL_DE', title: '설치 일자', type: 'input', height: 'h70', colspan: '1', },
                { field: 'MAKR', title: '제조 업체', type: 'input', height: 'h70', colspan: '1', },
                { field: 'MNFCTUR_DE', title: '제조 일자', type: 'input', height: 'h70', colspan: '1', },
                { field: 'PRESV_CYCLE', title: '보전 주기', type: 'input', height: 'h70', colspan: '1', },
                { field: 'USE_AT', title: '사용 여부', type: 'input', height: 'h70', colspan: '1', },
                { field: 'VALID_DE', title: '유효 일자', type: 'input', height: 'h70', colspan: '1', },
                { field: 'DSUSE_DE', title: '폐기 일자', type: 'input', height: 'h70', colspan: '1', },
                { field: 'RM', title: '비고', type: 'input', height: 'h70', colspan: '1', },
            ],
            form_file: [
                { field: 'GROUP_FILE_ID', title: '설비 사진', type: 'img', height: 'h200', colspan: '1', se: 'LOGO' },
            ]
        }
    },
    methods: {
        async setComm() {
            const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT"])
            return new Promise((resolve) => {
                resolve(retdata)
                this.$store.commit("setFM", retdata)
            })
        },
        handleGridDataUpdate(val) {
            this.currentGridData = val;
        }
    }
}
</script>