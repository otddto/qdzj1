export default {
  namespaced: true,
  state: {
    items: [] // { productId, name, price, quantity }
  },
  mutations: {
    jiaruche(state,{product,quantity=1}) {
      const yicun=state.items.find(item=>item.productId===product.id)
      if(yicun) {
        yicun.quantity+=quantity
      } else {
        state.items.push({
          productId:product.id,
          name:product.name,
          price:product.price,
          quantity
        })
      }
    },
    gengxinsl(state,{productId,quantity}) {
      const xiang=state.items.find(i=>i.productId===productId)
      if(xiang)xiang.quantity=quantity
    },
    congcheshan(state,productId) {
      state.items=state.items.filter(i=>i.productId!==productId)
    },
    qingche(state) {
      state.items=[]
    }
  },
  actions: {
    addToCart({commit},payload) {
      commit('jiaruche',payload)
    },
    updateQuantity({commit},payload) {
      commit('gengxinsl',payload)
    },
    removeFromCart({commit},productId) {
      commit('congcheshan',productId)
    }
  },
  getters: {
    cartTotal:state=>state.items.reduce((zong,i)=>zong+i.price*i.quantity,0),
    itemCount:state=>state.items.reduce((zong,i)=>zong+i.quantity,0)
  }
}