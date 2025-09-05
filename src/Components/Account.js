import axios from "axios";
import { useEffect, useState } from "react";
//import {apikey } from "../config/ConstData";

const Account = () => {
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const [userData, setUserData] = useState(() => {
    const storedUserData = sessionStorage.getItem("user");
    return storedUserData ? JSON.parse(storedUserData) : {};
  });
  
   useEffect(() => {
      const handleStorageChange = () => {
        const storedUserData = sessionStorage.getItem("user");
        setUserData(storedUserData ? JSON.parse(storedUserData) : {});
      };
    
      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const [image, setImage] = useState();
    const [state, setState] = useState([]);
    const [selectedState, setSelectedState] = useState(userData.state_id);
    const [city, setCity] = useState([]);
    const [selectedCity, setSelectedCity] = useState(userData.city_id);
   
    const fetchState = async () => {
      const response = await axios.post("/api/Product/state_list",{},
        {
          headers: {
            "x-api-key": apikey,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      if (response.data.message === "success") {
        setState(response.data.result);
      } else {
        console.error(response.data.error_msg);
      }
    };

    const fetchCity = async (state_id) => {
      const formData = new FormData();
      formData.append("state_id", state_id);
      const response = await axios.post( "/api/Product/state_wise_city_list", formData,
        {
          headers: {
            "x-api-key": apikey,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      if (response.data.message === "success") {
        setCity(response.data.result);
        console.log(response.data.result);
      } else {
        console.error(response.data.error_msg);
      }
    };  

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setUserData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    };
    

  const handleform = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in userData) {
      formData.append(key, userData[key]);
    }
    formData.append("state_id", selectedState);
    formData.append("city_id", selectedCity);
    if (image) formData.append("image", image);

    const headers = {
      "x-api-key": apikey,
      "Content-Type": "multipart/form-data",
    };
   
    try {
      const response = await axios.post("/api/User/update_profile",  formData, {
        headers,
      });

      if (response.data.message === "success") {
        console.log("Profile updated successfully");
        const updatedUserData = {
          ...userData,
          state_id: selectedState,
          city_id: selectedCity,
        };
        sessionStorage.setItem("user", JSON.stringify(updatedUserData)); // update session
      } else {
        console.error(response.data.error_msg);
      }
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  const handleState = (e) => {
    const selectedStateId = e.target.value;
    setSelectedState(selectedStateId);
    fetchCity(selectedStateId);
  };

  useEffect(() => {
    fetchState();
    if(selectedState)
      fetchCity(selectedState);
  }, []);
  return (
    <>
      <div className="lg:col-span-10 md:col-span-8 col-span-12">
        <div className="py-6 md:p-6 lg:p-10">
          <div className="mb-6">
            <h2 className="mb-0 text-lg">Account Setting</h2>
          </div>
          <form onSubmit={handleform}>
            <div className="flex flex-row gap-4">
             
              <div className="w-1/2">
                <h5 className="mb-4">Update</h5>
                <div className="grid grid-cols-6">
                  <div className="col-span-5">
                  <div>
                  <img src={ userData.image} alt="Preview" className="w-40 h-40 object-cover rounded-lg border mb-3" />
                  <input type="file"  accept="image/png, image/jpeg" onChange={(e) => setImage(e.target.files[0])} className="border p-2 rounded-lg w-full" />
                </div>

                    <div className="mb-3">
                      <label className="inline-block text-gray-800 font-medium mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstname"
                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                        value={userData.firstname}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="inline-block text-gray-800 font-medium mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                         name="lastname"
                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                        placeholder="chauhan"
                        value={userData.lastname}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="inline-block text-gray-800 font-medium mb-2">
                        Address
                      </label>
                      <textarea
                        type="text"
                        name="address"
                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                        placeholder="chauhan"
                        value={userData.address }
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="inline-block text-gray-800 font-medium mb-2">
                        Mobile number
                      </label>
                      <input
                        type="text"
                        name="mobile"
                        value={userData.mobile }
                        className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-1/2">
                <div className="mb-3">
                  <label className="inline-block text-gray-800 font-medium mb-2">
                    Pin code
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                    value={userData.pincode }
                    onChange={handleInputChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="inline-block text-gray-800 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                    placeholder="example@gmail.com"
                    value={userData.email }
                    onChange={handleInputChange}
                  />
                </div>

                {/* input */}
                <div className="mb-5 state">
                  <label className="inline-block text-gray-800 font-medium mb-2">
                    State
                  </label>
                  <select
                    className="border border-gray-300 rounded-lg w-full"
                    value={selectedState}
                    onChange={handleState}
                  >
                    <option value="">Select City</option>
                    {state.map((state, index) => (
                      <option key={index} value={state.state_id}>
                        {state.state_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-5 city">
                  <label className="inline-block text-gray-800 font-medium mb-2">
                    City
                  </label>
                  <select
                    className="border border-gray-300 rounded-lg w-full"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  >
                    <option value="">Select City</option>
                    {city.map((city, index) => (
                      <option key={index} value={city.city_id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <button
                    className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-100"
                    type="submit"
                  >
                    Update Details
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Account;
