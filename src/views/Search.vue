<template>
  <div class="search">
    <!-- 搜索框 -->
    <van-search
      v-model="keywords"
      shape="round"
      placeholder="请输入你感兴趣的"
      show-action
      action-text="搜索"
      @cancel="onClickRight">
      <template #left>
        <van-icon name="arrow-left" @click="onClickLeft" style="margin-right:10px"/>
      </template>
    </van-search>

    <!-- 搜索记录 -->
    <div class="search-history">
      <div class="search-history-title">
        <span>搜索记录</span>
        <van-icon name="delete-o" @click="clear" />
      </div>
      <div>
        <van-tag v-for="(kw,index) in list" :key="index" closeable size="medium" type="primary" @close="delTag(index)">
          {{kw}}
        </van-tag>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { Dialog } from 'vant';
export default {
  setup() {
    const keywords = ref('')
    const list = ref(['千锋教育','前端教程'])

    //点击导航栏左侧按钮
    const onClickLeft = () => {
      window.history.back()
    }

    //点击导航栏右侧搜索按钮
    const onClickRight = () => {
      list.value.push(keywords.value)
      console.log(keywords)
    }

    //删除搜索记录
    const delTag = (index) => {
      list.value.splice(index,1)
    }

    //清空搜索记录
    const clear = () => {
      Dialog.confirm({
        message: '确定要清空记录吗？',
      }).then(() => {
          list.value = []
      }).catch(() => {});
    }

    return {
      keywords,
      onClickLeft,
      delTag,
      clear,
      onClickRight,
      list
    }
  }
}
</script>

<style scoped>
.van-search{
  border-bottom: 1px solid #eee;
}
.search-history{
  box-sizing: border-box;
  padding: 0px 15px;
  margin-top: 10px ;
}
.search-history-title{
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.search-history-title>span{
  font-size: 14px;
}
.van-tag{
  margin: 6px 8px;
}
</style>