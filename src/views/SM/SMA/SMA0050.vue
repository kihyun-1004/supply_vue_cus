<template>
    <div>
        <S3ViewComponent :viewNm="viewNm">
            <template #buttonComponent>
            </template>
            <template #searchComponent>
            </template>
            <template #gridComponent>
                <TriGridComponent :grid_id1="grid_id1" :grid_columns1="g_array1" :grid_size1="grid_size1"
                    :grid_url1="grid_url" :grid_title1="grid_title1" :area_size1="area_size1" :grid_id2="grid_id2"
                    :grid_columns2="g_array2" :grid_size2="grid_size2" :grid_url2="grid_url" :grid_title2="grid_title2"
                    :grid_pk2="grid_pk2" :area_size2="area_size2" :grid_id3="grid_id3" :grid_columns3="g_array3"
                    :grid_size3="grid_size3" :grid_url3="grid_url" :grid_title3="grid_title3" :grid_pk3="grid_pk3"
                    :area_size3="area_size3"
                    :menu_id="menu_id" />
            </template>
        </S3ViewComponent>
    </div>
</template>

<script>
import S3ViewComponent from '@/components/S3ViewComponent.vue';
import TriGridComponent from '@/components/TriGridComponent.vue';

export default {
    components: {
        TriGridComponent,
        S3ViewComponent
    },
    mounted() {
        this.setGridFocus();
        this.setGroupList();
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    },
    data() {
        return {
            menu_id: 'SMA0050',
            viewNm: '그룹별 사용자 권한관리',
            area_size1: 'wp20',
            area_size2: 'wp40 mg-r10',
            area_size3: 'wp40',
            grid_id1: 'table1of3',
            grid_id2: 'table2of3',
            grid_id3: 'table3of3',
            grid_url: 'http://'+this.$store.state.Hostname+':'+this.$store.state.SupplyGatewayPort+'/common/SMA0050',
            grid_title1: '그룹 목록',
            grid_title2: '권한 미사용자 목록',
            grid_title3: '권한 사용자 목록',
            grid_pk2: ['AUTHOR_CODE', 'EMPLYR_ID'],
            grid_pk3: ['AUTHOR_CODE', 'EMPLYR_ID'],
            grid_size1: { width: '200px' },
            grid_size2: { width: '300px' },
            grid_size3: { width: '400px' },
            g_array1: [
                { 
                    title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true 
                },
                {
                    title: '권한 ID', width: 120, field: 'AUTHOR_CODE', rowHandle: true, headerFilter:true 
                },
                {
                    title: '권한명', width: 200, field: 'AUTHOR_NM', hozAlign: 'left', headerFilter:true 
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
                    title: '사용자 ID', width: 120, field: 'EMPLYR_ID', frozen: true, headerFilter:true 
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
            g_array3: [
                { 
                    field: 'row', width: 44, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, 
                    frozen: true 
                },
                { 
                    title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true 
                },
                {
                    title: '사용자 ID', width: 120, field: 'EMPLYR_ID', headerFilter:true 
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
        }
    },
    methods: {
        setGridFocus() {
            this.$store.dispatch('updateFG', this.grid_id1);
        },

        //구분
        setMENU_SE() {
            return {
                values: { M: "메뉴", P: "프로그램" }
            }
        },
        //사용여부
        setUSE_AT() {
            return {
                values: { "Y": "사용", "N": "미사용" }
            }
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