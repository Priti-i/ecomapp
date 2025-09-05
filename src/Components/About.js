import axios from "axios";
import {useState,useEffect} from "react";
//import {apikey } from "../config/ConstData";

const About =()=>{
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
const [isabout,setIsabout]=useState({});
const fetchAbout=async()=>{
    try{
        const response= await axios.post("/api/Product/about_data",{},
            {
                headers:{
                    "x-api-key":apikey,
                    "Content-Type":"multipart/form-data"
                }
            }
        )
        if(response.data.message==="success")
        {
            setIsabout(response.data.result);
            console.log(response.data.result);
        }
        else{
            console.log(response.data.error_msg);
        }
    }catch(error)
    {
 console.error(error);
    }
}
useEffect(()=>{
fetchAbout();
},[]);

    return (
    <>
   
    
    <section className="my-10">
      {/* container */}
      <div className="container">
        <div className="flex flex-wrap justify-center">
          <div className="lg:mx-1/6 xl:w-4/5 w-full">
            <div className="flex gap-6 flex-wrap md:flex-nowrap items-center mb-8">
              <div className="md:w-1/2">
                {/* text */}
                <div className="lg:mx-20 flex flex-col gap-4">
                  <h1 className="text-2xl leading-tight">
                   About
                  </h1>
                  <p className="text-md" dangerouslySetInnerHTML={{ __html: isabout.about }}>
                  
                  </p>
                </div>
              </div>
              
            </div>
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="w-full">
                {/* heading */}
                <h2 className="text-xl">Ready to get started?</h2>
              </div>
              <div className="grid md:grid-row gap-6">
                {/* card */}
                <div className="card bg-gray-100 border-0">
                  {/* card body */}
                  <div className="card-body p-8 flex flex-col gap-5" dangerouslySetInnerHTML={{ __html: isabout.core_value}}>

                  </div>
                </div>
        
              </div>
              <div className="grid md:grid-row gap-6">
                {/* card */}
                <div className="card bg-gray-100 border-0">
                  {/* card body */}
                  <div className="card-body p-8 flex flex-col gap-5" dangerouslySetInnerHTML={{ __html: isabout.return_policy}}>

                  </div>
                </div>
        
              </div>
              <div className="w-full">
                {/* text */}
                <p>
                  For assistance using Freshcart services, please visit our
                  <a href="#" className="text-gray-600">
                    Help Center
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    </>
    )
};
export default About;