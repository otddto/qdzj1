<template>
  <div class="maijia">
    <el-menu
      :default-active="dangm"
      class="zuocaidan"
      @select="xuanm"
    >
      <el-menu-item index="order">点餐</el-menu-item>
      <el-menu-item index="cart">购物车</el-menu-item>
      <el-menu-item index="history">订单历史</el-menu-item>
    </el-menu>

    <div class="youneirong">
      <div class="toubucaozuo">
        <h2 v-if="dangm==='order'">点餐</h2>
        <h2 v-else-if="dangm==='cart'">购物车</h2>
        <h2 v-else-if="dangm==='history'">订单历史</h2>
        <el-button type="primary" plain @click="qiehuan">切换到店家版</el-button>
      </div>

      <div v-if="dangm==='order'" class="diancanqu">
        <el-row :gutter="20">
          <el-col :span="24" :md="12" :lg="8" v-for="cai in caipin" :key="cai.id">
            <el-card class="caipinka" :body-style="{padding:'0px'}">
              <div style="display:flex;align-items:stretch;">
                <div class="caipintu">
                  <el-image
                    src="https://via.placeholder.com/150"
                    fit="cover"
                    style="width:120px;height:120px;border-radius:4px 0 0 4px;"
                  />
                </div>
                <div style="flex:1;padding:12px;display:flex;flex-direction:column;justify-content:space-between;">
                  <div>
                    <strong class="caipinming">{{ cai.name }}</strong>
                    <div class="caipinjia" style="color:red;font-weight:bold;">￥{{ cai.price }}</div>
                  </div>
                  <div class="caipindi">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <div class="zishuliang">
                        <el-button type="danger" size="small" @click="jian(cai)">-</el-button>
                        <span class="slshu">{{ cai.quantity }}</span>
                        <el-button type="danger" size="small" @click="jia(cai)">+</el-button>
                      </div>
                      <el-button type="primary" size="small" @click="jiache(cai)">
                        添加至购物车
                      </el-button>
                    </div>
                    <div class="zuiduotishi">最多下单99份</div>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>

      <div v-else-if="dangm==='cart'" class="gouwiqu">
        <el-table :data="gouche" style="width:100%" stripe>
          <el-table-column prop="name" label="菜品" min-width="150" align="center" header-align="center"></el-table-column>
          <el-table-column label="单价" width="90" align="center" header-align="center">
            <template #default="{row}">￥{{ row.price }}</template>
          </el-table-column>
          <el-table-column label="数量" width="160" align="center" header-align="center">
            <template #default="{row}">
              <div class="cheshuliang">
                <el-button type="danger" size="small" @click="chejian(row)">-</el-button>
                <span class="slshu">{{ row.quantity }}</span>
                <el-button type="danger" size="small" @click="chejia(row)">+</el-button>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="小计" width="90" align="center" header-align="center">
            <template #default="{row}">￥{{ row.price*row.quantity }}</template>
          </el-table-column>
          <el-table-column label="操作" width="90" align="center" header-align="center">
            <template #default="{row}">
              <el-button type="danger" size="small" @click="shanchu(row.productId)">移除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="chedi">
          <div class="zongjia">总价：<span style="color:red;font-weight:bold;">￥{{ zongjia }}</span></div>
          <el-button type="danger" size="large" @click="xiadan">下单</el-button>
        </div>
      </div>

      <div v-else-if="dangm==='history'" class="lishiqu">
        <el-table :data="dingdan" style="width:100%" stripe>
          <el-table-column prop="id" label="订单号" width="180" align="center" header-align="center"></el-table-column>
          <el-table-column label="总价" width="100" align="center" header-align="center">
            <template #default="{row}">￥{{ row.total }}</template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="120" align="center" header-align="center">
            <template #default="{row}">
              <el-tag :type="zhuangtai(row.status)">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="商品明细" min-width="250" align="center" header-align="center">
            <template #default="{row}">
              {{ mingxi(row.items) }}
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="下单时间" min-width="180" align="center" header-align="center"></el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref,reactive,computed,watch} from 'vue'
import {useStore} from 'vuex'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'

const cang=useStore()
const lu=useRouter()
const dangm=ref('order')

const xuanm=(i)=>{
  dangm.value=i
}

const qiehuan=()=>{
  lu.push('/seller')
}

const caipin=reactive(
  Array.from({length:10},(_,i)=>({
    id:i+1,
    name:`菜品${i+1}`,
    price:i+1,
    quantity:1,
  }))
)

const jia=(cai)=>{ if(cai.quantity<99)cai.quantity++ }
const jian=(cai)=>{ if(cai.quantity>1)cai.quantity-- }

const jiache=(cai)=>{
  const shangpin={id:cai.id,name:cai.name,price:cai.price}
  cang.dispatch('cart/addToCart',{product:shangpin,quantity:cai.quantity})
  ElMessage.success(`已添加 ${cai.quantity} 份 ${cai.name} 到购物车`)
}

const gouche=computed(()=>cang.state.cart.items)
const zongjia=computed(()=>cang.getters['cart/cartTotal'])

const chejia=(hang)=>{
  if(hang.quantity<99){
    cang.dispatch('cart/updateQuantity',{productId:hang.productId,quantity:hang.quantity+1})
  }
}
const chejian=(hang)=>{
  if(hang.quantity>1){
    cang.dispatch('cart/updateQuantity',{productId:hang.productId,quantity:hang.quantity-1})
  }
}
const shanchu=(pid)=>{
  cang.dispatch('cart/removeFromCart',pid)
}

const xiadan=()=>{
  if(gouche.value.length===0){
    ElMessage.warning('购物车是空的')
    return
  }
  cang.dispatch('order/createOrder')
  ElMessage.success('订单已创建')
  dangm.value='history'
}

const dingdan=computed(()=>cang.state.order.orders)

const mingxi=(items)=>{
  if(!items||items.length===0)return '无'
  return items.map(item=>`${item.name}x${item.quantity}`).join(', ')
}

const zhuangtai=(status)=>{
  switch(status){
    case '已完成': return 'success'
    case '待支付': return 'warning'
    case '已撤单': return 'danger'
    default: return 'info'
  }
}

watch(dangm,(xin)=>{
  if(xin==='history'){
    cang.dispatch('order/fetchOrders')
  }
},{immediate:true})
</script>

<style scoped>
.maijia {
  display: flex;
  min-height: calc(100vh - 60px);
}
.zuocaidan {
  width: 200px;
  border-right: 1px solid #dcdfe6;
}
.youneirong {
  flex: 1;
  padding: 20px;
  background-color: #f5f7fa;
}
.toubucaozuo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.toubucaozuo h2 {
  margin: 0;
}
.caipinka {
  margin-bottom: 20px;
  transition: box-shadow 0.3s;
}
.caipinka:hover {
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}
.caipinming {
  font-size: 16px;
  font-weight: bold;
  line-height: 1.5;
}
.caipinjia {
  font-size: 16px;
  color: red;
  font-weight: bold;
  margin-top: 4px;
}
.caipindi {
  margin-top: 10px;
}
.zishuliang {
  display: flex;
  align-items: center;
  gap: 4px;
}
.zishuliang .el-button {
  background-color: #f56c6c;
  border-color: #f56c6c;
  color: white;
}
.zishuliang .el-button:hover {
  background-color: #f78989;
  border-color: #f78989;
}
.slshu {
  min-width: 30px;
  text-align: center;
  font-size: 16px;
}
.zuiduotishi {
  font-size: 12px;
  color: #666;
  margin-top: 4px;
}
.gouwiqu .el-table {
  margin-bottom: 20px;
}
.cheshuliang {
  display: flex;
  align-items: center;
  gap: 4px;
  justify-content: center;
}
.cheshuliang .el-button {
  background-color: #f56c6c;
  border-color: #f56c6c;
  color: white;
  padding: 5px 10px;
}
.chedi {
  border: 2px solid #dcdfe6;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
}
.zongjia {
  font-size: 18px;
}
.lishiqu .el-table {
  margin-top: 10px;
}
</style>