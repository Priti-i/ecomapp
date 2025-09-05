import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "./Cartslice";
import {toast } from "react-toastify";
import ProductView from "./ProductView";
//import {apikey } from "../config/ConstData";
const TopSelling=()=>{
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
     const dispatch=useDispatch(); 
    const[topsell,setTopsell]=useState([]);
    const [isPop,setIspop]=useState(false);
      const [selectedProductId, setSelectedProductId] = useState(null);
    const fetchData = async () => {
        try {
          const response = await axios.post(
            "/api/Product/top_selling_product_list", {},
            {
              headers: {
                "x-api-key": apikey,
                "Content-type": "multipart/form-data",
              },
            }
          );
    
          if (response.data.message === "success") {
            setTopsell(response.data.result);
           
          }
        } catch (error) {
          console.error("error", error);
        }
      };
    
      useEffect(() => {
        fetchData();
      }, []);

       const handleAddItems= (product) => {
          if (product.variations[0]) {
            const productData = {
              product_id: product.product_id,
              title: product.title,
              slug: product.slug,
              image: product.image,
              package: product.variations[0].package,
              sell_price: product.variations[0].sell_price,
              mrp_price: product.variations[0].mrp_price,
              discount: product.variations[0].discount,
              var_id: product.variations[0].var_id,
              quantity: 1, 
            };
           
            dispatch(addToCart(productData)); // Add the product to Redux store
            toast.success("Product Added");
      
            
          }
        };
        const show = () => {
            setIspop(false);
            setSelectedProductId(null); // Reset product ID on close
          };
        const handlePop=(slug)=>{
            setIspop(true);
            setSelectedProductId(slug);
          }
    return(
    <>
    <section>
    <div className="container">
      <div className="flex flex-wrap">
        <div className="md:w-full mb-6">
          <h2 className="text-lg">Daily Best Sells</h2>
        </div>
      </div>
      <div className="block w-full overflow-x-auto scrolling-touch pb-6">
        <div className="xl:grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-4 flex-wrap flex">
      {topsell.length > 0?(       topsell.map((product)=>( 
          <div className="flex-0 block w-full md:w-auto">
            <div className="relative flex flex-col min-w-0 rounded-lg break-words border bg-white border-gray-300 card-product">
              <div className="flex-auto p-4" key={product.product_id}>
                <div className="text-center relative flex justify-center">
                  <Link to="shop-single.html">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="mb-3 m-auto max-w-full h-auto"
                    />
                  </Link>
                  <div className="absolute w-full bottom-[15%] opacity-0 invisible card-product-action">
                                 <Link
                                  
                                   className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                                   data-bs-toggle="tooltip"
                                   data-bs-html="true"
                                   title="Quick View"   
                                  
                                 >
                                   <span  onClick={()=>handlePop(product.slug)}>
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
                    <br/>
                      <a href="shop-single.html">{product.title}</a>
                    </h3>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-gray-900 font-semibold">{product.variations[0].sell_price}</span>
                        <span className="line-through text-gray-500">{product.variations[0].mrp_price}</span>
                      </div>
                      <div>
                       
                      </div> 
                    </div>
                  </div>
                  <div className="grid">
                    <button
                      type="button"
                      className="btn bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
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
                      <button onClick={()=>{handleAddItems(product)}} className="ml-1">
                      Add to Cart
                      </button>
                    </button>
                  </div>
                  <div className="flex justify-start text-center">
                    <div
                      className="deals-countdown w-full"
                      data-countdown="2028/10/10 00:00:00"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )) ):(<p>Loading..........</p>)}
        </div>
      </div>
    </div>
    {isPop && <ProductView show={show} slug={selectedProductId} />}
  </section>
   </>
    );
};
export default TopSelling;
