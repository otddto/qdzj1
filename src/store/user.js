export default {
  namespaced: true,
  state: {
    yonghu: null, 
    lingpai: localStorage.getItem('token')||''
  },
  mutations: {
    shezhiyonghu(state,yonghu) {
      state.yonghu=yonghu
    },
    shezhilingpai(state,lingpai) {
      state.lingpai=lingpai
      localStorage.setItem('token',lingpai)
    },
    tuichu(state) {
      state.yonghu=null
      state.lingpai=''
      localStorage.removeItem('token')
    }
  },
  actions: {
    login({commit},{username,password}) {
      if(username==='admin'&&password==='123456') {
        const lingpai='mock-token-123'
        const yonghu={id:1,username,role:'user'}
        commit('shezhilingpai',lingpai)
        commit('shezhiyonghu',yonghu)
        return Promise.resolve(yonghu)
      } else {
        return Promise.reject('用户名或密码错误')
      }
    },
    register({commit},yonghuinfo) {
      return Promise.resolve({id:Date.now(),...yonghuinfo})
    }
  }
}