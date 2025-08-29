<template>
    <div>
        <S2ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
                <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="grid_url" :delt_code="dept_code" :grid_getcol="grid_getcol" :grid_data="currentGridData" />
            </template>
            <template #searchComponent>
            </template>
            <template #gridComponent>
                <TreeGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size"
                                   :grid_url="grid_url" :grid_title="grid_title" :menu_id="menu_id" :delt_code="dept_code"
                                   :grid_getcol="grid_getcol" :tree_title="treelist_title" :tree_url="tree_url"
                                   :area_size="area_size" :tree_searchcol="tree_searchcol" :lowest_yn="lowest_yn" 
                                   @update:gridData="handleGridDataUpdate"
                                   @selectDept="handleDeptSelect"
                />
            </template>
        </S2ViewComponent>
    </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import TreeGridComponent from '@/components/TreeGridComponent.vue';


export default {
    components: {
        ButtonComponent,
        S2ViewComponent,
        TreeGridComponent,
    },
    async mounted() {
        this.setGridFocus()
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);

        const visibleSettings = await this.fetchVisibleColumns();   
        this.applyVisibleSettings(visibleSettings);  
    },
    data() {
        return {
            viewNm:'조직 인원 정보',
            grid_getcol: 'DEPT_CODE',
            tree_searchcol: 'DEPT_NM',
            menu_id: "MDA0020",
            dept_code: "",
            area_size: 'wp30',
            treeData: [],
            treelist_title: '부서 목록',
            tree_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MD/MDA0020",
            grid_id: 'table1of1',
            g_array: [
                { title: '부서', field: 'DEPT_CODE', width: 120, visible: true, hozAlign: 'center', frozen: true },
                { title: '사원번호', field: 'EMPL_NO', width: 120, visible: true, frozen: true },
                { title: '성명', field: 'EMPL_NM', width: 120, visible: true,frozen: true, hozAlign: 'left' },
                { title: '성별', field: 'SEX_CD', visible: true, hozAlign: 'center', width: 100, },
                { title: '협력사코드', field: 'BP_CODE', width: 120, visible: true, },
                { title: '순번', field: 'SN', width: 100, visible: true, hozAlign: 'center' },
                { title: '전화번호', field: 'TEL_NO', width: 150, visible: true, hozAlign:'center' },
                { title: '핸드폰번호', field: 'MOBILE_NO', width: 150, visible: true, hozAlign:'center' },
                { title: '이메일', field: 'EMAIL', width: 180, visible: true, hozAlign:'center' },
                { title: '입사일', field: 'ECNY_DE', width: 120, visible: true, hozAlign:'center' },
                { title: '생산직', field: 'PP_AT', width: 100, visible: true, hozAlign:'center' },
                { title: '비고', field: 'RM', width: 200, visible: true, hozAlign: 'left' },
            ],
            grid_size: { width: '500px' },
            grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort + '/collect/MD/MDA0021',
            grid_title: '인원 목록',
            lowest_yn: true,
            currentGridData: [] 
        }
    },
    methods: {
        handleGridDataUpdate(val) {
            this.currentGridData = val;
        },
        handleDeptSelect(obj) {
            this.dept_code = Object.values(obj)[0];
        },
        setGridFocus() {
            this.$store.dispatch('updateFG', this.grid_id);
        },
        // 컬럼 visible 여부 가져오기
        async fetchVisibleColumns() {
        const cmpny_id = this.$route.params.cmpny_id;
        const menu_id = this.menu_id;
        // const url = 'http://127.0.0.1:8000/common/SMA0070_V?cmpny_id=' + cmpny_id + '&menu_id=' + menu_id;
        const url = "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMA0070_V?cmpny_id=" + cmpny_id + "&menu_id=" + menu_id;
        const response = await this.$http.get(url);
        return response.data; // 서버에서 COL_NM, USE_AT 형태의 배열을 리턴한다고 가정
        },

        // visible 세팅하기
        applyVisibleSettings(visibleSettings) {
        const colVisibleMap = {};
        visibleSettings.forEach(col => {
            colVisibleMap[col.COL_NM] = col.USE_AT === 'Y';
        });

        this.g_array = this.g_array.map(col => ({
            ...col,
            visible: colVisibleMap[col.field] !== undefined ? colVisibleMap[col.field] : col.visible
        }));
        }

    }
}
</script>