import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "./Cartslice";
import ProductView from "./ProductView";
import {toast } from "react-toastify";
//import {apikey } from "../config/ConstData";

const ProductList = () => {
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const dispatch=useDispatch();
  const navigate = useNavigate();
  const { sub_cat_slug } = useParams(); // Ensure this is used correctly
  const [products, setProducts] = useState([]);
  const [isPop,setIspop]=useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_blogs: 0,
    per_page: 12,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const per_page = 12;

  const fetactProductlist = async (page, per_page) => {

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("sub_cat_slug", sub_cat_slug);
      formData.append("page", page);
      formData.append("per_page", per_page);

      const response = await axios.post("/api/Product/product_list", formData, {
        headers: {
          "x-api-key": apikey,
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.message === "success") {
        setProducts(response.data.result);
        console.log(response.data.result);
        setPagination({
          current_page: response.data.pagination.current_page,
          total_pages: response.data.pagination.total_pages,
          total_blogs: response.data.pagination.total_blogs,
          per_page: response.data.pagination.per_page,
        });
      } else {
        console.error(response.data.error_msg);
      }
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };
 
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
  useEffect(() => {
    if (!sub_cat_slug) return; // Avoid unnecessary API calls if ID is missing

    console.log("Fetching for sub_cat_id:", sub_cat_slug);
    fetactProductlist(pagination.current_page, per_page);
  }, [sub_cat_slug], pagination.current_page); // Dependency array should use the correct ID

  const handleProductClick = (slug) => {
    navigate(`/productdetail/${slug}`); // Navigate on click
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.total_pages) {
      setPagination((prev) => ({ ...prev, current_page: page }));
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

  return (
    <section className="lg:my-14 my-8">
    <div className="container">
      <div className="flex flex-wrap">
        <div className="w-full mb-6">
          <h2 className="text-lg"> Products List</h2>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-4 lg:gap-4 xl:grid-cols-5 ">
      {products.map((product,index)=>(
        
        <div className="relative rounded-lg break-words border bg-white border-gray-300 card-product">
          
        <div key={index}  className="flex-auto p-4">
            <div className="text-center relative flex justify-center">
              <div className="absolute top-0 left-0">
                
              </div>
              <Link to={`/productdetail/${sub_cat_slug}`}>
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
              <span
                style={{ cursor: "pointer" }}
                onClick={() => handleProductClick(product.slug)}
              >
                {product.title}
              </span>
            </h3>
               
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-gray-900 font-semibold">{product.variations[0].sell_price}</span>
                  <span className="line-through text-gray-500 ml-2">{product.variations[0].mrp_price}</span>
                </div>
                
                <div>
                  <button onClick={()=>{handleAddItems(product)}}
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
    {isPop && <ProductView show={show} slug={selectedProductId} />}

  </section>

  );
};

export default ProductList;
