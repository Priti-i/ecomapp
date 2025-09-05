import React, { useState } from "react";
import axios from "axios";
import validator from "validator";
import { ToastContainer, toast } from 'react-toastify';
//import {apikey } from "../config/ConstData";
const Contact = () => {
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("Active");
  const [phoneError,setPhoneError]=useState("");
  const [emailError,setEmailError]=useState("");

 
 const validPhoneNumber=(value)=>{
         const noPatter=/^[6-9]\d{9}$/;
         if(!noPatter.test(value))
         {
                setPhoneError("invalid mobile number");
         }
         else{
          setPhoneError("");
         }
         setPhone(value);
 }
 const validEmail=(email)=>{
       if(validator.isEmail(email))
       {
        setEmailError("Valid eamil");
       }
       else{
        setEmailError("Enter valid email");
       }
       setEmail(email);
 }

  const sendContact = async (e) => {
    if(name=='' || email=='' || phone=='' || subject=='' || message==''  )
    {
      console.error("All field are Required");
      return;
    }
   
    e.preventDefault();
    const headers = {
      "x-api-key": apikey,
      "Content-Type": "multipart/form-data",
    };
    const inputData={name, email, phone, subject,message, status: "Active"};

    try {
      const response = await axios.post("/api/Product/insert_contact_form",
        inputData,
        { headers }
      );

      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setStatus("Active");
      if (response.status === 200) {
        toast.success("Message has to sent successfully");
      }
      else {
        toast.error(response.data.error_msg);
      } 

    } catch (error) {
      console.error("API Error:", error);
    }
  };
  return (
    <>
      <section className="my-10">
        {/* container */}
        <div className="container">
          <div className="flex flex-wrap justify-center">
            <div className="lg:mx-1/5 lg:w-2/3 w-full">
              <div className="flex flex-wrap">
                <div className="w-full mb-8">
                  {/* card */}
                  <h1 className="text-xl">Retailer Inquiries</h1>
                  <p className="text-md">
                    This form is for retailer inquiries only. For all other
                    customer or shopper support requests, please visit the links
                    below this form.
                  </p>
                </div>
              </div>
              {/* form */}
              <form
                className="flex md:flex-wrap lg:flex-nowrap gap-4 flex-col needs-validation"
                noValidate=""
                onSubmit={sendContact}
              >
                {/* input */}
                <div className="flex flex-col md:flex-row gap-3">
                  {/* Name */}
                  <div className="w-full md:w-1/2 flex flex-col gap-2">
                    <label
                      className="text-gray-800 font-medium inline-block"
                      htmlFor="contactFName"
                    >
                      First Name
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="contactFName"
                      className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                      name="contactFName"
                      placeholder="Enter Your First Name"
                      required={true}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <div className="invalid-feedback">
                      Please enter firstname.
                    </div>
                  </div>

                  {/* email */}
                  <div className="w-full md:w-1/2 flex flex-col gap-2">
                    <label
                      className="text-gray-800 font-medium inline-block"
                      htmlFor="contactEmail"
                    >
                      Email
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="contactEmail"
                      name="contactEmail"
                      className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                      placeholder="Enter Your Email"
                      required={true}
                      value={email}
                      onChange={(e) => validEmail(e.target.value)}
                    />
                    <div className="invalid-feedback">Please enter email.</div>
                    {emailError && <p className="text-red-500">{emailError}</p>}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-3">
                  <div className="w-full md:w-1/2 flex flex-col gap-2">
                    {/* phone */}
                    <label
                      className="text-gray-800 font-medium inline-block"
                      htmlFor="contactPhone"
                    >
                      Phone
                    </label>
                    {/* input */}
                    <input
                      type="text"
                      id="contactPhone"
                      name="contactPhone"
                      className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                      placeholder="Your Phone Number"
                      required={true}
                      value={phone}
                      maxLength={10}
                      onChange={(e) => validPhoneNumber(e.target.value)}
                    />
                    {phoneError && <p className="text-red-600">{phoneError}</p>}
                    <div className="invalid-feedback">Please enter phone.</div>
                  </div>
                  {/*subject*/}
                  <div className="w-full md:w-1/2 flex flex-col gap-2">
                    <label
                      className="text-gray-800 font-medium inline-block"
                      htmlFor="contactFSubject"
                    >
                      Subject
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="contactFSubject"
                      className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                      name="contactFSubject"
                      placeholder="Enter Your Subject"
                      required={true}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                    <div className="invalid-feedback">
                      Please enter Subject.
                    </div>
                  </div>
                </div>
                <div className="w-full flex flex-col gap-2">
                  {/* input */}
                  <label
                    className="text-gray-800 font-medium inline-block"
                    htmlFor="contactTearea"
                  >
                    Textarea
                  </label>
                  <textarea
                    rows={3}
                    id="contactTearea"
                    className="form-control border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                    placeholder="Additional Comments"
                    required={true}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <div className="invalid-feedback">
                    Please enter a message in the textarea.
                  </div>
                </div>
                <div className="w-full flex flex-row gap-2">
                  {/* btn */}
                  <button
                    type="submit"
                    className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
                  >
                    Submit
                  </button>
                </div>
              </form>

         
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Contact;
