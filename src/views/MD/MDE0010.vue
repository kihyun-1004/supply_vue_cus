<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_url="url" :grid_columns="g_array" :grid_title="grid_title"/>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" :form_at="true"/>
      </template>
      <template #gridComponent>
        <FormGridComponent :grid_id="grid_id"
                           :grid_columns="g_array"
                           :grid_size="grid_size"
                           :grid_url="url"
                           :grid_title="grid_title"
                           :area_size1="area_size1"
                           :menu_id="menu_id"
                           :area_size2="area_size2"
                           :form_title="form_title"
                           :form_data="f_array"
                           :form_file="form_file"/>
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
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
            viewNm: '창고정보',
            menu_id: "MDE0010",
            url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MD/MDE0010",
            grid_id: 'table1',
            grid_size: { width: '500px' },
            grid_title: '창고목록',
            area_size1: 'wp50',
            area_size2: 'wp50',
            s_array: [
                { name: '창고명', type: 'text', column: 'WRHOUS_NM' },
                { name: '사용여부', type: 'list', column: 'USE_AT', options: [], all_at: 'Y' },
            ],
            g_array: [
                { title: '순번', field: 'SN', hozAlign: "center", width: 80, },
                { title: '창고번호', field: 'WRHOUS_NO', hozAlign: "center", width: 150, },
                { title: '창고명', field: 'WRHOUS_NM', hozAlign: "left", width: 220, },
                { title: '약어', field: 'WRHOUS_ABRV', hozAlign: "left",  },
                { title: '사용여부', field: 'USE_AT', hozAlign: 'center', width: 120, },
            ],
            currentGridData: [],
            form_title: '창고 상세 정보',
            f_array: [
                { field: 'WRHOUS_NO', title: '창고번호', type: 'input', height: 'h70', colspan: '1', },
                { field: 'WRHOUS_NM', title: '창고명', type: 'input', height: 'h70', colspan: '1', },
                { field: 'WRHOUS_ABRV', title: '약어', type: 'input', height: 'h70', colspan: '1', },
                { field: 'SN', title: '순번', type: 'input', height: 'h70', colspan: '1', },
                { field: 'WRHOUS_CL', title: '창고분류', type: 'input', height: 'h70', colspan: '1', },
                { field: 'WNMPY_OUTCMPNY_SE', title: '사내외구분', type: 'input', height: 'h70', colspan: '1', },
                { field: 'ADRES', title: '주소', type: 'input', height: 'h70', colspan: '3', },
                { field: 'CHRG_DEPT_NM', title: '담당부서', type: 'input', height: 'h70', colspan: '1', },
                { field: 'CHARGER_NM', title: '담당자명', type: 'input', height: 'h70', colspan: '1', },
                { field: 'USE_AT', title: '사용여부', type: 'input', height: 'h70', colspan: '1', },
            ],
            form_file: [
                { field: 'GROUP_FILE_ID', title: '창고사진', type: 'img', height: 'h200', colspan: '1', se: 'IMAGE' },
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