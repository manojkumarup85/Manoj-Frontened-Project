import { createRoot } from "react-dom/client"
import './index.css'
import App from './App.jsx'

import { provider } from 'react-redux'

import { wishlistStore } from './Class 2/Store/WishlistStore.js'


createRoot(document.getElementById('root')).render(
 //<StrictMode>
 <provider store={wishlistStore}>
   <App />
 </provider>
)