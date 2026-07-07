import { createRoot } from "react-dom/client"
import './index.css'
import App from './App.jsx'

import { Provider } from 'react-redux'

import { wishlistStore } from './Class 2/Redux/Store/WishlistStore.js'


createRoot(document.getElementById('root')).render(
 //<StrictMode>
 <Provider store={wishlistStore}>
   <App />
 </Provider>
)