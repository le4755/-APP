<template>
  <div>
      <!-- 导航栏 -->
      <van-nav-bar
        title="私信"
        fixed
        left-arrow
        @click-left="onClickLeft">
        <template #left>
            <van-icon name="arrow-left" size="16" color="#999" />
        </template>
      </van-nav-bar>

      <!-- 留言列表 -->
      <div class="message-list">
        <van-cell v-for="(msg,index) in list" :key="index" :value="msg.date">
            <!-- 使用 title 插槽来自定义标题 -->
            <template #title>
                <van-badge :dot="!msg.read">
                    <span class="custom-title">{{msg.name}}</span>
                </van-badge>
            </template>
            <template #label>
                <span class="msg-content">{{msg.content}}</span>
            </template>
        </van-cell>
      </div>

  </div>
</template>

<script>
import { ref } from 'vue';
import messageData from '../hooks/messageData';
export default {
    setup(){

        const list = ref(messageData)

        const onClickLeft = () => {
            window.history.back()
        }

        return {
            onClickLeft,
            list
        }
    }
}
</script>

<style scoped>
.message-list{
    margin-top: 50px ;
}
.msg-content{
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
}
</style>