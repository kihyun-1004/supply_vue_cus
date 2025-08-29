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
            <slot name="gridComponent"></slot>
        </div>
    </div>
</template>

<script>
import BookMark from '@/components/BookMarkComponent.vue';

export default {
    created() {
        const meta = this.$router.currentRoute.value.meta;
        
        if (meta && typeof meta.pathfullname === 'string') {
            this.pathArray = meta.pathfullname.split('>');
        } else {
            // HomeView.vue 같이 pathfullname이 없는 경우를 위한 기본값
            this.pathArray = ['HOME'];
        }
    },
    setup() {
        let showAt = true;

        return {
            showAt,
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