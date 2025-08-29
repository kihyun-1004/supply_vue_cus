<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" />
      </template>

      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
      </template>

      <template #gridComponent>
        <MonoGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
                           :grid_title="grid_title" :menu_id="menu_id" />
      </template>
    </S1ViewComponent>
  </div>
</template>

<script>
import SearchComponent from '@/components/SearchComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';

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
      viewNm: '접속및로그정보',
      menu_id: 'SMB0010',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMB0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: "사용자 로그 정보",
      s_array: [
        { name: '로그일자', type: 'date', fromto_at:true, defval: 'N', period: 7, column: ['START_DATE', 'END_DATE'] },
        { name: '사용자 ID', type: 'text', column: 'EMPLYR_ID' },
        { name: '사용자 명', type: 'text', column: 'EMPLYR_NM' }

      ],
      g_array: [
        { title: '로그일시', field: 'REGIST_DT' },
        { title: '사용자ID', field: 'EMPLYR_ID', hozAlign: 'center', width: 145 },
        { title: '사용자명', field: 'EMPLYR_NM', hozAlign: 'center', width: 145 },
        { title: '접속IP', field: 'EMPLYR_CONECT_IP', hozAlign: 'center' },
        { title: '프로그램ID', field: 'MENU_ID', hozAlign: 'center' },
        { title: '프로그램명', field: 'MENU_NM', hozAlign: 'left' },
      ],
    }
  },
}

</script>