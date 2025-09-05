import axios from "axios";
import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import {Link} from "react-router-dom";
//import {apikey } from "../config/ConstData";
//apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
const Blogdetail=()=>{
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";  
    const {slug}=useParams();
    const[blogdetail,setBlogdetail]=useState([]);

    const blogdata = async (slug) => {
        try {
          if (!slug) return; // Prevent API call if slug is empty or undefined
    
          const formData = new FormData();
          formData.append("slug", slug);
    
          const response = await axios.post("/api/Product/blog_details", formData, {
            headers: {
              "x-api-key": apikey,
              "Content-Type": "multipart/form-data",
            },
          });
    
          if (response.data.message === "success") {
            setBlogdetail(response.data.result);
            console.log(response.data.result);
          } else {
            console.error("API Error:", response.data.error_msg);
          }
        } catch (error) {
          console.error("Error fetching blog details:", error);
        }
      };
    
      useEffect(() => {
        blogdata(slug);
      }, [slug]);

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
                <Link to="/blog">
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
                Blog Single
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
  <div className="my-10">
    <div className="container">
      <div className="flex flex-wrap justify-center">
      {blogdetail.map((blog)=>(
        <div className="md:w-2/3 px-4 md:mx-1/5" key={blog.blog_id}>
          {/* text */}
          <div className="flex flex-col gap-4">
           
            <h1 className="text-center leading-tight text-2xl">
              {blog.title}
            </h1>
            <div className="flex justify-center text-gray-700 text-sm gap-4">
              <span>{blog.added_date}</span>
            </div>
          </div>
          {/* img */}
          <div className="my-8">
            <img
              src={blog.image}
              alt={blog.title}
              className="max-w-full h-auto rounded-lg"
            />
          </div>
          <div>
            {/* text */}
            <div className="flex flex-col gap-6">
              <p dangerouslySetInnerHTML={{ __html: blog.blog_description }}>
               
              </p>
            </div>
           
            <hr className="my-8" />
          </div> 
        </div>
    ))}
      </div>
    </div>
  </div>
</main>
</>
    );
}
    export default Blogdetail;