import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProductsListings } from './Second'
import Navbar from './Pages/Navbar'
import Home from './Pages/Home'
import Wishlist from './Pages/Wishlist'
import Contact from './Pages/Contact'
import HotelDetail from './Pages/HotelDetail'
import TP from './Pages/Children/TP'
import IG from './Pages/Children/IG'
import FB from './Pages/Children/FB'
import NotFound from './Pages/Notfound'

export default function Routing() {
    return (
        <>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/wishlist' element={<Wishlist />} />
                    <Route path='/contact' element={<Contact />}>
                        <Route path="tp" element={<TP />} />
                        <Route path="ig" element={<IG />} />
                        <Route path="fb" element={<FB />} />
                    </Route>
                    <Route path='/allHotels' element={<ProductsListings />} />
                    <Route path='/details/:id' element={<HotelDetail />} />
                    <Route path='*' element={<NotFound/>} />
                </Routes>
            </BrowserRouter>
        </>
    )
}