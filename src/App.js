import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux"; // Redux import
import { ToastContainer } from 'react-toastify';
import store from "./Components/Store"; // ✅ Un-commented Redux store import
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import SubCategory from "./Components/SubCategory";
import ProductList from "./Components/ProductList";
import ProductDetail from "./Components/ProductDetail";
import Contact from "./Components/Contact";
import Profile from "./Components/Profile";
import Wishlist from "./Components/Wishlist";
import Blog from "./Components/Blog";
import Blogdetail from "./Components/Blogdetail";
import About from "./Components/About";
import Shop from "./Components/Shop";
import Order from "./Components/Order";
import Account from "./Components/Account";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";

function App() {
  return (
    <Provider store={store}> 
   
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/subcategory/:main_cat_slug" element={<SubCategory />} />
          <Route path="/productlist/:sub_cat_slug" element={<ProductList />} />
          <Route path="/productdetail/:slug" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact/>} />
        <Route path="/profile" element={<Profile />}>
          <Route  index element={<Account />} />
          <Route  path="order" element={<Order/>} />
        </Route>
          <Route path="/wishlist" element={<Wishlist/>} />
          <Route path="/blog" element={<Blog/>}   />
          <Route path="/blogdetail/:slug" element={<Blogdetail/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/shop" element={<Shop/>}  />
          <Route path="/cart" element={<Cart/> } />
          <Route path="/checkout" element={<Checkout/>}  />
        </Routes>
        <Footer />
      </Router>
      <ToastContainer/>
    </Provider>
  );
}

export default App;
