import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    showMenuName: false
  },
  mutations: {
    setShowMenuName(state, val) {
      state.showMenuName = val
    }
  },
  actions: {
  },
  modules: {
  }
})
