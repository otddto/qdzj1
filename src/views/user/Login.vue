<template>
  <div class="dengluyemian">
    <el-card class="dengluka">
      <div class="biaoqian">
        <span
          :class="['bq', {xuanzhong: moshi==='login'}]"
          @click="moshi='login'"
        >登录</span>
        <span
          :class="['bq', {xuanzhong: moshi==='register'}]"
          @click="moshi='register'"
        >注册</span>
      </div>

      <el-form v-if="moshi==='login'" :model="denglubiao" ref="dengluref" label-width="0">
        <el-form-item prop="username" :rules="[{required:true,message:'请输入账号'}]">
          <el-input v-model="denglubiao.username" placeholder="账号" prefix-icon="User" />
        </el-form-item>
        <el-form-item prop="password" :rules="[{required:true,message:'请输入密码'}]">
          <el-input v-model="denglubiao.password" type="password" placeholder="密码" prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="qudenglu" style="width:100%">登录</el-button>
        </el-form-item>
        <div class="dibulianjie">
          <el-link type="primary" @click="moshi='forgot'">忘记密码？</el-link>
        </div>
      </el-form>

      <el-form v-else-if="moshi==='register'" :model="zhucebiao" ref="zhuceref" label-width="0">
        <el-form-item prop="username" :rules="[{required:true,message:'请输入账号'}]">
          <el-input v-model="zhucebiao.username" placeholder="账号" prefix-icon="User" />
        </el-form-item>
        <el-form-item prop="password" :rules="[{required:true,message:'请输入密码'}]">
          <el-input v-model="zhucebiao.password" type="password" placeholder="密码" prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item prop="quedingmima" :rules="[
          {required:true,message:'请确认密码'},
          {validator:(rule,value,callback)=>{
            if(value!==zhucebiao.password) {
              callback(new Error('两次输入的密码不一致'))
            } else {
              callback()
            }
          },trigger:'blur'}
        ]">
          <el-input v-model="zhucebiao.quedingmima" type="password" placeholder="确认密码" prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="quzhuce" style="width:100%">注册</el-button>
        </el-form-item>
        <div class="dibulianjie">
          <el-link type="primary" @click="moshi='login'">返回登录</el-link>
        </div>
      </el-form>

      <el-form v-else-if="moshi==='forgot'" :model="wangjibiao" ref="wanjiref" label-width="0">
        <el-form-item prop="username" :rules="[{required:true,message:'请输入账号'}]">
          <el-input v-model="wangjibiao.username" placeholder="账号" prefix-icon="User" />
        </el-form-item>
        <el-form-item prop="yuanmima" :rules="[{required:true,message:'请输入原密码'}]">
          <el-input v-model="wangjibiao.yuanmima" type="password" placeholder="原密码" prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item prop="xinmima" :rules="[{required:true,message:'请输入新密码'}]">
          <el-input v-model="wangjibiao.xinmima" type="password" placeholder="新密码" prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item prop="quedingxinmima" :rules="[
          {required:true,message:'请确认新密码'},
          {validator:(rule,value,callback)=>{
            if(value!==wangjibiao.xinmima) {
              callback(new Error('两次输入的密码不一致'))
            } else {
              callback()
            }
          },trigger:'blur'}
        ]">
          <el-input v-model="wangjibiao.quedingxinmima" type="password" placeholder="确认新密码" prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="qugaimi" style="width:100%">确认修改</el-button>
        </el-form-item>
        <div class="dibulianjie">
          <el-link type="primary" @click="moshi='login'">返回登录</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import {ref,reactive} from 'vue'
import {ElMessage} from 'element-plus'
import {useRouter} from 'vue-router'

const lu=useRouter()
const moshi=ref('login')

const denglubiao=reactive({
  username:'',
  password:''
})
const dengluref=ref()

const zhucebiao=reactive({
  username:'',
  password:'',
  quedingmima:''
})
const zhuceref=ref()

const wangjibiao=reactive({
  username:'',
  yuanmima:'',
  xinmima:'',
  quedingxinmima:''
})
const wanjiref=ref()

const moniyonghu=[
  {username:'admin',password:'123456'}
]

const qudenglu=async()=>{
  if(!dengluref.value)return
  await dengluref.value.validate((valid)=>{
    if(valid) {
      const yonghu=moniyonghu.find(u=>u.username===denglubiao.username&&u.password===denglubiao.password)
      if(yonghu) {
        ElMessage.success('登录成功')
        localStorage.setItem('token','mock-token')
        localStorage.setItem('user',JSON.stringify({username:yonghu.username}))
        lu.push('/select')
      } else {
        ElMessage.error('账号或密码错误')
      }
    }
  })
}

const quzhuce=async()=>{
  if(!zhuceref.value)return
  await zhuceref.value.validate((valid)=>{
    if(valid) {
      const yicun=moniyonghu.some(u=>u.username===zhucebiao.username)
      if(yicun) {
        ElMessage.error('账号已存在')
        return
      }
      moniyonghu.push({
        username:zhucebiao.username,
        password:zhucebiao.password
      })
      ElMessage.success('注册成功，请登录')
      zhucebiao.username=''
      zhucebiao.password=''
      zhucebiao.quedingmima=''
      moshi.value='login'
    }
  })
}

const qugaimi=async()=>{
  if(!wanjiref.value)return
  await wanjiref.value.validate((valid)=>{
    if(valid) {
      const yonghu=moniyonghu.find(u=>u.username===wangjibiao.username)
      if(!yonghu) {
        ElMessage.error('账号不存在')
        return
      }
      if(yonghu.password!==wangjibiao.yuanmima) {
        ElMessage.error('原密码错误')
        return
      }
      if(wangjibiao.xinmima!==wangjibiao.quedingxinmima) {
        ElMessage.error('新密码两次输入不一致')
        return
      }
      yonghu.password=wangjibiao.xinmima
      ElMessage.success('密码修改成功，请登录')
      wangjibiao.username=''
      wangjibiao.yuanmima=''
      wangjibiao.xinmima=''
      wangjibiao.quedingxinmima=''
      moshi.value='login'
    }
  })
}
</script>

<style scoped>
.dengluyemian {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f7fa;
}
.dengluka {
  width: 400px;
  padding: 20px 0 10px 0;
}
.biaoqian {
  display: flex;
  justify-content: space-around;
  margin-bottom: 30px;
  font-size: 18px;
  border-bottom: 1px solid #dcdfe6;
  padding-bottom: 10px;
}
.bq {
  cursor: pointer;
  color: #909399;
  padding: 0 10px 10px 10px;
  transition: all 0.3s;
}
.bq.xuanzhong {
  color: #409eff;
  border-bottom: 2px solid #409eff;
}
.dibulianjie {
  text-align: right;
  margin-top: 10px;
}
</style>