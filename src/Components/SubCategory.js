import React from "react";
import { useState, useEffect } from "react";
import { useParams,useNavigate} from "react-router-dom";
//import {apikey } from "../config/ConstData";
import axios from 'axios';
const SubCategory = () => {
   const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
    const navigate = useNavigate();
  const [categories,setCategories]=useState([]);

  
  const { main_cat_slug } = useParams();

  const fetchCategories = async (main_cat_slug) => {
    try {
      const formData = new FormData();
      formData.append("main_cat_slug", main_cat_slug); // Append the value as form-data
  
      const response = await axios.post("/api/Product/sub_category", formData, {
        headers: {
          "x-api-key": apikey,
          "Content-Type": "multipart/form-data", // Important for form-data
        },
      });
  
      if (response.data.message === "success") {
        setCategories(response.data.result);
        console.log(response.data.result);
      } else {
        console.error(response.data.error_msg);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    console.log("main_cat_slug:", main_cat_slug);
    //const selectedCategoryId = 1; 
    //main_cat_id=1;
    fetchCategories(main_cat_slug);
  }, [main_cat_slug]);
  const handleCategoryClick = (sub_cat_slug) => {
    navigate(`/productlist/${sub_cat_slug}`); // Navigate to SubCategory.js with cat_id
  };
  return (
    <section className="my-6">
      <div className="container">
        <div className="grid grid-cols-1">
          <div className="mb-6">
            <h3 className="text-lg">Shop by Category</h3>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {categories.map((category) => (
            <div key={category.sub_cat_id} className="flex-none w-40 sm:w-56 md:w-64 lg:w-48">
              <a href={category.link} className="block">
                <div className="relative rounded-lg border bg-white border-gray-300 transition duration-300 hover:border-green-600 hover:shadow-md">
                  <div className="py-8 text-center">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="mb-3 mx-auto h-24 w-24 object-contain"
                    />
                    <div
                      className="text-base cursor-pointer"
                      onClick={() => handleCategoryClick(category.sub_cat_slug)}
                    >
                      {category.title}
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default SubCategory;