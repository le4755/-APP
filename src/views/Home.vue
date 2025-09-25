<template>
  <div class="page-body">
    <!-- 头部 -->
    <van-nav-bar
      fixed
      z-index="1000"
      @click-left="onClickLeft"
      @click-right="onClickRight"
    >
      <template #title>
        <span class="top-title">新闻头条</span>
        <van-icon name="replay" color="#fff" size="18" @click="replay" />
      </template>
      <template #left>
        <van-icon name="envelop-o" color="#fff" size="22" />
      </template>
      <template #right>
        <van-icon name="search" color="#fff" size="22" />
      </template>
    </van-nav-bar>

    <!-- 分类导航 -->
    <van-tabs
      v-model:active="active"
      background="#F4F5F6"
      sticky
      offset-top="46"
      title-active-color="#EE0A24"
      @change="tabsChange"
    >
      <van-tab
        v-for="tab in tabsList"
        :key="tab.key"
        :title="tab.name"
        :name="tab.key"
      >
        <div class="tab-views">
          <news-card
            v-for="news in result"
            :key="news.uniquekey"
            :title="news.title"
            :author="news.author_name"
            :date="news.date"
            :pic="news.thumbnail_pic_s"
            @click="onClickNews(news.uniquekey)"
          >
          </news-card>
        </div>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script lang="ts">
import { ref } from "vue";
import tabs from "../hooks/tabs";
import sendhttp from "../hooks/sendhttp";
import NewsCard from "../components/NewsCard.vue";
import { useRoute, useRouter } from "vue-router";
export default {
  name: "Home",
  components: {
    "news-card": NewsCard,
  },
  setup() {
    const router = useRouter();

    const active = ref("top");
    const tabsList = ref(tabs);

    //获取新闻数据
    const { result, tabsChange, replay } = sendhttp(
      "/api/toutiao/index",
      active.value
    );

    //导航栏左侧按钮点击事件
    const onClickLeft = () => {
      router.push({
        path: "message",
      });
    };

    //导航栏右侧按钮点击事件
    const onClickRight = () => {
      router.push({
        path: "search",
      });
    };

    //点击新闻
    const onClickNews = (id: string) => {
      router.push({
        path: "details",
        query: {
          id,
        },
      });
    };

    return {
      active,
      replay,
      tabsList,
      tabsChange,
      result,
      onClickLeft,
      onClickRight,
      onClickNews,
    };
  },
};
</script>

<style scoped>
.van-nav-bar {
  background-color: #d43d3d;
}
.top-title {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  margin-right: 5px;
}
.van-tabs {
  top: 46px;
}
</style>
