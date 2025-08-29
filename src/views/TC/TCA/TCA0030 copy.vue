<template>
  <div>
    <S4ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" @searchExecuted="handleSearchExecuted" />
      </template>
      <template #chartComponent>
        <div class="message-container">
          <div class="message-box">
            <h2 class="message-title">품질추적 및 분석은 사용되지 않는 메뉴입니다.</h2>
          </div>
        </div>
      </template>
      <template #gridComponent>
        <!-- 빈 그리드 영역 -->
        <section class="section-wrap">
          <div class="empty-grid">
            <!-- 빈 상태 -->
          </div>
        </section>
      </template>
    </S4ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S4ViewComponent from '@/components/S4ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';

export default {
  components: {
    ButtonComponent,
    S4ViewComponent,
    SearchComponent
  },
  mounted() {
    console.log('=== TCA0030 mounted ===');
  },
  data() {
    return {
      viewNm: '품질추적 및 분석',
      menu_id: 'TCA0030',
      s_array: [
        { name: '조회년월', type: 'month', column: 'MONTH', defval: 'Y' },
        { name: '제품명', type: 'text', column: 'PRODUCT' },
      ]
    };
  },

  watch: {
    /**
     * BC(Button Control) 상태 변화를 감지하여 버튼 액션 처리
     * ButtonComponent에서 발생한 이벤트를 처리합니다.
     */
    '$store.state.BC': {
      handler(newValue) {
        if (newValue && newValue.TYPE) {
          console.log('BC 상태 변화 감지:', newValue);
          
          switch (newValue.TYPE) {
            case 'P': // 인쇄
              this.handlePrint();
              break;
            case 'E': // 엑셀 다운로드
              this.handleExcel();
              break;
            default:
              console.log('처리되지 않은 BC 타입:', newValue.TYPE);
          }
        }
      },
      deep: true,
      immediate: false
    }
  },

  methods: {
    /**
     * 검색 실행 시 호출되는 이벤트 핸들러
     * SearchComponent에서 검색이 실행될 때마다 호출됩니다.
     */
    handleSearchExecuted() {
      console.log('검색 실행됨 - 사용되지 않는 메뉴');
    },

    /**
     * 인쇄 처리
     */
    handlePrint() {
      console.log('인쇄 기능 실행 - 사용되지 않는 메뉴');
    },

    /**
     * 엑셀 다운로드 처리
     */
    handleExcel() {
      console.log('엑셀 다운로드 기능 실행 - 사용되지 않는 메뉴');
    }
  }
};
</script>

<style scoped>
.message-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
  padding: 40px 20px;
}

.message-box {
  background: #fff;
  border-radius: 8px;
  padding: 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  text-align: center;
  max-width: 600px;
  width: 100%;
}

.message-title {
  color: #666;
  font-size: 24px;
  font-weight: 500;
  margin: 0;
  line-height: 1.4;
}

.section-wrap {
  margin-top: 20px;
}

.empty-grid {
  min-height: 100px;
  background: #f8f9fa;
  border-radius: 4px;
  border: 1px solid #e9ecef;
}
</style> 