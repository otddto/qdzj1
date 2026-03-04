export default {
  namespaced: true,
  state: {
    chanpinlist: [
      {id:1,name:'汉堡',price:15,stock:10,image:'...'},
      {id:2,name:'薯条',price:8,stock:20,image:'...'},
    ],
    jiazaizhong: false
  },
  mutations: {
    shezhi(state,chanpin) {
      state.chanpinlist=chanpin
    },
    jiaru(state,chanpin) {
      state.chanpinlist.push(chanpin)
    },
    gengxin(state,xin) {
      const idx=state.chanpinlist.findIndex(p=>p.id===xin.id)
      if(idx!==-1)state.chanpinlist.splice(idx,1,xin)
    },
    shanchu(state,id) {
      state.chanpinlist=state.chanpinlist.filter(p=>p.id!==id)
    }
  },
  actions: {
    huoqu({commit}) {
      const chanpin=[]
      commit('shezhi',chanpin)
    },
    tianjia({commit},chanpin) {
      chanpin.id=Date.now()
      commit('jiaru',chanpin)
    },
    gengxin({commit},chanpin) {
      commit('gengxin',chanpin)
    },
    shanchu({commit},id) {
      commit('shanchu',id)
    }
  }
}