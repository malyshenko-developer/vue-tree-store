import { createApp } from 'vue'
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {AllEnterpriseModule} from "ag-grid-enterprise";

import './style.css'
import App from './App.vue'

ModuleRegistry.registerModules([AllCommunityModule, AllEnterpriseModule])

createApp(App).mount('#app')
