import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";
import { addToCart } from "./Cartslice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
//import {apikey} from "../config/ConstData";

const ProductDetail = () => {
 const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
const [userData, setUserData] = useState(() => {
 const storedUserData = sessionStorage.getItem("user");
   return storedUserData ? JSON.parse(storedUserData) : {}; 
 });

  const { slug } = useParams();
  const dispatch = useDispatch();
  const [Product, setProduct] = useState([]);
  const [selectedVariation, setSelectedVariation] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
console.log("fetch product id=",Product.product_id);
  const handleAddItem = () => {
   

    if (selectedVariation) {
      const ProdutData = {
        product_id: Product.product_id, // Unique product ID
        title: Product.title,
        sell_price: selectedVariation.sell_price,
        mrp_price: selectedVariation.mrp_price,
        discount: selectedVariation.discount,
        var_id: selectedVariation.var_id, // Unique variation ID
        package: selectedVariation.package,
        image: selectedImage,
        quantity: selectedQuantity, 
      };
      dispatch(addToCart(ProdutData));
      console.log("product data=",ProdutData);
      toast.success("product added into cart");
    }
  };

  const fetchProductData = async (slug) => {
    try {
      const formData = new FormData();
      formData.append("slug", slug);

      const [productResponse] = await Promise.all([
        axios.post("/api/Product/product_details", formData, {
          headers: {
            "x-api-key": apikey,
            "Content-Type": "multipart/form-data",
          },
        }),
      ]);

      if (productResponse.data.message === "success") {
        const productData=productResponse.data.result[0];
        setProduct(productData);
        console.log("data",productResponse.data.result[0]);
      } else {
        console.error("Product fetch error:", productResponse.data.error_msg);
      }

      // setlesct variation
      if (
        productResponse.data.result.length > 0 &&
        productResponse.data.result[0].variations?.length > 0
      ) {
        setSelectedVariation(productResponse.data.result[0].variations[0]);
      }
      // selected image
      if (
        productResponse.data.result.length > 0 &&
        productResponse.data.result[0].image?.length > 0
      ) {
        setSelectedImage(productResponse.data.result[0].image);
      }
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  };

  useEffect(() => {
   
    if (slug) {
      fetchProductData(slug);
    }
  }, [slug]);

  const handleWishlist = async (productId) => {

    
    try {
      if (!productId || !userData?.user_id) {
        toast.error("Missing Product ID or User ID");
        return;
      }
 
  console.log("user_id",userData.user_id)
      const formData = new FormData();
      formData.append("product_id", productId);
      formData.append("user_id", userData.user_id);
  
      const response = await axios.post( "/api/Product/add_to_wishlist",
        formData,
        {
          headers: {
            "x-api-key": apikey,
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      if (response.data.message === "success") {
        toast.success("Product added to wishlist!");
      } else {
        toast.error(` ${response.data.error_msg || "Something went wrong"}`);
      }
    } catch (error) {
      toast.error(`Request failed: ${error.message}`);
    }
  };
  

  return (
    <>
      {/* nav section*/}
      <div className="container">
        <div className="flex flex-wrap mt-4">
          <div className="w-full">
            {/* breadcrumb */}
            <nav aria-label="breadcrumb">
              <ol className="flex flex-wrap">
                <li className="inline-block text-green-600 mr-2">
                  <Link to="/">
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
                  </Link>
                </li>
                
                
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <section className="my-10">
       
          <div className="container">
           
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
                    {Product.images?.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(image.image)}
                      >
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
                        {Product.variations?.map((variation) => (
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
                            setSelectedQuantity((prev) =>
                              prev > 1 ? prev - 1 : 1
                            )
                          }
                        >
                          -
                        </button>
                        <span>{selectedQuantity}</span>
                        <button
                          className="border px-3 py-1"
                          onClick={() =>
                            setSelectedQuantity((prev) => prev + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      {/* Add to Cart Button */}
                      <div className="flex flex-wrap justify-start gap-2 items-center">
                        <div className="lg:w-1/3 md:w-2/5 w-full grid">
                          <button
                            type="button"
                            onClick={handleAddItem}
                            className="btn bg-green-600 text-white hover:bg-green-700"
                          >
                            Add to cart
                          </button>
                        </div>
                        <div class="md:w-1/3 w-full">
                          
                          <button  onClick={()=>handleWishlist(Product.product_id)}
                            href="#"
                            className="btn inline-flex items-center gap-x-2 px-0 h-10 w-10 justify-center bg-gray-200 text-gray-800 border-gray-200 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="icon icon-tabler icon-tabler-heart"
                              width={20}
                              height={20}
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path
                                stroke="none"
                                d="M0 0h24v24H0z"
                                fill="none"
                              />
                              <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                            </svg>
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
                                  <span className="text-gray-500">
                                    ( Free pickup today)
                                  </span>
                                </small>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
           
          </div>
       
      </section>

      <section className="mb-10">
        <div className="container">
          <div className="flex flex-wrap">
            <div className="w-full">
              <ul
                className="nav nav-line-bottom border-b border-gray-300 pl-0"
                id="myTab"
                role="tablist"
              >
                {/* nav item */}
                <li className="nav-item" role="presentation">
                  {/* btn */}
                  <button
                    className="inline-block py-3 font-semibold px-4 no-underline nav-link active"
                    id="product-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#product-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="product-tab-pane"
                    aria-selected="true"
                  >
                    Product Details
                  </button>
                </li>
                {/* nav item */}
                <li className="nav-item" role="presentation">
                  {/* btn */}
                  <button
                    className="inline-block py-3 font-semibold px-4 no-underline nav-link"
                    id="details-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#details-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="details-tab-pane"
                    aria-selected="false"
                    tabIndex={-1}
                  >
                    Information
                  </button>
                </li>
                {/* nav item */}
                <li className="nav-item" role="presentation">
                  {/* btn */}
                  <button
                    className="inline-block py-3 font-semibold px-4 no-underline nav-link"
                    id="reviews-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#reviews-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="reviews-tab-pane"
                    aria-selected="false"
                    tabIndex={-1}
                  >
                    Reviews
                  </button>
                </li>
                {/* nav item */}
                <li className="nav-item" role="presentation">
                  {/* btn */}
                  <button
                    className="inline-block py-3 font-semibold px-4 no-underline nav-link"
                    id="sellerInfo-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#sellerInfo-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="sellerInfo-tab-pane"
                    aria-selected="false"
                    disabled=""
                    tabIndex={-1}
                  >
                    Seller Info
                  </button>
                </li>
              </ul>
              {/* tab content */}
              <div className="tab-content" id="myTabContent">
                {/* tab pane */}
                <div
                  className="tab-pane active opacity-100 block"
                  id="product-tab-pane"
                  role="tabpanel"
                  aria-labelledby="product-tab"
                  tabIndex={0}
                >
                  <div className="my-8 flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                      {/* text */}
                      <h3 className="text-lg font-semibold">
                        Nutrient Value &amp; Benefits
                      </h3>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Nisi, tellus iaculis urna bibendum in lacus, integer. Id
                        imperdiet vitae varius sed magnis eu nisi nunc sit. Vel,
                        varius habitant ornare ac rhoncus. Consequat risus
                        facilisis ante ipsum netus risus adipiscing sagittis
                        sed. Lorem ipsum dolor sit amet, consectetur adipiscing
                        elit.
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-md font-semibold">Storage Tips</h4>
                      <p>
                        Nisi, tellus iaculis urna bibendum in lacus, integer. Id
                        imperdiet vitae varius sed magnis eu nisi nunc sit. Vel,
                        varius habitant ornare ac rhoncus. Consequat risus
                        facilisis ante ipsum netus risus adipiscing sagittis
                        sed.Lorem ipsum dolor sit amet, consectetur adipiscing
                        elit.
                      </p>
                    </div>
                    {/* content */}
                    <div className="flex flex-col gap-1">
                      <h4 className="text-md font-semibold">Unit</h4>
                      <p>3 units</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-md font-semibold">Seller</h4>
                      <p>DMart Pvt. LTD</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-md font-semibold">Disclaimer</h4>
                      <p>
                        Image shown is a representation and may slightly vary
                        from the actual product. Every effort is made to
                        maintain accuracy of all information displayed.
                      </p>
                    </div>
                  </div>
                </div>
                {/* tab pane */}
                <div
                  className="tab-pane block"
                  id="details-tab-pane"
                  role="tabpanel"
                  aria-labelledby="details-tab"
                  tabIndex={0}
                >
                  <div className="my-8">
                    <div className="flex flex-wrap gap-6 mb-4">
                      <div className="w-full">
                        <h3 className="text-md font-semibold">Details</h3>
                      </div>
                    </div>
                    <div className="flex flex-wrap lg:flex-nowrap gap-4">
                      <div className="w-full lg:w-1/2">
                        <table className="text-left w-full">
                          {/* table */}
                          <tbody>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">Weight</th>
                              <td className="px-6 py-3">1000 Grams</td>
                            </tr>
                            <tr className="border-gray-300 border-b">
                              <th className="px-6 py-3">Ingredient Type</th>
                              <td className="px-6 py-3">Vegetarian</td>
                            </tr>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">Brand</th>
                              <td className="px-6 py-3">Dmart</td>
                            </tr>
                            <tr className="border-gray-300 border-b">
                              <th className="px-6 py-3">
                                Item Package Quantity
                              </th>
                              <td className="px-6 py-3">1</td>
                            </tr>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">Form</th>
                              <td className="px-6 py-3">Larry the Bird</td>
                            </tr>
                            <tr className="border-gray-300 border-b">
                              <th className="px-6 py-3">Manufacturer</th>
                              <td className="px-6 py-3">Dmart</td>
                            </tr>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">Net Quantity</th>
                              <td className="px-6 py-3">340.0 Gram</td>
                            </tr>
                            <tr className="border-gray-300 border-b">
                              <th className="px-6 py-3">Product Dimensions</th>
                              <td className="px-6 py-3">
                                9.6 x 7.49 x 18.49 cm
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="w-full lg:w-1/2">
                        <table className="text-left w-full">
                          {/* table */}
                          <tbody>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">ASIN</th>
                              <td className="px-6 py-3">SB0025UJ75W</td>
                            </tr>
                            <tr className="border-gray-300 border-b">
                              <th className="px-6 py-3">Best Sellers Rank</th>
                              <td className="px-6 py-3">#2 in Fruits</td>
                            </tr>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">
                                Date First Available
                              </th>
                              <td className="px-6 py-3">30 April 2024</td>
                            </tr>
                            <tr className="border-gray-300 border-b">
                              <th className="px-6 py-3">Item Weight</th>
                              <td className="px-6 py-3">500g</td>
                            </tr>
                            <tr className="border-gray-300 border-b bg-gray-100">
                              <th className="px-6 py-3">Generic Name</th>
                              <td className="px-6 py-3">Banana Robusta</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                {/* tab pane */}
                <div
                  className="tab-pane block"
                  id="reviews-tab-pane"
                  role="tabpanel"
                  aria-labelledby="reviews-tab"
                  tabIndex={0}
                >
                  <div className="my-8">
                    <div className="flex flex-wrap md:flex-nowrap gap-6">
                      <div className="md:w-1/3 pr-4 pl-4 w-full">
                        <div className="flex flex-col gap-6 mb-6">
                          <div className="flex flex-col gap-2">
                            {/* title */}
                            <h3 className="text-md font-semibold">
                              Customer reviews
                            </h3>
                            <div className="lg:flex items-center gap-6">
                              {/* rating */}
                              <small className="text-yellow-500 inline-flex items-center">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-star-filled"
                                  width={14}
                                  height={14}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  ></path>
                                  <path
                                    d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                    strokeWidth={0}
                                    fill="currentColor"
                                  />
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-star-filled"
                                  width={14}
                                  height={14}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  ></path>
                                  <path
                                    d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                    strokeWidth={0}
                                    fill="currentColor"
                                  />
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-star-filled"
                                  width={14}
                                  height={14}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  ></path>
                                  <path
                                    d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                    strokeWidth={0}
                                    fill="currentColor"
                                  />
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-star-filled"
                                  width={14}
                                  height={14}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  ></path>
                                  <path
                                    d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                    strokeWidth={0}
                                    fill="currentColor"
                                  />
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="icon icon-tabler icon-tabler-star-half-filled"
                                  width={14}
                                  height={14}
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path
                                    stroke="none"
                                    d="M0 0h24v24H0z"
                                    fill="none"
                                  ></path>
                                  <path
                                    d="M12 1a.993 .993 0 0 1 .823 .443l.067 .116l2.852 5.781l6.38 .925c.741 .108 1.08 .94 .703 1.526l-.07 .095l-.078 .086l-4.624 4.499l1.09 6.355a1.001 1.001 0 0 1 -1.249 1.135l-.101 -.035l-.101 -.046l-5.693 -3l-5.706 3c-.105 .055 -.212 .09 -.32 .106l-.106 .01a1.003 1.003 0 0 1 -1.038 -1.06l.013 -.11l1.09 -6.355l-4.623 -4.5a1.001 1.001 0 0 1 .328 -1.647l.113 -.036l.114 -.023l6.379 -.925l2.853 -5.78a.968 .968 0 0 1 .904 -.56zm0 3.274v12.476a1 1 0 0 1 .239 .029l.115 .036l.112 .05l4.363 2.299l-.836 -4.873a1 1 0 0 1 .136 -.696l.07 -.099l.082 -.09l3.546 -3.453l-4.891 -.708a1 1 0 0 1 -.62 -.344l-.073 -.097l-.06 -.106l-2.183 -4.424z"
                                    strokeWidth={0}
                                    fill="currentColor"
                                  />
                                </svg>
                              </small>
                              <span>4.1 out of 5</span>
                              <span>11,130 global ratings</span>
                            </div>
                          </div>
                          <div className="flex flex-col gap-3">
                            {/* progress */}
                            <div className="flex items-center gap-4">
                              <div className="text-gray-500 flex items-center gap-2">
                                <span className="inline-block align-middle text-gray-500">
                                  5
                                </span>
                                <span className="text-yellow-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-yellow-500 h-1.5 rounded-full"
                                  style={{ width: "53%" }}
                                />
                              </div>
                              <span className="text-gray-500">53%</span>
                            </div>
                            {/* progress */}
                            <div className="flex items-center gap-4">
                              <div className="text-gray-500 flex items-center gap-2">
                                <span className="inline-block align-middle text-gray-500">
                                  4
                                </span>
                                <span className="text-yellow-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-yellow-500 h-1.5 rounded-full"
                                  style={{ width: "22%" }}
                                />
                              </div>
                              <span className="text-gray-500">22%</span>
                            </div>
                            {/* progress */}
                            <div className="flex items-center gap-4">
                              <div className="text-gray-500 flex items-center gap-2">
                                <span className="inline-block align-middle text-gray-500">
                                  3
                                </span>
                                <span className="text-yellow-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-yellow-500 h-1.5 rounded-full"
                                  style={{ width: "14%" }}
                                />
                              </div>
                              <span className="text-gray-500">14%</span>
                            </div>
                            {/* progress */}
                            <div className="flex items-center gap-4">
                              <div className="text-gray-500 flex items-center gap-2">
                                <span className="inline-block align-middle text-gray-500">
                                  2
                                </span>
                                <span className="text-yellow-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-yellow-500 h-1.5 rounded-full"
                                  style={{ width: "5%" }}
                                />
                              </div>
                              <span className="text-gray-500">5%</span>
                            </div>
                            {/* progress */}
                            <div className="flex items-center gap-4">
                              <div className="text-gray-500 flex items-center gap-2">
                                <span className="inline-block align-middle text-gray-500">
                                  1
                                </span>
                                <span className="text-yellow-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-yellow-500 h-1.5 rounded-full"
                                  style={{ width: "7%" }}
                                />
                              </div>
                              <span className="text-gray-500">7%</span>
                            </div>
                          </div>
                          <div className="flex flex-col gap-4">
                            <div className="flex flex-col">
                              <h3 className="text-md font-semibold">
                                Review this product
                              </h3>
                              <p>Share your thoughts with other customers.</p>
                            </div>
                            <a
                              href="#"
                              className="btn inline-flex items-center gap-x-2 bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
                            >
                              Write the Review
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="md:w-2/3 pr-4 pl-4">
                        <div>
                          <div className="flex justify-between items-center mb-8">
                            <div>
                              {/* heading */}
                              <h3 className="text-md font-semibold">Reviews</h3>
                            </div>
                            <div>
                              <select className="text-base border border-gray-300 text-gray-900 rounded-lg focus:ring-green-600 focus:border-green-600 pr-9 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full">
                                <option selected="">Top Reviews</option>
                                <option value="Most Recent">Most Recent</option>
                              </select>
                            </div>
                          </div>
                          <div className="flex border-b gap-5 mb-6 pb-6">
                            {/* img */}
                            {/* img */}
                            <img
                              src="assets/images/avatar/avatar-10.jpg"
                              alt=""
                              className="rounded-full h-12 w-12"
                            />
                            <div className="flex flex-col gap-4">
                              <div className="flex flex-col gap-1">
                                <h4 className="text-base">
                                  Shankar Subbaraman
                                </h4>
                                {/* select option */}
                                {/* content */}
                                <p className="text-xs md:flex flex-row gap-3">
                                  <span className="text-gray-500">
                                    30 December 2024
                                  </span>
                                  <span className="text-green-600 font-semibold">
                                    Verified Purchase
                                  </span>
                                </p>
                              </div>
                              {/* rating */}
                              <div className="md:flex md:items-center gap-3">
                                <small className="text-yellow-500 inline-flex items-center">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </small>
                                <span className="text-gray-900 font-semibold">
                                  Need to recheck the weight at delivery point
                                </span>
                              </div>
                              {/* text*/}
                              <p>
                                Product quality is good. But, weight seemed less
                                than 1kg. Since it is being sent in open
                                package, there is a possibility of pilferage in
                                between. FreshCart sends the veggies and fruits
                                through sealed plastic covers and Barcode on the
                                weight etc. .
                              </p>
                              <div className="flex gap-2">
                                <div className="border-4 w-12 h-12">
                                  {/* img */}
                                  <img
                                    src="assets/images/products/product-img-1.jpg"
                                    alt=""
                                    className="max-w-full h-auto"
                                  />
                                </div>
                                <div className="border-4 w-12 h-12">
                                  {/* img */}
                                  <img
                                    src="assets/images/products/product-img-2.jpg"
                                    alt=""
                                    className="max-w-full h-auto"
                                  />
                                </div>
                                <div className="border-4 w-12 h-12">
                                  {/* img */}
                                  <img
                                    src="assets/images/products/product-img-3.jpg"
                                    alt=""
                                    className="max-w-full h-auto"
                                  />
                                </div>
                              </div>
                              {/* icon */}
                              <div className="flex justify-end gap-4">
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-thumb-up inline-block"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                                  </svg>
                                  Helpful
                                </a>
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="inline-block icon icon-tabler icon-tabler-flag"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" />
                                    <path d="M5 21v-7" />
                                  </svg>
                                  Report abuse
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="flex border-b gap-5 mb-6 pb-6">
                            {/* img */}
                            <img
                              src="assets/images/avatar/avatar-12.jpg"
                              alt=""
                              className="rounded-full h-12 w-12"
                            />
                            <div className="flex flex-col gap-4">
                              <div className="flex flex-col gap-1">
                                <h4 className="text-base">Robert Thomas</h4>
                                {/* content */}
                                <p className="text-xs md:flex flex-row gap-3">
                                  <span className="text-gray-500">
                                    29 December 2024
                                  </span>
                                  <span className="text-green-600 font-semibold">
                                    Verified Purchase
                                  </span>
                                </p>
                              </div>
                              {/* rating */}
                              <div className="md:flex md:items-center gap-3">
                                <small className="text-yellow-500 inline-flex items-center">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </small>
                                <span className="text-gray-900 font-semibold">
                                  Need to recheck the weight at delivery point
                                </span>
                              </div>
                              <p>
                                Product quality is good. But, weight seemed less
                                than 1kg. Since it is being sent in open
                                package, there is a possibility of pilferage in
                                between. FreshCart sends the veggies and fruits
                                through sealed plastic covers and Barcode on the
                                weight etc. .
                              </p>
                              {/* icon */}
                              <div className="flex justify-end gap-4">
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-thumb-up inline-block"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                                  </svg>
                                  Helpful
                                </a>
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="inline-block icon icon-tabler icon-tabler-flag"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" />
                                    <path d="M5 21v-7" />
                                  </svg>
                                  Report abuse
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="flex border-b gap-5 mb-6 pb-6">
                            {/* img */}
                            <img
                              src="assets/images/avatar/avatar-9.jpg"
                              alt=""
                              className="rounded-full h-12 w-12"
                            />
                            <div className="flex flex-col gap-4">
                              <div className="flex flex-col gap-1">
                                <h4 className="text-base">Barbara Tay</h4>
                                {/* content */}
                                <p className="text-xs md:flex flex-row gap-3">
                                  <span className="text-gray-500">
                                    28 December 2024
                                  </span>
                                  <span className="text-red-600 font-semibold">
                                    Unverified Purchase
                                  </span>
                                </p>
                              </div>
                              {/* rating */}
                              <div className="md:flex md:items-center gap-3">
                                <small className="text-yellow-500 inline-flex items-center">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </small>
                                <span className="ml-3 text-gray-900 font-semibold">
                                  Need to recheck the weight at delivery point
                                </span>
                              </div>
                              <p>
                                Everytime i ordered from fresh i got greenish
                                yellow bananas just like i wanted so go for it ,
                                its happens very rare that u get over riped
                                ones.
                              </p>
                              {/* icon */}
                              <div className="flex justify-end gap-4">
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-thumb-up inline-block"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                                  </svg>
                                  Helpful
                                </a>
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="inline-block icon icon-tabler icon-tabler-flag"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" />
                                    <path d="M5 21v-7" />
                                  </svg>
                                  Report abuse
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="flex border-b gap-5 mb-6 pb-6">
                            {/* img */}
                            <img
                              src="assets/images/avatar/avatar-8.jpg"
                              alt=""
                              className="rounded-full h-12 w-12"
                            />
                            <div className="flex flex-col gap-4 w-full">
                              <div className="flex flex-col gap-1">
                                <h4 className="text-base">Sandra Langevin</h4>
                                {/* content */}
                                <p className="text-xs md:flex flex-row gap-3">
                                  <span className="text-gray-500">
                                    8 December 2024
                                  </span>
                                  <span className="text-red-600 font-semibold">
                                    Unverified Purchase
                                  </span>
                                </p>
                              </div>
                              {/* rating */}
                              <div className="md:flex md:items-center gap-3">
                                <small className="text-yellow-500 inline-flex items-center">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-star-filled"
                                    width={14}
                                    height={14}
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    ></path>
                                    <path
                                      d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"
                                      strokeWidth={0}
                                      fill="currentColor"
                                    />
                                  </svg>
                                </small>
                                <span className="text-gray-900 font-semibold">
                                  Great product
                                </span>
                              </div>
                              <p>
                                Great product &amp; package. Delivery can be
                                expedited.
                              </p>
                              {/* icon */}
                              <div className="flex justify-end">
                                <a href="#" className="text-gray-500">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="icon icon-tabler icon-tabler-thumb-up inline-block"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                                  </svg>
                                  Helpful
                                </a>
                                <a href="#" className="text-gray-500 ml-4">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="inline-block icon icon-tabler icon-tabler-flag"
                                    width={18}
                                    height={18}
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path
                                      stroke="none"
                                      d="M0 0h24v24H0z"
                                      fill="none"
                                    />
                                    <path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z" />
                                    <path d="M5 21v-7" />
                                  </svg>
                                  Report abuse
                                </a>
                              </div>
                            </div>
                          </div>
                          <div className="mb-4">
                            <a
                              href="#"
                              className="btn inline-flex items-center gap-x-2 bg-white text-gray-800 border-gray-300 border disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-gray-700 hover:border-gray-700 active:bg-gray-700 active:border-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300"
                            >
                              Read More Reviews
                            </a>
                          </div>
                        </div>
                        <div className="flex flex-col gap-4">
                          {/* rating */}
                          <h3>Create Review</h3>
                          <div className="border-b flex flex-col gap-4 pb-6">
                            <h3 className="text-md font-semibold">
                              Overall rating
                            </h3>
                            <div className="rater" />
                          </div>
                          <div className="border-b flex flex-col gap-6 pb-6">
                            <h3 className="text-md font-semibold">
                              Rate Features
                            </h3>
                            <div className="flex flex-col gap-2">
                              <h4 className="text-base font-semibold">
                                Flavor
                              </h4>
                              <div className="rater" />
                            </div>
                            <div className="flex flex-col gap-2">
                              <h4 className="text-base font-semibold">
                                Value for money
                              </h4>
                              <div className="rater" />
                            </div>
                            <div className="flex flex-col gap-2">
                              <h4 className="text-base font-semibold">Scent</h4>
                              <div className="rater" />
                            </div>
                          </div>
                          {/* form control */}
                          <div className="border-b flex flex-col gap-2 pb-6">
                            <h4 className="text-base font-semibold">
                              Add a headline
                            </h4>
                            <input
                              type="text"
                              className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                              placeholder="What’s most important to know"
                            />
                          </div>
                          <div className="border-b flex flex-col gap-2 pb-6">
                            <h4 className="text-base font-semibold">
                              Add a photo or video
                            </h4>
                            <p>
                              Shoppers find images and videos more helpful than
                              text alone.
                            </p>
                            <div
                              id="my-dropzone"
                              className="profile-dropzone dropzone mt-4 border-dashed rounded-2 min-h-0 dz-clickable"
                            >
                              <div className="dz-default dz-message">
                                <button className="dz-button" type="button">
                                  Drop files here to upload
                                </button>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            {/* heading */}
                            <h4 className="text-base font-semibold">
                              Add a written review
                            </h4>
                            <textarea
                              className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                              rows={3}
                              placeholder="What did you like or dislike? What did you use this product for?"
                              defaultValue={""}
                            />
                          </div>
                          {/* button */}
                          <div className="flex justify-end">
                            <a
                              href="#"
                              className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
                            >
                              Submit Review
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* tab pane */}
                <div
                  className="tab-pane block"
                  id="sellerInfo-tab-pane"
                  role="tabpanel"
                  aria-labelledby="sellerInfo-tab"
                  tabIndex={0}
                >
                  ...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetail;
