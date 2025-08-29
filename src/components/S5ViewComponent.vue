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
            <!-- 첫 번째 차트 영역 -->
            <div class="row chart-row">
                <slot name="chartComponent"></slot>
            </div>
            <!-- 두 번째 차트 영역 -->
            <div class="row chart-row">
                <slot name="chartComponent2"></slot>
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
