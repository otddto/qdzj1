export default {
  namespaced: true,
  state: {
    orders: []
  },
  mutations: {
    shezhidingdan(state,dingdan) {
      state.orders=dingdan
    },
    jiadadingdan(state,dingdan) {
      state.orders.unshift(dingdan)
    }
  },
  actions: {
    fetchOrders({commit,state}) {
      if(state.orders.length===0) {
        const mudingdan={
          id:1001,
          items:[
            {name:'菜品1',quantity:2},
            {name:'菜品3',quantity:1}
          ],
          total:2*1+1*3,
          status:'已完成',
          createdAt:'2025-03-01 12:30'
        }
        commit('shezhidingdan',[mudingdan])
      }
    },
    createOrder({commit,rootState}) {
      const cheitem=rootState.cart.items
      const zong=cheitem.reduce((he,i)=>he+i.price*i.quantity,0)
      const dingdan={
        id:Date.now(),
        items:cheitem.map(item=>({name:item.name,quantity:item.quantity})),
        total:zong,
        status:'待支付',
        createdAt:new Date().toLocaleString()
      }
      commit('jiadadingdan',dingdan)
      commit('cart/qingche',null,{root:true})
      return dingdan
    }
  }
}