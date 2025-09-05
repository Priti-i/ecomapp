import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addToCart } from "./Cartslice";
//import {apikey}  from "../config/ConstData";
const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
const ProductView=({show,slug})=>{
    console.log("product id:",slug)
  const dispatch=useDispatch();
    
    const [Product, setProduct] = useState([]);
    const [selectedVariation, setSelectedVariation] = useState(null);
    const [selectedQuantity, setSelectedQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(""); 
  
    const handleAddItem=()=>{
      if(selectedVariation){
      const selectedProduct = {
        id: Product.product_id, // Unique product ID
        title: Product.title,
        sell_price: selectedVariation.sell_price,
        mrp_price: selectedVariation.mrp_price,
        discount: selectedVariation.discount,
        var_id: selectedVariation.var_id, // Unique variation ID
        package:selectedVariation.package,
        image: selectedImage,
        quantity: selectedQuantity, //1
      }
      dispatch(addToCart(selectedProduct)); 
    };
      
    }
  
    const fetchProductData = async (slug) => {
      try {
        const formData = new FormData();
        formData.append("slug",slug);
  
        const [productResponse] = await Promise.all([
          axios.post("/api/Product/product_details", formData, {
            headers: {
              "x-api-key": apikey,
              "Content-Type": "multipart/form-data",
            },
          }),
         
        ]);
  
        if (productResponse.data.message === "success") {
          setProduct(productResponse.data.result);
          console.log(productResponse.data.result);
         
        } else {
         console.error("Product fetch error:", productResponse.data.error_msg);
        }
  
        // setlesct variation
        if (productResponse.data.result.length > 0 && productResponse.data.result[0].variations?.length > 0) {
          setSelectedVariation(productResponse.data.result[0].variations[0]);
        }
        // selected image
        if(productResponse.data.result.length > 0 && productResponse.data.result[0].image?.length > 0)
        {
          setSelectedImage(productResponse.data.result[0].image);
        }
  
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };
  
    useEffect(() => {
        console.log("Fetching data for product_id:", slug);
        if (slug) {
          fetchProductData(slug);
        }
      }, [slug]);
      
    return(
        <>
       <div className="model-wrapper" onClick={show}></div>
        <section className="my-10 model-container">
       
        {Product.length > 0 && (
          <div className="container">
          <button 
               className="absolute top-2 right-2 text-black font-bold p-2   transition-all"
               onClick={show}
            >☓</button>

          {Product.map(()=>(
            <div className="flex flex-wrap">
              {/* Image Section */}
              <div className="lg:w-1/2">
                <div className="flex justify-center">
                  {selectedImage ? (
                    <img
                      src={selectedImage}
                      alt="Product"
                      className="w-96 h-auto rounded-lg shadow-md"
                    />
                  ) : (
                    <p>No Image Available</p>
                  )}
                </div>
      
                {/* Image Thumbnails */}
                <div className="flex justify-center gap-4 mt-4">
                  {Product[0].images?.map((image, index) => (
                    <button key={index} onClick={() => setSelectedImage(image.image)}>
                      <img
                        src={image.image}
                        alt={`Thumbnail ${index + 1}`}
                        className={`w-20 h-20 rounded-lg border-2 ${
                          selectedImage === image.image
                            ? "border-green-500"
                            : "border-transparent"
                        } shadow-md`}
                      />
                    </button>
                  ))}
                </div>
              </div>
      
              {/* Information Section */}
              <div className="lg:w-1/2 pr-4 pl-4">
                <div className="lg:pl-10 mt-6 md:mt-0">
                  <div className="flex flex-col gap-4">
                    {/* Product Title */}
                    <Link to="#!" className="block text-green-600">
                      {Product.title}
                    </Link>
      
                    {selectedVariation && (
                      <div>
                        <p className="text-lg font-semibold">
                          Price: ₹{selectedVariation.sell_price}{" "}
                          <span className="line-through text-gray-500">
                            ₹{selectedVariation.mrp_price}
                          </span>
                        </p>
                        <p className="text-sm text-red-500">
                          Save ₹{selectedVariation.discount}
                        </p>
                      </div>
                    )}
                    <hr />
      
                    {/* Product Variations */}
                    <div className="flex gap-2">
                      {Product[0].variations?.map((variation) => (
                        <button
                          key={variation.var_id}
                          onClick={() => setSelectedVariation(variation)}
                          className={`btn border px-4 py-2 ${
                            selectedVariation?.var_id === variation.var_id
                              ? "bg-gray-700 text-white"
                              : "bg-white text-gray-800 hover:bg-gray-700 hover:text-white"
                          }`}
                        >
                          {variation.package}
                        </button>
                      ))}
                    </div>
      
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-4">
                      <button
                        className="border px-3 py-1"
                        onClick={() =>
                          setSelectedQuantity((prev) => (prev > 1 ? prev - 1 : 1))
                        }
                      >
                        -
                      </button>
                      <span>{selectedQuantity}</span>
                      <button
                        className="border px-3 py-1"
                        onClick={() => setSelectedQuantity((prev) => prev + 1)}
                      >
                        +
                      </button>
                    </div>
      
                    {/* Add to Cart Button */}
                    <div className="flex flex-wrap justify-start gap-2 items-center">
                      <div className="lg:w-1/3 md:w-2/5 w-full grid">
                        <button
                          type="button"
                          onClick={ handleAddItem}
                          className="btn bg-green-600 text-white hover:bg-green-700"
                        >
                          Add to cart
                        </button>
                      </div>
                    </div>
      
                    <hr />
      
                    {/* Table */}
                    <div>
                      <table className="text-left w-full">
                        <tbody>
                          <tr>
                            <td className="px-6 py-3">Product Code:</td>
                            <td className="px-6 py-3">FBB00255</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-3">Availability:</td>
                            <td className="px-6 py-3">In Stock</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-3">Type:</td>
                            <td className="px-6 py-3">Fruits</td>
                          </tr>
                          <tr>
                            <td className="px-6 py-3">Shipping:</td>
                            <td className="px-6 py-3">
                              <small>
                                01 day shipping.
                                <span className="text-gray-500">( Free pickup today)</span>
                              </small>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>  ))}
          </div>
        )}
      </section>
      
        </>
    )
}
export default ProductView;