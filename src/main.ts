import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import HighchartsVue from 'highcharts-vue'
import Highcharts from 'highcharts'

import App from './App.vue'
import router from './router'

// Configure Highcharts globally
Highcharts.setOptions({
  lang: {
    decimalPoint: '.',
    thousandsSep: ',',
    loading: 'Loading...',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    shortMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  },
  accessibility: {
    enabled: false
  }
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(HighchartsVue)

app.mount('#app')
