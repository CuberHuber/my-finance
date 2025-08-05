import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Импортируем Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'
// Импортируем Bootstrap JavaScript
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// Импортируем иконки Bootstrap (если установили)
import 'bootstrap-icons/font/bootstrap-icons.css'

// Импортируем наши стили
import './style.css'

createApp(App).mount('#app')
