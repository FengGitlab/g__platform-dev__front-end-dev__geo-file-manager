import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ElementUI from 'element-ui';
import './configs/init'
import './configs/register'
import 'element-ui/lib/theme-chalk/index.css';
import './styles/common.css'
import './styles/element.css'
import './styles/entity.css'

Vue.config.productionTip = false

Vue.use(ElementUI, { zIndex: 5000 })

export default new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')