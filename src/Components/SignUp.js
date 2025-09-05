import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {  toast } from 'react-toastify';
//import {apikey } from "../config/ConstData";

 const Signup = () => {
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const navigate =useNavigate();
  const[userInfo,setUserInfo]=useState("");
  const[mobile,setMobile]=useState("");
  const [isDisabled,setIsDisabled]=useState("OTP");
  const [firstname,setFirstname]= useState("");
  const [lastname,setLastname]=useState("");
  const [msg,setMsg]=useState("");
   const inputOtp= userInfo.otp;
  const handleOTP=async(e)=>{
    e.preventDefault();
    const inputdata={mobile};
    
   try{
           const response= await axios.post("api/Product/login",
           inputdata,
          {
            headers:{
            "x-api-key":apikey,
            "Content-type":"multipart/form-data",
          },
      })
        setMobile("");
   if(response.data.message==="success")
   {
    const userData=response.data.result;
    setUserInfo(userData);  //setUserInfo is asynchronous, the value won’t update instantly. that why we use  userData
    console.log(userData);
   
   if(userData.user_id) // Login
   {
    setIsDisabled("Login")
   }
   else{   //register
    setIsDisabled("register")
   }
  }
 
  }catch(error)
  {
    console.error(error);
  };
}
const handleLogin = (e) => {
  e.preventDefault();
  if (userInfo.otp === inputOtp && userInfo.user_id) {
    sessionStorage.setItem("user", JSON.stringify(userInfo)); // setsession for user
    const storedUser = sessionStorage.getItem("user");        // get user from session
    toast.success("Login Successfully");
    console.log( "user -", JSON.parse(storedUser));
    navigate(`/profile`);
    setIsDisabled("OTP");
  } else {
    toast.error("Please enter correct OTP");
  }
};

const handleRegister=async(e)=>{
  e.preventDefault();
  const otp=userInfo.otp;
  const mobile=userInfo.mobile;
  const inputData={firstname,lastname,otp,mobile};
  try{
    const response= await axios.post("api/Product/login",
                            inputData,{
                          headers:{
                            "x-api-key":apikey,
                            "Content-type":"multipart/form-data",
                          }}
                        )
                setFirstname('');
                setLastname('');        
                if (response.data.message === "success") {  // Fixed response handling
                  toast.success("Successfully registered");
                  setIsDisabled("OTP");
                } else{
          console.error(response.data.error_msg);
        }               

  }catch(error)
  {
      console.error(error);
  }
}
// phone no validation
const validPhoneNumber=(value)=>{
  const noPatter=/^[6-9]\d{9}$/;
  if(!noPatter.test(value))
  {
         setMsg("invalid mobile number");
  }
  else{
   setMsg("");
  }
  setMobile(value);
}

  return (
    <>
      <div
        className="modal fade active"
        id="userModal"
        tabIndex={-1}
        aria-labelledby="userModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content p-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800" id="userModalLabel">
                
              </h3>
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
            { isDisabled==="OTP" && (
            <div className="modal-body">
              <form className="needs-validation" noValidate="" onSubmit={handleOTP}>
                <div className="mb-3">
                  <label
                    htmlFor="mobileNumber"
                    className="mb-2 block text-gray-800"
                  >
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                    id="mobileNumber"
                    placeholder="Enter Your mobile Number"
                    required={true}
                    maxLength={10}
                    value={mobile}
                    onChange={(e)=>validPhoneNumber(e.target.value)}
                    
                  />
                  <div className="invalid-feedback">
                    Please enter mobile Number.
                  </div>
                  <p className="text-red-700">{msg}</p>
                </div>
               

                <button
                  type="submit"
                  className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 justify-center"
                  
                >
                  Next
                </button>
              </form>
            </div>
  )}

   {/*second form */}
   {isDisabled==="register" && 
            <div className="registation-form">
            <form onSubmit={ handleRegister}>
              <div className=" mb-3">
                <label className="mb-2 block text-gray-800">Enter OTP</label>
                <input
                  type="text"
                  className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                  name="Registerotp"
                  id="Registerotp"
                  placeholder="Enter otp"
                  required={true}
                  value={ userInfo.otp}
                />
               
              </div>

              <div className="mb-3">
                <label htmlFor="Fnamer" className="mb-2 block text-gray-800">
                  First Name
                </label>
                <input
                  type="text"
                  className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                  id="Fname"
                  placeholder="Enter Your First"
                  required={true}
                  value={firstname}
                  onChange={(e)=>setFirstname(e.target.value)}
                />
                <div className="invalid-feedback">Please enter Your name.</div>
              </div>

              <div className="mb-3">
                <label htmlFor="lastName" className="mb-2 block text-gray-800">
                  Last Name
                </label>
                <input
                  type="text"
                  className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                  id="lastName"
                  placeholder="Enter Your Last Name"
                  required={true}
                  value={lastname}
                  onChange={(e)=>setLastname(e.target.value)}
                />
                <div className="invalid-feedback">Please enter Last name.</div>
              </div>
          
              <button
                type="submit"
                className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 justify-center"
              >
                Register
              </button>

              <p>{msg}</p>
              </form> {/*second form */}
            </div>  } {/* end div */}

{ isDisabled==="Login" && 
           <div>
           <form onSubmit={handleLogin}>
           <div className=" mb-3">
           <label className="mb-2 block text-gray-800">Enter OTP</label>
           <input
             type="text"
             className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
             name="Loginotp"
             id="Loginotp"
             placeholder="Enter OTP"
             required={true}
             value={ userInfo.otp}
           />
          
           <br/>
           <button
                type="submit"
                className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 justify-center"
              >
                Login
              </button>
         </div>
           </form>
           </div>
          }
          </div>
        </div>
      </div>
      
    </>
  );
};
export default Signup;
