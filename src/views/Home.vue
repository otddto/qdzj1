<template>
  <div class="zhuye">
    <h1 class="pinpai">吃了吗您</h1>
    <el-button type="primary" size="large" @click="qdl" class="tiyan">
      立即体验
    </el-button>
  </div>
</template>

<script setup>
import {useRouter} from 'vue-router'
const lu=useRouter()
const qdl=()=>{
  lu.push('/login')
}
</script>

<style scoped>
.zhuye {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f5f7fa;
}
.pinpai {
  font-size: 4rem;
  font-weight: bold;
  color: #409eff;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
}
.tiyan {
  font-size: 1.5rem;
  padding: 20px 40px;
}
</style>