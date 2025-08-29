<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <MonoGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
                           :grid_title="grid_title" :grid_pk="grid_pk" :grid_defval="grid_defval" 
                           :menu_id="menu_id"/>
      </template>
    </S1ViewComponent>
  </div>
</template>

<script>
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';
import * as commonjs from '@/assets/js/common.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent
  },
  mounted() {
    this.setComm();
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      menu_id: 'SMA0030',
      viewNm: '그룹권한관리',
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/common/SMA0030",
      grid_defval:{ USE_AT: "Y" },
      grid_id: 'table1of1',
      grid_size: { width: '500px' },
      grid_title: '그룹 목록',
      grid_pk: ['AUTHOR_CODE'],
      s_array: [
        { name: '그룹명', type: 'text', column: 'AUTHOR_NM' },
        { name: '사용여부', type: 'list', column: 'USE_AT', options: [], all_at: 'Y' },
      ],
      g_array: [
        { field: 'row', width: 50, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen:true, },
        { title: 'STAT', field: 'STAT', visible: false, frozen:true, },
        { title: 'INDEX', field: 'G_INDEX', visible: false, frozen:true, },
        {
          title: '그룹코드', width: 120, field: 'AUTHOR_CODE', editor: 'input', editable: gridcol.reteditable, validator: "required", frozen:true, 
          hozAlign: 'center',
        },
        { title: '그룹명', width: 200, field: 'AUTHOR_NM', editor: 'input', validator: "required", hozAlign: 'left', frozen:true, },
        {
          title: '사용여부', width: 120, field: 'USE_AT', editor: "list", validator: "required", hozAlign: 'center', formatter: gridcol.showcboText,
        }, 
        { title: '비고', field: 'RM', editor: "input", hozAlign: 'left', },
        { title: '등록일시', field: 'REGIST_DT', editor: "input", editable: false, visible: false },
        { title: '등록자ID', field: 'REGISTER_ID', editor: "input", editable: false, visible: false },
      ],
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

  }
}

</script>