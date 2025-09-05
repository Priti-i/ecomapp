import { useState, useEffect } from "react";
import axios from "axios";
//import {apikey } from "../config/ConstData";
const Order = () => {
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const [orderData, setOrderData] = useState([]);
  const [userData, setUserData] = useState(() => {
    const storedUserData = sessionStorage.getItem("user");
    return storedUserData ? JSON.parse(storedUserData) : {};
  });
  const fetchOrder = async (user_id) => {
    const formData = new FormData();
    formData.append("user_id", user_id);
    const response = await axios.post(
      "/api/Product/user_wise_orders",
      formData,
      {
        headers: {
          "x-api-key": apikey,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    if (response.data.message === "success") {
      setOrderData(response.data.result);
      console.log(response.data.result);
    } else {
      console.error(response.data.error_msg);
    }
  };
  const handleStorage = () => {
    const handleStorageChange = () => {
      const updatedUserData = sessionStorage.getItem("user");
      setUserData(updatedUserData ? JSON.parse(updatedUserData) : {});
    };

    // Listen for changes to sessionStorage
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  };
  useEffect(() => {
    handleStorage();
    fetchOrder(userData.user_id);
  }, []);

  return (
    <>
      {orderData.length > 0 ? (
        <div className="container">
          <div className="lg:col-span-10 md:col-span-8 col-span-12">
            <div className="py-6 md:p-6 lg:p-10">
             
              <h2 className="mb-6 text-lg">Your Orders</h2>
              <div className="block w-full overflow-auto scrolling-touch">
              
                <table className="w-full max-w-full bg-transparent whitespace-nowrap table-with-checkbox">
                 
                  <thead className="bg-gray-100">
                    <tr className="border-gray-300 border-b">
                      <th className="py-3 pl-6 text-left">Order</th>
                      <th className="py-3 pl-6 text-left">Date</th>

                      <th className="py-3 pl-6 text-left">Status</th>
                      <th className="py-3 pl-6 text-left">Amount</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                  
                    {orderData.map((item, index) => (
                      <tr className="border-gray-300 border-b" key={index}>
                        <td className="align-middle px-6 py-3">
                          <a href="#" className="text-inherit">
                            {item.order_rand_id}
                          </a>
                        </td>
                        <td className="align-middle px-6 py-3">
                          {item.order_date_time}
                        </td>

                        <td className="align-middle px-6 py-3">
                          <span className="inline-block p-1 text-sm align-baseline leading-none rounded bg-yellow-100 text-yellow-800 border border-yellow-200 font-semibold">
                            {item.order_status}
                          </span>
                        </td>
                        <td className="align-middle px-6 py-3">
                          ₹{item.order_grand_total}
                        </td>
                        <td className="text-gray-500 align-middle px-6 py-3">
                          <a
                            href="#"
                            className="text-inherit"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            data-bs-title="View"
                          >
                            <i className="feather-icon icon-eye" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p> Empty Order List</p>
      )}
    </>
  );
};
export default Order;
