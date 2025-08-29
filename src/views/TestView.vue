// src/views/TabContent1.vue
<template>
  <div class="contents-wrap"> <!-- 업무영역 -->
    <div class="page-common">
      <div class="left">
        <h1 class="pagetitle-box">
          <a href="#" title="즐겨찾기" class="bookmark"></a>
          디자인 템플릿
        </h1>
        <ul class="navi-box">
            <li><a href="#" title="홈">홈</a></li>
            <li><a href="#" title="홈">1depth</a></li>
            <li><a href="#" title="홈">2depth</a></li>
        </ul>
      </div> <!--// left end-->
      <div class="right">
        <div class="pagebutton-box">
          <ul>
            <li><a href="#" title="팝업버튼" @click="Pop_open">팝업버튼</a></li>
            <li><a href="#" title="공통버튼">공통버튼</a></li>
            <li><a href="#" title="공통버튼">공통버튼</a></li>
            <li><a href="#" title="인쇄" class="navy btn-print">인쇄</a></li>
            <li><a href="#" title="수정" class="navy btn-edit">수정</a></li>
            <li><a href="#" title="수정" class="navy btn-plus">추가</a></li>
            <li><a href="#" title="삭제" class="navy btn-delete">삭제</a></li>
            <li><a href="#" title="저장" class="navy btn-save">저장</a></li>
            <li><a href="#" title="엑셀 다운로드" class="btn-excel">엑셀 다운로드</a></li>
          </ul>
        </div>
      </div> <!--// right end-->
    </div> <!--// page-common end -->

    <div class="page-contents">
      <div class="search-wrap"> <!-- 검색 전체 영역 -->
        <section class="search-box">
          <div class="left">
            <dl>
              <dt><label for="">select</label></dt>
              <dd>
                <div class="select-wrap">
                  <select id="" name="" class="select">
                      <option>select 1</option>
                      <option>select 1</option>
                      <option>select 1</option>
                  </select>
                  <span class="select-arrow"></span>
                </div>
              </dd> 
            </dl>
            <dl>
              <dt>
                <label for="check">체크박스</label>
              </dt>
              <dd class="checkbox">
                <input type="checkbox" name="checkbox" id="check">
              </dd>
            </dl>
            <dl>
              <dt>선택</dt>
              <dd class="radio-box">
                <input type="radio" name="radio" id="yes">
                <label for="yes" class="mg-l6">yes</label>
                <input type="radio" name="radio" id="no">
                <label for="no" class="mg-l6">no</label>
              </dd>
            </dl>
            <dl>
              <dt><label for="">text</label></dt>
              <dd><input type="text" name="text" class=""></dd>
            </dl>
            <dl>
              <dt>첨부파일</dt>
              <dd>
                <fieldset>
                    <div class="file-box">
                        <label for="" class="hide">첨부</label>
                        <input type="text" class="upload-nm" placeholder="파일선택" value="" disabled="disabled">
                        <label for="ex_filename" class="file-nm">첨부</label>
                        <input type="file" id="ex_filename" name="" class="upload-hd">
                    </div>
                </fieldset>
              </dd>
            </dl>
            <dl>
              <dt><label for="">버튼</label></dt>
              <dd><input type="button" name="button" value="버튼"></dd>
            </dl>
            <dl>
              <dt><label for="">검색</label></dt>
              <dd>
                <div class="input-srch">
                  <input type="text" name="" id="">
                  <a href="#a" class="btn-srch"></a>
                </div>
              </dd>
            </dl>
            <dl>
              <dt>Date</dt>
                <dd>
                  <div>
                    <ul class="date-box">
                      <li>
                        <input type="date" id="fromDate_1" class="cal-date">
                        <span class="ico-cal"></span>
                        <label for="fromDate_1" class="hide">시작일</label>
                      </li>
                      <li>&nbsp;~&nbsp;</li>
                      <li>
                        <input type="date" id="toDate_1" class="cal-date">
                        <span class="ico-cal"></span>
                        <label for="toDate_1" class="hide">종료일</label>
                      </li>
                    </ul>
                  </div>
                </dd>
            </dl>
          </div>
          <div class="right">
            <ul>
              <li><a href="#" class="btn-search" title="검색"></a></li>
              <li><a href="#" class="btn-reset" title="새로고침"></a></li>
              <li><a href="#" class="btn-allsearch" title="상세검색"></a></li>
            </ul>
          </div>
        </section> <!--// seach-box end -->
      </div> <!--// seach-wrap end -->
      <div class="section-wrap row"> <!-- 섹션 전체 영역 -->
        <section class="wp30"> <!-- width 30% 조정 -->
          <div class="grid-tit">
            <div class="tit">
                <h3>트리메뉴 타이틀</h3>
            </div>
            <!-- <ul class="grid-btn">
              <li><a href="#" title="추가">추가</a></li>
              <li><a href="#" title="삭제">삭제</a></li>
              <li><a href="#" title="엑셀 다운로드" class="btn-excell">엑셀 다운로드</a></li>
            </ul> -->
          </div>
          <div class="grid-wrap">
            <dl>
              <dt>tree</dt>
              <dd>
                <ul>
                  <li class="tree">
                    <a>상위메뉴1</a>
                    <ul class="none">
                      <li>메뉴1-1</li>
                      <li>메뉴1-2</li>
                      <li>메뉴1-3</li>
                    </ul>
                  </li>
                  
                  <li class="tree">
                    <a>상위메뉴2</a>
                    <ul class="none">
                      <li>메뉴2-1</li>
                      <li>메뉴2-2</li>
                      <li>메뉴2-3</li>
                    </ul>
                  </li>
                </ul>
              </dd>
            </dl>
            <AdvancedSelect
              v-model="secondValue"
              :disabled="disabled"
              >
              <option value="1">Text</option>
              <option value="2">Text 2</option>
            </AdvancedSelect>
          </div>
        </section>
        <section>
          <div class="grid-tit">
            <div class="tit">
                <h3>그리드 타이틀</h3>
                <p class="total-txt">
                  <span>총</span>
                  <span>5</span>
                  <!-- 개발 --> 
                  <!-- <input type="text" name="" id=""> -->
                  <span>건</span>
                </p>
            </div>
            <!-- <ul class="grid-btn">
              <li><a href="#" title="추가">추가</a></li>
              <li><a href="#" title="삭제">삭제</a></li>
              <li><a href="#" title="엑셀 다운로드" class="btn-excell">엑셀 다운로드</a></li>
            </ul> -->
          </div>
          <div class="grid-wrap">
            <table class="table-list">
              <caption>Table List</caption>
              <colgroup>
                  <col class="wp5">
                  <col class="wp45">
                  <col class="wp15">
                  <col class="wp10">
                  <col class="wp15">
              </colgroup>
              <thead>
                  <tr>
                      <th>순번</th>
                      <th>제목</th>
                      <th>작성자</th>
                      <th>날짜</th>
                      <th>버튼</th>
                  </tr>
              </thead>
              <tbody>
                  <tr>
                      <td>1</td>
                      <td class="ta-l">테이블 리스트 테스트</td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>2</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>3</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
                  <tr>
                      <td>4</td>
                      <td></td>
                      <td>홍길동</td>
                      <td>2022.02.22</td>
                      <td><a href="#" title="버튼" class="btn">버튼</a></td>
                  </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div> <!--// section-wrap end -->
     
    </div> <!--// page-contents end -->
    <PopupComponent :isModalOpen="isModalOpen">
            <template #modal-search>
                <section class="search-box">
                    <SearchComponent :dataArray="p_s_array" />
                </section>
            </template>
            <template #modal-content>
                <MonoGridComponent :grid_id="p_grid_id" :grid_columns="p_g_array" :grid_size="p_grid_size"
                    :grid_title="p_grid_title" :grid_url="p_url" />
            </template>
        </PopupComponent>
  </div> <!--// contents-wrap end -->
</template>
<script>
import PopupComponent from '@/components/PopupComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';
let button_count = 0
export default {
  components: {
    PopupComponent,
    SearchComponent,
    MonoGridComponent
  },
  data() {
    return {
      isModalOpen: false,
      p_s_array: [
        { name: '그룹명', type: 'text', column: 'AUTHOR_NM' },
        { name: '사용여부', type: 'list', column: 'USE_AT', options: [{ value: '', label: '전체' }, { value: 'Y', label: '사용' }, { value: 'N', label: '미사용' }] },
      ],
      p_url: "http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/common/SMA030",
      p_grid_id: 'table1',
      p_grid_size: { height: '500px', width: '500px' },
      p_grid_title: '그룹 목록',
      p_g_array: [
        { field: 'row', width: '3px', formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false },
        { title: 'STAT', field: 'STAT', visible: false },
        { title: 'INDEX', field: 'G_INDEX', visible: false },
        {
          title: '그룹코드', width: '10px', field: 'AUTHOR_CODE', editor: 'input', editable: gridcol.reteditable, validator: "required", hozAlign: 'center',
        },
        { title: '그룹명', width: '30px', field: 'AUTHOR_NM', editor: 'input', hozAlign: 'left', },
        {
          title: '사용여부', width: '5px', field: 'USE_AT', editor: "select", hozAlign: 'center',
          editorParams: { values: gridcol.editorValues },
          formatter: gridcol.showcboText,
          formatterParams: gridcol.editorValues,
        },
        { title: '비고', width: '50px', field: 'RM', editor: "input", hozAlign: 'left', },
        { title: '등록일시', field: 'REGIST_DT', editor: "input", editable: false, visible: false },
        { title: '등록자ID', field: 'REGISTER_ID', editor: "input", editable: false, visible: false },
      ],
    }
  },
  methods: {
    oepnModal() {
      this.isModalOpen = !this.isModalOpen
    },
    Pop_open(){
            this.$store.dispatch('updatePC', button_count++)
    },
  }
}

</script>