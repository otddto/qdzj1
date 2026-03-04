import {createStore} from 'vuex'
import yonghu from './user'
import chanpin from './product'
import gouche from './cart'
import dingdan from './order'

export default createStore({
  modules: {
    user:yonghu,
    product:chanpin,
    cart:gouche,
    order:dingdan
  }
})