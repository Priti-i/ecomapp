import { Link } from "react-router-dom";
import axios from "axios";
import { useState,useEffect } from "react";
//import { apikey } from "../config/ConstData";
const Shop=()=>{
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
 const [shop,setShop] =useState([]);
 const[pagination,setPagination]=useState({current_page:1,total_pages:3});

 const per_page= 15;
 const fetchShopData=async(page,per_page)=>{
   const formData=new FormData();
   formData.append("page",page);
   formData.append("per_page",per_page);
    try{
       const response=await axios.post("/api/Product/all_product_list",formData,
        {
            headers:{
                "x-api-key":apikey,
                "Content-Type":"multipart/form-data",

            }
        }
       )
       if(response.data.message==="success")
       {
        setShop(response.data.result);
        console.log(response.data.result);
       }
       else
       {
        console.error(response.data.error_msg);
       }

    }catch(error)
    {
       console.error(error);
    }
 }
 useEffect(()=>{
 fetchShopData(pagination.current_page,per_page);
 },[pagination.current_page]);

 const handlePageChange = (page) => {
   
    if (page >= 1 && page <= pagination.total_pages) {
      setPagination((prev) => ({ ...prev, current_page: page }));
    }
  };

    return(
        <>
        
  <div className="mt-4">
    <div className="container">
      <div className="flex flex-wrap">
        <div className="w-full">
          {/* breadcrumb */}
          <nav aria-label="breadcrumb">
            <ol className="flex flex-wrap">
              <li className="inline-block text-green-600 mr-2">
                <a href="#!">
                  Home
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-chevron-right inline-block"
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M9 6l6 6l-6 6" />
                  </svg>
                </a>
              </li>
              <li className="inline-block text-green-600 mr-2">
                <a href="#!">
                  Shop
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-chevron-right inline-block"
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M9 6l6 6l-6 6" />
                  </svg>
                </a>
              </li>
              
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
  
  <section className="my-10">
    <div className="container">
      {/* list icon */}
      <div className="flex flex-col md:flex-row justify-between lg:items-center mb-6 gap-3">
        <div>
          <p>
            <span className="text-gray-900">{shop.length}  </span>
            Products found
          </p>
        </div>
        {/* icon */}
        <div className="flex flex-row justify-between md:items-center gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a href="shop-list.html" className="text-gray-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon icon-tabler icon-tabler-list"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M9 6l11 0" />
                  <path d="M9 12l11 0" />
                  <path d="M9 18l11 0" />
                  <path d="M5 6l0 .01" />
                  <path d="M5 12l0 .01" />
                  <path d="M5 18l0 .01" />
                </svg>
              </a>
              <a href="shop-grid.html" className="active text-gray-800">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon icon-tabler icon-tabler-layout-grid"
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
                  <path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                  <path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                  <path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                  <path d="M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
                </svg>
              </a>
              <a href="shop-grid-3-column.html" className="text-green-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon icon-tabler icon-tabler-grid-dots"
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
                  <path d="M5 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M12 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M19 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M5 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M12 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                  <path d="M19 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                </svg>
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex-grow-1">
              {/* select option */}
              <select className="text-base py-2 block w-full border-gray-300 rounded-lg focus:border-green-600 focus:ring-green-600 disabled:opacity-50 disabled:pointer-events-none">
                <option selected="">Show: 50</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={30}>30</option>
              </select>
            </div>
            <div>
              {/* select option */}
              <select className="text-base py-2 block w-full border-gray-300 rounded-lg focus:border-green-600 focus:ring-green-600 disabled:opacity-50 disabled:pointer-events-none">
                <option selected="">Sort by: Featured</option>
                <option value="Low to High">Price: Low to High</option>
                <option value="High to Low">Price: High to Low</option>
                <option value="Release Date">Release Date</option>
                <option value="Avg. Rating">Avg. Rating</option>
              </select>
            </div>
          </div>
        </div>
      </div>
 <div className="container">
      <div className="flex flex-wrap">
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-4 lg:gap-4 xl:grid-cols-5 ">
      {shop.map((product,index)=>(
        
        <div className="relative rounded-lg break-words border bg-white border-gray-300 card-product">
          
        <div key={index}  className="flex-auto p-4">
            <div className="text-center relative flex justify-center">
              <div className="absolute top-0 left-0">
                
              </div>
              <Link>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-auto"
                />
              </Link>

              {/*Quick view */}
              <div className="absolute w-full bottom-[15%] opacity-0 invisible card-product-action">
                <Link
                 
                  className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                  data-bs-toggle="tooltip"
                  data-bs-html="true"
                  title="Quick View"   
                 
                >
                  <span >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-eye"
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
                      <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                      <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
                    </svg>
                  </span>
                </Link>
                <Link
                  href="#!"
                  className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                  data-bs-toggle="tooltip"
                  data-bs-html="true"
                  title="Wishlist"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-heart"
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
                    <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                  </svg>
                </Link>
                <Link
                  href="#!"
                  className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                  data-bs-toggle="tooltip"
                  data-bs-html="true"
                  title="Compare"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon icon-tabler icon-tabler-arrows-exchange"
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
                    <path d="M7 10h14l-4 -4" />
                    <path d="M17 14h-14l4 4" />
                  </svg>
                </Link>
              </div>
              
            </div>
            <div className="flex flex-col gap-3">
             
              <div className="flex flex-col gap-2">
              <h3 className="text-base truncate">
              <span
                style={{ cursor: "pointer" }}
                
              >
                {product.title}
              </span>
            </h3>
               
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-900 font-semibold">₹10{product.sell_price}</span>
                  <span className="line-through text-gray-500 ml-2">₹20{product.mrp_price}</span>
                </div>
                
                <div>
                  <button 
                    type="button"
                    className="btn inline-flex items-center gap-x-1 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 btn-sm"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-plus"
                      width={14}
                      height={14}
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M12 5l0 14" />
                      <path d="M5 12l14 0" />
                    </svg>
                    <span>Add</span>
                  </button>
                
                </div>
             
              </div>
            </div>
          </div>
        </div>
        
          ))}
      </div>
    </div>
    <div className="flex my-8">
    <nav className="flex items-center gap-x-1">
    { pagination.current_page >1 && (
      <button
        type="button"
        onClick={() => handlePageChange(pagination.current_page - 1)}
        className="leading-none min-h-[36px] min-w-[36px] py-2 px-2.5 inline-flex justify-center items-center gap-x-1.5 rounded-md border bg-white border-gray-300 text-gray-800 hover:bg-gray-300 focus:outline-none focus:bg-gray-300 disabled:opacity-50 disabled:pointer-events-none"
        disabled=""
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon icon-tabler icon-tabler-chevron-left"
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
          <path d="M15 6l-6 6l6 6" />
        </svg>
      </button>  )}
      <div className="flex items-center gap-x-1">
     
     {/* Page Numbers */}
<ul className="flex items-center gap-x-1">
{[...Array(pagination.total_pages)].map((_, index) => (
<li key={index} className={`page-item ${pagination.current_page === index + 1 ? "active" : ""}`}>
  <button onClick={() => handlePageChange(index + 1)} className="px-3 py-2 border rounded-md hover:bg-gray-200">
    {index + 1}
  </button>
</li>
))}
</ul>
        
      </div>
      {pagination.current_page < pagination.total_pages &&( 
      <button
        type="button"
        onClick={() => handlePageChange(pagination.current_page + 1)}
        className="leading-none min-h-[36px] min-w-[36px] py-2 px-2.5 inline-flex justify-center items-center gap-x-1.5 rounded-md border bg-white border-gray-300 text-gray-800 hover:bg-gray-300 focus:outline-none focus:bg-gray-300 disabled:opacity-50 disabled:pointer-events-none"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon icon-tabler icon-tabler-chevron-right"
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
          <path d="M9 6l6 6l-6 6" />
        </svg>
      </button> )}
    </nav>
  </div>
    </div>
  </section>


        </>
    )
}
    export default Shop;