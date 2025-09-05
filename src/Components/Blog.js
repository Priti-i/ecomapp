import React from "react";
import axios from "axios";
import { useState,useEffect } from "react";
import {Link} from "react-router-dom";
//import {apikey } from "../config/ConstData";

const Blog=()=>{
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
    const [blog,setBlog]=useState([]);
    const [pagination,setPagination]=useState({ current_page: 1,total_pages:2 });
const per_page=12;
    const fetchBlog=async(page,per_page)=>{

        try{
         const formData=new FormData();
         formData.append("page", page);
         formData.append("per_page", per_page);
            const response=await axios.post("/api/Product/blog_list",formData,
                {
                    headers:{
                    "x-api-key":apikey,
                    "Content-Type":"multipart/form-data",
                }} 
            )
            if(response.data.message==="success")
            {
                setBlog(response.data.result);
                console.log(response.data.result);
            }
            else{
                console.error(response.data.error_msg);
            }

        }catch(error)
        {
          console.error(error);
        }
    }
    useEffect(()=>{
     fetchBlog(pagination.current_page,per_page);
    },[pagination.current_page]);

    const handlePageChange = (page) => {
   
        if (page >= 1 && page <= pagination.total_pages) {
          setPagination((prev) => ({ ...prev, current_page: page }));
        }
      };
    return(
        <>
        <main>
  <div className="mt-4">
    <div className="container">
      <div className="flex flex-wrap">
        <div className="w-full">
          {/* breadcrumb */}
          <nav aria-label="breadcrumb">
            <ol className="flex flex-wrap">
              <li className="inline-block text-green-600 mr-2">
                <Link href="/">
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
              <li className="inline-block text-green-600 mr-2">
                <Link to="#!">
                  Blog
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
              <li
                className="inline-block text-gray-500 active"
                aria-current="page"
              >
                Blog Category
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>

  <div className="my-10">
  
    <div className="container">
   
      <div className="flex flex-wrap">
        <div className="w-full mb-6">
          {/* card */}
          <h1 className="text-xl">Blogs</h1>
        </div>
      </div>
    
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-12">
        {blog.map((blog)=>(
        <div className="flex flex-col gap-4" key={blog.blog_id}>
          <div className="flex flex-col">
            <a href="#!">
              {/* img */}
              <div className="img-zoom">
                <img
                  src={blog.image}
                  alt=""
                  className="max-w-full h-auto w-full"
                />
              </div>
            </a>
          </div>
          {/* text */}
          {/* text */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-md">
                <Link to={`/blogdetail/${blog.slug}`} className="text-inherit">
                 {blog.title}
                </Link>
              </h2>
              <p dangerouslySetInnerHTML={{__html: blog.blog_description.slice(0, 100) + "..." }}>
              
              </p>
            </div>
            <div className="flex justify-between text-gray-500 text-sm">
              <span>{blog.added_date}</span>
              <span>
               <Link to={`/blogdetail/${blog.slug}`}>read more</Link>
              </span>
            </div>
          </div>
        </div>
        ))}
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

  </div>

</main>


        </>
    )
}
export default Blog;