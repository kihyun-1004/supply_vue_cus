<template>
    <div class="contents-wrap">
        <div class="page-common">
            <div class="left">
                <h1 class="pagetitle-box">
                    <BookMark></BookMark>
                    {{ viewNm }}
                </h1>
                <ul class="navi-box">
                    <li v-for="(p, index) in this.pathArray" :key="index"><a>{{ p }}</a></li>
                </ul>
            </div>
            <div class="right">
                <div class="pagebutton-box">
                    <ul>
                        <slot name="buttonComponent"></slot>
                    </ul>
                </div>
            </div>
        </div>
        <div class="page-contents">
            <div class="search-wrap">
                <section class="search-box" ref="searchBox">
                    <slot name="searchComponent"></slot>
                </section>
            </div>
            <!-- 차트와 그리드 영역 추가 -->
            <div class="chart-and-grid-wrap">
                <!-- 차트 영역 추가 -->  
                <div class="chart-wrap">
                    <slot name="chartComponent"></slot>
                </div>
                <!-- 그리드 영역 추가 -->   
                <div class="grid-wrap">
                    <slot name="gridComponent"></slot>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import BookMark from '@/components/BookMarkComponent.vue';
import { ref, onMounted } from 'vue';
import store from '@/store';

export default {
    created() {
        if (this.$router.currentRoute.value.meta != undefined) {
            const pathValue = this.$router.currentRoute.value.meta.pathfullname;
            this.pathArray = pathValue.split('>');
        }
    },
    setup() {
        const searchBox = ref(null);
        let showAt = true;

        const handleScroll = () => {
            if(searchBox.value != null){
                const scrollHeight = searchBox.value.scrollHeight;
                const clientHeight = searchBox.value.clientHeight;
                
                if (searchBox.value.className == 'search-box' && (scrollHeight > clientHeight)) {
                    showAt = true;
                } 
                else if(searchBox.value.className == 'search-box' && scrollHeight == clientHeight) {
                    showAt = false;
                }
                store.commit('setShowAllsearch', showAt);
            }
        };

        onMounted(() => {
            const resizeObserver = new ResizeObserver(handleScroll);
            resizeObserver.observe(searchBox.value);
        });

        return {
            searchBox,
            showAt,
            handleScroll,
        }
    },
    data() {
        return {
            pathArray: [],
        }
    },
    components: {
        BookMark
    },
    props: {
        viewNm: {
            default: () => ''
        }
    },
}
</script>

<style scoped>
/* 차트와 그리드 전체 영역 스크롤 설정 */
.chart-and-grid-wrap {
    height: calc(100vh - 300px); /* 헤더, MDI, 푸터, 검색영역, 여백 제외 */
    overflow-y: auto;
    overflow-x: hidden;
    padding: 10px 0;
}

/* 차트와 그리드 영역의 간격 조정 */
.chart-wrap {
    margin-bottom: 20px;
}

/* 그리드 영역 스크롤 설정 */
.grid-wrap {
    overflow-y: auto;
    overflow-x: hidden;
    position: relative;
    max-height: calc(100vh - 500px); /* 차트 영역을 제외한 남은 공간 */
}

/* row 클래스 스타일 (사용자가 변경한 클래스명) */
.row {
    margin: 10px 0;
    width: 100%;
    overflow: hidden;
    position: relative;
}

/* 그리드 내부 요소들의 스크롤 처리 - 기존 및 새로운 그리드 컴포넌트 모두 지원 */
.grid-wrap :deep(.tabulator), 
.row :deep(.tabulator) {
    width: 100% !important;
    max-width: 100% !important;
    overflow-x: auto !important;
    overflow-y: auto !important;
}

.grid-wrap :deep(.tabulator-table),
.row :deep(.tabulator-table) {
    width: 100% !important;
}

.grid-wrap :deep(.tabulator-tableholder),
.row :deep(.tabulator-tableholder) {
    overflow-x: auto !important;
    overflow-y: auto !important;
    max-height: none; /* 그리드 내부 높이 제한 제거 (외부에서 제어) */
}

/* 스크롤바 스타일 개선 */
.grid-wrap :deep(.tabulator-tableholder)::-webkit-scrollbar,
.row :deep(.tabulator-tableholder)::-webkit-scrollbar {
    width: 12px;
    height: 12px;
}

.grid-wrap :deep(.tabulator-tableholder)::-webkit-scrollbar-track,
.row :deep(.tabulator-tableholder)::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 6px;
}

.grid-wrap :deep(.tabulator-tableholder)::-webkit-scrollbar-thumb,
.row :deep(.tabulator-tableholder)::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 6px;
}

.grid-wrap :deep(.tabulator-tableholder)::-webkit-scrollbar-thumb:hover,
.row :deep(.tabulator-tableholder)::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}

/* chart-and-grid-wrap 스크롤바 스타일 */
.chart-and-grid-wrap::-webkit-scrollbar {
    width: 12px;
}

.chart-and-grid-wrap::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 6px;
}

.chart-and-grid-wrap::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 6px;
}

.chart-and-grid-wrap::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}

/* grid-wrap 스크롤바 스타일 */
.grid-wrap::-webkit-scrollbar {
    width: 12px;
}

.grid-wrap::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 6px;
}

.grid-wrap::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 6px;
}

.grid-wrap::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}

/* 반응형 레이아웃을 위한 추가 스타일 */
@media print {
    .chart-wrap, .grid-wrap {
        page-break-inside: avoid;
        margin: 10px 0;
    }
    
    .grid-wrap :deep(.tabulator-tableholder),
    .row :deep(.tabulator-tableholder) {
        max-height: none !important;
        overflow: visible !important;
    }
    
    .chart-and-grid-wrap,
    .grid-wrap {
        height: auto !important;
        overflow: visible !important;
    }
}

/* 모바일 대응 */
@media (max-width: 768px) {
    .chart-and-grid-wrap {
        height: calc(100vh - 250px);
    }
    
    .grid-wrap {
        max-height: calc(100vh - 400px);
    }
    
    .grid-wrap :deep(.tabulator-tableholder),
    .row :deep(.tabulator-tableholder) {
        max-height: 300px;
    }
}
</style> 