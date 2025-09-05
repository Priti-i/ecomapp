import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ShopCart from "./ShopCart";
import Signup from "./SignUp";
//import {cartItems } from "../config/ConstData";


const Header =()=>{
  const cartItems = useSelector((state) => state.cart.items) || [];
    return(
      <>
  <header>
    {/* navbar */}
    <div className="border-b">
      <div className="bg-gray-100 py-1">
        <div className="container">
          <div className="flex flex-wrap">
            <div className="md:w-1/2 w-full text-center md:text-left">
              <span>Super Value Deals - Save more with coupons</span>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-5">
        <div className="container">
          <div className="flex flex-wrap w-full items-center justify-between">
            <div className="lg:w-1/6 md:w-1/2 w-2/5">
              <Link className="navbar-brand" to="/">
                <img
                  src="assets/images/logo/sylelogo.png"
                  alt="TailwindCSS eCommerce HTML Template"
                  className="h-10 w-20"
                />
              </Link>
            </div>{/*
            <div className="lg:w-2/5 hidden lg:block">
              <form action="#">
                <div className="relative">
                  <label htmlFor="searchProducts" className="invisible hidden">
                    Search
                  </label>
                  <input
                    className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                    type="search"
                    placeholder="Search for products"
                    id="searchProducts"
                  />
                  <button className="absolute right-0 top-0 p-3" type="button">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-search"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                      <path d="M21 21l-6 -6" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
             */}
            <div className="lg:w-1/5 hidden lg:block">
              {/* Button trigger modal
              <button
                type="button"
                className="btn inline-flex items-center gap-x-2 bg-transparent text-gray-600 border-gray-300 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
                data-bs-toggle="modal"
                data-bs-target="#locationModal"
              >
                <span className="flex items-center gap-1">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-map-pin"
                      width={16}
                      height={16}
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                      <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                    </svg>
                  </span>
                  <span>Location</span>
                </span>
              </button>
 */}
            </div>
            <div className="lg:w-1/5 text-end md:w-1/2 w-3/5">
              <div className="flex gap-7 items-center justify-end">
                <div>
                  <Link className="relative" to="/wishlist">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-heart"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                    </svg>
                    <span className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-2 bg-green-600 text-white text-center font-semibold text-sm">
                      1<span className="invisible">unread messages</span>
                    </span>
                  </Link>
                </div>
                <div>
                  <Link
                    to="#!"
                    className="text-gray-600"
                    data-bs-toggle="modal"
                    data-bs-target="#userModal"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-user"
                      width={22}
                      height={22}
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                      <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                    </svg>
                  </Link>
                </div>
                <div>
                  <button
                    type="button"
                    className="text-gray-600 relative"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasRight"
                    role="button"
                    aria-controls="offcanvasRight"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-shopping-bag"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z" />
                      <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
                    </svg>
                    <span
                      id="cartCount"
                      className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-3 bg-green-600 text-white text-center font-semibold text-sm"
                    >
                      {cartItems.length}<span className="invisible">unread messages</span>
                    </span>
                  </button>
                </div>
                <div className="lg:hidden leading-none">
                  {/* Button */}
                  <button
                    className="collapsed"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#navbar-default"
                    aria-controls="navbar-default"
                    aria-label="Toggle navigation"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-menu-2 text-gray-800"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M4 6l16 0" />
                      <path d="M4 12l16 0" />
                      <path d="M4 18l16 0" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav
        className="navbar relative navbar-expand-lg lg:flex lg:flex-wrap items-center content-between text-black navbar-default"
        aria-label="Offcanvas navbar large"
      >
        <div className="container max-w-7xl mx-auto w-full xl:px-4 lg:px-0">
          <div
            className="offcanvas offcanvas-left lg:visible"
            tabIndex={-1}
            id="navbar-default"
          >
            <div className="offcanvas-header pb-1">
              <Link to="/">
                <img
                  src="assets/images/logo/freshcart-logo.svg"
                  alt="TailwindCSS eCommerce HTML Template"
                />
              </Link>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon icon-tabler icon-tabler-x text-gray-700"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M18 6l-12 12" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="offcanvas-body lg:flex lg:items-center">
              <div className="block lg:hidden mb-4">
                <form action="#">
                  <div className="relative">
                    <label htmlFor="searhNavbar" className="invisible hidden">
                      Search
                    </label>
                    <input
                      className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                      type="search"
                      placeholder="Search for products"
                      id="searhNavbar"
                    />
                    <button
                      className="absolute right-0 top-0 p-3"
                      type="button"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon icon-tabler icon-tabler-search"
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                        <path d="M21 21l-6 -6" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
             
             
              <div>
                <ul className="navbar-nav lg:flex gap-3 lg:items-center">
                  <li className="nav-item dropdown w-full lg:w-auto">
                  <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>
                   
                  </li>
              <li className="nav-item dropdown w-full lg:w-auto">
                   <Link className="nav-link" to="/about">
                    About
                   </Link>
               </li>

               <li className="nav-item dropdown w-full lg:w-auto">
                  <li className="nav-item">
                  <Link className="nav-link" to="/shop">
                    Shop
                  </Link>
                </li>
                 </li> 

                 <li className="nav-item dropdown w-full lg:w-auto">
                 <li className="nav-item">
                 <Link className="nav-link" to="/blog">
                  Blog
                 </Link>
               </li>
               </li>
      
                  <li className="nav-item dropdown w-full lg:w-auto">
                  <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                   Contact
                  </Link>
                </li>
                </li>

                <li className="nav-item dropdown w-full lg:w-auto">
                <Link className="nav-link" to="/cart">
                 Cart
                </Link>
            </li>

                <li className="nav-item dropdown w-full lg:w-auto">
                <li className="nav-item">
                <Link className="nav-link" to="/profile">
                 Profile
                </Link>
              </li>
              </li>
              
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  </header>

  {/* Modal */}
  <Signup/>

  {/*shop cart */}
 <ShopCart/>
  
  {/* Modal */}
  <div
    className="modal fade"
    id="locationModal"
    tabIndex={-1}
    aria-labelledby="locationModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-body p-6">
          <div className="flex justify-between items-start">
            <div>
              <h5 className="mb-1" id="locationModalLabel">
                Choose your Delivery Location
              </h5>
              <p className="text-sm">
                Enter your address and we will specify the offer you area.
              </p>
            </div>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="icon icon-tabler icon-tabler-x text-gray-700"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M18 6l-12 12" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="my-5">
            <label htmlFor="searhNavbarSecond" className="invisible hidden">
              Search
            </label>
            <input
              className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
              type="search"
              placeholder="Search for products"
              id="searhNavbarSecond"
            />
          </div>
          <div className="flex justify-between items-center mb-2">
            <h6>Select Location</h6>
            <Link
              to="#"
              className="btn btn-outline-gray-400 text-gray-500 btn-sm"
            >
              Clear All
            </Link>
          </div>
          <div>
            <div data-simplebar="" style={{ height: 300 }}>
              <div className="list-none">
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3 active active:bg-gray-100 bg-gray-100"
                >
                  <span>Alabama</span>
                  <span>Min:$20</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Alaska</span>
                  <span>Min:$30</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Arizona</span>
                  <span>Min:$50</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>California</span>
                  <span>Min:$29</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Colorado</span>
                  <span>Min:$80</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Florida</span>
                  <span>Min:$90</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Arizona</span>
                  <span>Min:$50</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>California</span>
                  <span>Min:$29</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Colorado</span>
                  <span>Min:$80</span>
                </Link>
                <Link
                  to="#"
                  className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3"
                >
                  <span>Florida</span>
                  <span>Min:$90</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
</>

        
    );
};
export default Header;