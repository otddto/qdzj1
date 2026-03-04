<template>
  <div class="select-container">
    <h2>请选择您的身份</h2>
    <div class="cards">
      <el-card class="card" @click="gotoseller">
        <h3>我是店家</h3>
        <p>管理商品、处理订单</p>
      </el-card>
      <el-card class="card" @click="gotobuyer">
        <h3>我是用户</h3>
        <p>浏览商品、下单购买</p>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const gotoseller = () => {
  router.push('/seller')
}

const gotobuyer = () => {
  router.push('/buyer')
}
</script>

<style scoped>
.select-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f5f7fa;
}
.cards {
  display: flex;
  gap: 40px;
  margin-top: 40px;
}
.card {
  width: 200px;
  height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: transform 0.3s;
}
.card:hover {
  transform: scale(1.05);
}
</style>