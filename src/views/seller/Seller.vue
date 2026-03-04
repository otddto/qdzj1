<template>
  <div class="dianjia">
    <el-menu
      :default-active="dangm"
      class="zuocaidan"
      @select="xuanm"
    >
      <el-menu-item index="dishManage">菜品管理</el-menu-item>
      <el-menu-item index="orderManage">订单</el-menu-item>
    </el-menu>

    <div class="youneirong">
      <div class="toubucaozuo">
        <h2>{{ yemingcheng }}</h2>
        <el-button type="primary" plain @click="qiehuan">切换到用户版</el-button>
      </div>

      <div v-if="dangm==='dishManage'" class="caipinguanli">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
          <span></span>
          <el-button type="primary" @click="kaishang">上架新菜品</el-button>
        </div>

        <el-row :gutter="20">
          <el-col :span="24" :md="12" :lg="8" v-for="cai in caipin" :key="cai.id">
            <el-card class="caipinka" :body-style="{padding:'0px'}">
              <div style="position:relative;display:flex;align-items:stretch;">
                <div class="caipintu">
                  <el-image
                    src="https://via.placeholder.com/150"
                    fit="cover"
                    style="width:120px;height:120px;border-radius:4px 0 0 4px;"
                  />
                </div>
                <div style="flex:1;padding:12px;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong class="caipinming">{{ cai.name }}</strong>
                    <el-button type="text" size="small" style="color:#409eff;" @click="bianji(cai)">修改信息</el-button>
                  </div>
                  <div class="caipinjia">￥{{ cai.price }}</div>
                  <div class="caipinmiao">{{ cai.description||'暂无描述' }}</div>
                  <div style="margin-top:10px;text-align:right;">
                    <el-button type="danger" size="small" @click="shanchu(cai.id)">删除</el-button>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <el-dialog :title="tangtitle" v-model="tangkaixia" width="400px">
          <el-form :model="dangqiancai" label-width="80px">
            <el-form-item label="菜品名称">
              <el-input v-model="dangqiancai.name" />
            </el-form-item>
            <el-form-item label="描述">
              <el-input v-model="dangqiancai.description" type="textarea" />
            </el-form-item>
            <el-form-item label="价格">
              <el-input-number v-model="dangqiancai.price" :min="0" :precision="2" />
            </el-form-item>
          </el-form>
          <template #footer>
            <span>
              <el-button @click="tangkaixia=false">取消</el-button>
              <el-button type="primary" @click="baocun">确定</el-button>
            </span>
          </template>
        </el-dialog>
      </div>

      <div v-else-if="dangm==='orderManage'" class="dingdanguanli">
        <el-table :data="dingdan" style="width:100%" stripe>
          <el-table-column prop="customer" label="客户" width="120" align="center" header-align="center"></el-table-column>
          <el-table-column prop="items" label="菜品" min-width="150" align="center" header-align="center">
            <template #default="{row}">
              <span>{{ row.items.join('、') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="total" label="总价" width="90" align="center" header-align="center">
            <template #default="{row}">￥{{ row.total }}</template>
          </el-table-column>
          <el-table-column label="状态" width="100" align="center" header-align="center">
            <template #default="{row}">
              <el-tag :type="zhuangtai(row.status)" effect="dark">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" align="center" header-align="center">
            <template #default="{row}">
              <el-button
                v-if="row.status==='进行中'"
                type="danger"
                size="small"
                @click="quedingche(row)"
              >撤单</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref,reactive,computed} from 'vue'
import {useRouter} from 'vue-router'
import {ElMessageBox,ElMessage} from 'element-plus'

const lu=useRouter()
const dangm=ref('dishManage')

const xuanm=(i)=>{
  dangm.value=i
}

const yemingcheng=computed(()=>{
  return dangm.value==='dishManage'?'菜品管理':'订单管理'
})

const qiehuan=()=>{
  lu.push('/buyer')
}

const caipin=ref(
  Array.from({length:10},(_,i)=>({
    id:i+1,
    name:`菜品${i+1}`,
    price:i+1,
    description:`这是菜品${i+1}`,
  }))
)

const tangkaixia=ref(false)
const tangtitle=ref('')
const dangqiancai=reactive({
  id:null,
  name:'',
  description:'',
  price:0,
})

const kaishang=()=>{
  tangtitle.value='上架新菜品'
  Object.assign(dangqiancai,{id:null,name:'',description:'',price:0})
  tangkaixia.value=true
}

const bianji=(cai)=>{
  tangtitle.value='修改菜品信息'
  Object.assign(dangqiancai,{...cai})
  tangkaixia.value=true
}

const baocun=()=>{
  if(!dangqiancai.name||dangqiancai.price===undefined){
    ElMessage.warning('请填写完整信息')
    return
  }
  if(dangqiancai.id){
    const idx=caipin.value.findIndex(d=>d.id===dangqiancai.id)
    if(idx!==-1){
      caipin.value[idx]={...dangqiancai}
    }
    ElMessage.success('修改成功')
  } else {
    const xinid=Math.max(...caipin.value.map(d=>d.id),0)+1
    caipin.value.push({
      id:xinid,
      name:dangqiancai.name,
      description:dangqiancai.description,
      price:dangqiancai.price,
    })
    ElMessage.success('添加成功')
  }
  tangkaixia.value=false
}

const shanchu=(id)=>{
  ElMessageBox.confirm('确认删除该菜品吗？','提示',{
    confirmButtonText:'确定',
    cancelButtonText:'取消',
    type:'warning',
  }).then(()=>{
    caipin.value=caipin.value.filter(d=>d.id!==id)
    ElMessage.success('删除成功')
  }).catch(()=>{})
}

const dingdan=ref([
  {id:1,customer:'张先生',items:['菜品1','菜品3','菜品5'],total:18,status:'已撤单'},
  {id:2,customer:'王女士',items:['菜品2','菜品4'],total:12,status:'已完成'},
  {id:3,customer:'李先生',items:['菜品6','菜品7','菜品8','菜品9'],total:30,status:'进行中'},
  {id:4,customer:'赵女士',items:['菜品10','菜品1'],total:11,status:'进行中'},
])

const zhuangtai=(status)=>{
  switch(status){
    case '已完成': return 'success'
    case '进行中': return 'warning'
    case '已撤单': return 'danger'
    default: return 'info'
  }
}

const quedingche=(order)=>{
  ElMessageBox.confirm(`确认撤单：${order.customer} 的订单？`,'提示',{
    confirmButtonText:'确定撤单',
    cancelButtonText:'取消',
    type:'warning',
  }).then(()=>{
    order.status='已撤单'
    ElMessage.success('已撤单')
  }).catch(()=>{})
}
</script>

<style scoped>
.dianjia {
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
}
.caipinming {
  font-size: 16px;
  font-weight: bold;
}
.caipinjia {
  font-size: 16px;
  color: red;
  font-weight: bold;
  margin: 8px 0;
}
.caipinmiao {
  font-size: 14px;
  color: #666;
}
</style>