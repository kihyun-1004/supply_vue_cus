<template>
    <div class="pagebutton-box">
        <ul>
            <li v-if="btnVisible"><a href="#" title="공통버튼">공통버튼</a></li>
            <li v-if="this.PRNTING_AT == 'Y'"><a href="#" title="인쇄" class="navy btn-print" @click="Print">인쇄</a></li>
            <li v-if="this.UPDT_AT == 'Y'"><a href="#" title="수정" class="navy btn-edit">수정</a></li>
            <li v-if="this.NEW_AT == 'Y'"><a href="#" title="추가" class="navy btn-plus" @click="Add">추가</a></li>
            <li v-if="this.DELETE_AT == 'Y'"><a href="#" title="삭제" class="navy btn-delete" @click="Delete">삭제</a></li>
            <li v-if="this.STRE_AT == 'Y'"><a href="#" title="저장" class="navy btn-save" @click="Save">저장</a></li>
            <li v-if="this.EXCEL_DWLD_AT == 'Y'"><a href="#" title="엑셀 다운로드" class="btn-excel" @click="Excel">엑셀 다운로드</a></li>
            <li v-if="this.EXCEL_UPLOAD_AT == 'Y'"><a href="#" title="엑셀 업로드" class="btn-excel" @click.prevent="openExcelUpload">엑셀 업로드</a></li>
            <li v-if="this.ETC01_AT == 'Y'"><a href="#" title="PDF 다운로드" class="navy btn-down" @click="generateAndDownloadPDF">PDF 다운로드</a></li>
            <li v-if="this.ETC02_AT == 'Y'"><a href="#" title="미리보기" class="navy btn-down" @click.prevent="$emit('preview-grid3')">미리보기</a></li>
        </ul>
        <input ref="excelInput" type="file" accept=".xlsx,.xls" @change="onExcelFileChange" style="display:none"/>
    </div>
</template>

<script>
import { PrintService } from '@/assets/js/PrintService';
import { ExportService } from '@/assets/js/ExportService';
import axios from 'axios';

export default {
    props: {
        menu_id: {
            default: () => ''
        },
        form_at: {
            default: () => false
        },
        grid_columns: {
            type: Array,
            default: () => []
        },
        grid_title: {
            type: String,
            default: ''
        },
        grid_url: {
            type: String,
            default: ''
        },
        grid_data: {
            type: Array,
            default: () => []
        },
        delt_code: {
            type: String,
            default: ''
        },
        search_data: {
            type: Object,
            default: () => ({})
        },
        grid_getcol: {
            type: String,
            default: ''
        },
        upper_mtril_code: {
            type: String,
            default: ''
        },
    },
    data() {
        return {
            searchVal: {},
            btnVisible: false,
            SELECT_AT: '',
            NEW_AT: '',
            STRE_AT: '',
            UPDT_AT: '',
            DELETE_AT: '',
            EXCEL_UPLOAD_AT: '',
            EXCEL_DWLD_AT: '',
            PRNTING_AT: '',
            ETC01_AT: '',
            ETC02_AT: '',
            ETC03_AT: '',
        }
    },
    mounted() {
        this.initializeServices();
        this.btn_auth();
    },
    methods: {
        initializeServices() {
            this.printService = new PrintService(this.$store, this.$route);
            this.exportService = new ExportService();
        },
        Add() {
            if(!this.form_at){
                this.$store.commit('setBC', { TYPE:'A', DT: new Date()})
            }else{
                this.$store.commit('setBC', { TYPE: 'A', DT: Math.random()})
            }
        },
        Save() {
            if(!this.form_at){
                this.$store.commit('setBC', { TYPE: 'S', DT: new Date()})
            }else{
                this.$store.commit('setBC', { TYPE: 'S', DT: Math.random()})
            }
        },
        Delete() {
            this.$store.commit('setBC', { TYPE:'D', DT: new Date()})
        },
        Excel() {
            // MDK0010.vue (달력)인 경우 달력 전용 엑셀 다운로드
            if (this.menu_id === 'MDK0010') {
                this.exportService.downloadCalendarExcel().catch(error => {
                    alert(error.message);
                });
                return;
            }
            this.$store.commit('setBC', { TYPE:'E', DT: new Date()})
        },
        // 여기서부터 엑셀 업로드 기능 신규 추가 2025-08-26
        openExcelUpload() {
          // 숨긴 파일 선택창 열기
          this.$refs.excelInput && this.$refs.excelInput.click();
        },
        async onExcelFileChange(e) {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          try {
            const summary = await this.uploadExcelFile(file);
            // 결과 안내
            const inserted = summary?.inserted ?? 0;
            const updated  = summary?.updated  ?? 0;
            const skipped  = summary?.skipped  ?? 0;
            // 일부 구현에선 'affected'만 올 수 있어 보정
            const affected = summary?.affected ?? (inserted + updated);
        
            alert(
              `엑셀 업로드 완료\n` +
              ` - Insert: ${inserted}\n` +
              ` - Update: ${updated}\n` +
              ` - Skip: ${skipped}\n` +
              (affected ? ` - Affected: ${affected}` : ``)
            );
        
            // 부모에게 알림 -> 부모가 그리드 재조회하면 끝
            this.$emit('excel:imported', summary);
          } catch (err) {
            console.error(err);
            const msg = err?.response?.data?.message || '엑셀 업로드 중 오류가 발생했습니다.';
            alert(msg);
          } finally {
            // 같은 파일 재선택 가능하도록 초기화
            e.target.value = '';
          }
        },
        async uploadExcelFile(file) {
          // 업로드 API URL (BTN_AUTH와 동일한 게이트웨이 구성을 재사용)
          const url =
            'http://' +
            this.$store.state.Hostname + ':' +
            this.$store.state.SupplyGatewayPort +
            '/common/excel/import';
        
          // 프론트가 알고 있는 컬럼 메타(한글 타이틀/필드) 전달 → 서버 매핑 힌트
          const columns = (this.grid_columns || []).map(c => ({
            title: c.title,   // 엑셀 헤더(한글)
            field: c.field    // 백엔드 매핑시 참조용
          }));
      
          const form = new FormData();
          form.append('file', file);
          form.append('menu_id', this.menu_id);
          form.append('cmpny_id', this.$route.params.cmpny_id);
          form.append('columns', JSON.stringify(columns));
      
          const res = await axios.post(url, form, {
            headers: { 'Content-Type': 'multipart/form-data' }
          });
          return res.data; // { inserted, updated, skipped, errors?, affected? } 형태 기대
        }, // 여기까지 엑셀 업로드 기능 2025-08-26
        async Print() {
            try {
                // MDK0010.vue (달력)인 경우 달력 전용 인쇄
                if (this.menu_id === 'MDK0010') {
                    await this.printService.printCalendar();
                    return;
                }
                
                // MSC0010.vue (차트+그리드)인 경우 차트 포함 인쇄
                if (this.menu_id === 'MSC0010' || this.menu_id === 'MSC0030' || 
                    this.menu_id === 'MSD0020' || this.menu_id ==='MSE0040' ||
                    this.menu_id === 'MSF0010' ) {
                    await this.printService.printChartAndGrid(this.menu_id, this.grid_title, this.grid_data, this.search_data);
                    return;
                }

                // MSB0020.vue 차트인데 헤더부분이 두줄이상인 경우
                if (this.menu_id === 'MSB0020' || this.menu_id === 'MSC0020' || this.menu_id === 'MSB0010') {
                    await this.printService.printHeaderTwoLines(this.menu_id, this.grid_title, this.grid_url, this.grid_data, this.grid_columns, this.search_data);
                    return;
                }
                
                // 일반 그리드 인쇄
                await this.printService.printGridData(this.menu_id, this.grid_title, this.grid_url, this.grid_data, this.grid_columns, this.search_data);
                
            } catch (error) {
                console.error('인쇄 오류:', error);
                alert(error.message || '인쇄 처리 중 오류가 발생했습니다.');
            }
        },
        async btn_auth() {
            const EMPLYR_ID = JSON.parse(sessionStorage.getItem("userInfo")).emplyr_id;
            const res = await axios.post("http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/common/BTN_AUTH", {CMPNY_ID: this.$route.params.cmpny_id, EMPLYR_ID, MENU_ID: this.menu_id, TYPE: 'Q' })

            this.SELECT_AT = res.data[0].SELECT_AT
            this.NEW_AT = res.data[0].NEW_AT
            this.STRE_AT = res.data[0].STRE_AT
            this.UPDT_AT = res.data[0].UPDT_AT
            this.DELETE_AT = res.data[0].DELETE_AT
            this.EXCEL_UPLOAD_AT = res.data[0].EXCEL_UPLOAD_AT
            this.EXCEL_DWLD_AT = res.data[0].EXCEL_DWLD_AT
            this.PRNTING_AT = res.data[0].PRNTING_AT
            this.ETC01_AT = res.data[0].ETC01_AT
            this.ETC02_AT = res.data[0].ETC02_AT
            this.ETC03_AT = res.data[0].ETC03_AT
        },
        async generateAndDownloadPDF() {
            try {
                await this.exportService.generateAndDownloadPDF();
            } catch (error) {
                console.error('PDF 다운로드 오류:', error);
                alert(error.message || 'PDF 다운로드 중 오류가 발생했습니다.');
            }
        }
    }
}
</script>

<style scoped>
@media print {
  .pagebutton-box {
    display: none;
  }
}
</style>