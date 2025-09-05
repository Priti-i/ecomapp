import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate,Link } from "react-router-dom";
import { clearCart } from "./Cartslice";
//import {apikey} from "../config/ConstData";
//import {cartItems } from "../config/ConstData";

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items) || [];
  
 
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const [userData, setUserData] = useState(() => {
    const storedUserData = sessionStorage.getItem("user");
    return storedUserData ? JSON.parse(storedUserData) : {};
  });

  useEffect(() => {
    const handleStorageChange = () => {
      const updatedUserData = sessionStorage.getItem("user");
      setUserData(updatedUserData ? JSON.parse(updatedUserData) : {});
    };

    // Listen for changes to sessionStorage
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const [state, setState] = useState([]);
  const [selectedState, setSelectedState] = useState(userData.state_id);
  const [city, setCity] = useState([]);
  const [selectedCity, setSelectedCity] = useState(userData.city_id);
  const [shippingCharges, setShippingCharges] = useState();
  const [paymentMode, setPaymentMode] = useState("Online");
  const [pincode, setPincode] = useState();
  const [shippingAddress, setShippingAddress] = useState();
  const [orderTransactionId, setOrderTransactionId] = useState("");
  const[isCouponOpen,setIsCouponOpen]=useState(false);
  const [couponCode, setCouponCode] = useState("");

 

  const fetchState = async () => {
    const response = await axios.post(
      "/api/Product/state_list",
      {},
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
    const response = await axios.post(
      "/api/Product/state_wise_city_list",
      formData,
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

  const handleState = (e) => {
    const selectedStateId = e.target.value;
    setSelectedState(selectedStateId);
    fetchCity(selectedStateId);
  };

  useEffect(() => {
    fetchState();
    if (selectedState) fetchCity(selectedState);
  }, []);

  const fetchShippingCharges = async (orderGrandTotal) => {
    try {
      const formData = new FormData();
      formData.append("order_grand_total", orderGrandTotal);
      const response = await axios.post(
        "/api/Product/calculate_shipping_charges",
        formData,
        {
          headers: {
            "x-api-key": apikey,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.message === "success") {
        setShippingCharges(parseFloat(response.data.result.shipping_charges));
       
      } else {
        setShippingCharges(0);
        console.error("Failed to fetch shipping charges");
      }
    } catch (error) {
      setShippingCharges(0);
      console.log("Error fetching shipping charges");
    }
  };
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + item.sell_price * item.quantity;
    }, 0);
  };

  useEffect(() => {
    const subtotal = calculateTotal();
    fetchShippingCharges(subtotal);
  }, [cartItems]);

  const calculateGrandTotal = () => {
    return calculateTotal() + shippingCharges;
  };

  // valid form
  const [validationErrors, setValidationErrors] = useState({
    shippingAddress: false,
    selectedState: false,
    selectedCity: false,
    pincode: false,
  });

  const validateForm = () => {
    const errors = {
      shippingAddress: !shippingAddress,
      selectedState: !selectedState,
      selectedCity: !selectedCity,
      pincode: !pincode,
    };

    setValidationErrors(errors);

    return !Object.values(errors).includes(true);
  };

  // Razorpay payment

  const loadRazorpayScript = () => {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  };

  const initiateRazorpay = async (orderId) => {
    try {
      await loadRazorpayScript();
      const options = {
        key: "rzp_test_ZhS8bbvtFrArBP",
        currency: "INR",
        amount: calculateGrandTotal() * 100,
        name: "Ezacus Technologies",
        discription: "order payment",
        image: "/path/to/logo.png",
        order_id: orderId,
        handler: function (response) {
          setOrderTransactionId(response.razorpay_payment_id);
          placeOrder(response.razorpay_payment_id);
        },
        notes: {
          address: shippingAddress,
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Error loading Razorpay script:", error);
    }
  };

  const placeOrder = async (transactionId) => {
    if (!userData.user_id) {
      toast.error("You Need To Be Logged In To Place An Order.");
      return;
    }
    if (!validateForm()) {
      toast.error("Please Fill All Required Fields.");
      return;
    }
    const subtotal = calculateTotal();
    const grandTotal = calculateGrandTotal();
    const orderPaymentStatus = paymentMode === "Online" ? "Paid" : "Pending";
    const orderData = {
      order_user_id: userData.user_id,
      order_shipping_address: shippingAddress,
      order_state: selectedState,
      order_city: selectedCity,
      order_pincode: pincode,
      order_payment_mode: paymentMode,
      order_payment_status: orderPaymentStatus,
      coupon_code_id: couponCode || "",
      coupon_amount: 0,
      product_details: cartItems.map((item) => ({
        detail_product_id: item.product_id,
        detail_product_qty: item.quantity,
        detail_product_price: item.sell_price,
       detail_product_variation: item.variation_package_id,
       detail_product_variation: item.var_id,
        detail_product_discount: item.discount,
      })),
      order_shipping_charges: shippingCharges,
      order_grand_total: grandTotal,

      ...(paymentMode === "Online" && { order_transaction_id: transactionId }),
    };

    try {
      const response = await axios.post("/api/Product/order_place", orderData, {
        headers: {
          "x-api-key": apikey,
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.message === "success") {
        toast.success("Your Order Has Been Placed Successfully!");
        dispatch(clearCart());
        navigate("/profile");
      } else {
        console.error(response.data.error_msg);
      }
    } catch (error) {
      console.error("error",error);
    }
  };

  return (
    <>
      <div className=" lg:w-1/2 md:w-full ">
        {/* card */}
        <div className="relative border-l min-w-0 m-2 ">
          <div className="card-body flex flex-col gap-4">
            <h2 className="text-md">Summary</h2>

            {/* list group */}
           
              <div className="flex flex-col">
              <form method="post" >  {/*post method */}
                <div className="flex flex-row gap-4">
                  {/* First Name */}
                  <div className="flex flex-col w-1/2">
                    <label className="text-gray-800 font-medium mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstname"
                      id="firstname"
                      className="border border-gray-300 text-gray-900 rounded-lg w-full text-base p-2"
                      value={userData.firstname}
                      disabled
                    />
                  </div>

                  {/* Last Name */}
                  <div className="flex flex-col w-1/2">
                    <label className="text-gray-800 font-medium mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastname"
                      id="lastname"
                      className="border border-gray-300 text-gray-900 rounded-lg w-full text-base p-2"
                      placeholder="chauhan"
                      value={userData.lastname}
                      disabled
                    />
                  </div>
                </div>

                <div className="flex flex-row gap-4">
                  {/* State */}
                  <div className="flex flex-col w-1/2">
                    <label className="text-gray-800 font-medium mb-2">
                      State
                    </label>
                    <select
                      className="border border-gray-300 text-gray-900 rounded-lg w-full text-base p-2"
                      value={selectedState}
                      onChange={handleState}
                      id="order_state"
                      name="order_state"
                    >
                      <option value="">Select State</option>
                      {state.map((state, index) => (
                        <option key={index} value={state.state_id}>
                          {state.state_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div className="flex flex-col w-1/2">
                    <label className="text-gray-800 font-medium mb-2">
                      City
                    </label>
                    <select
                      className="border border-gray-300 text-gray-900 rounded-lg w-full text-base p-2"
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      id="order_city"
                      name="order_city"
                    >
                      <option value="">Select City</option>
                      {city.map((city, index) => (
                        <option key={index} value={city.city_id}>
                          {city.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className=" flex flex-row gap-4">
                  <div className="flex flex-col w-1/2">
                    <label className="inline-block text-gray-800 font-medium mb-2">
                      Pin code
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      className="border border-gray-300 text-gray-900 rounded-lg  focus:border-green-600 block p-2 px-3   max-w-64 text-base"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <label className="inline-block text-gray-800 font-medium mb-2">
                  Address
                </label>
                <textarea
                  type="text"
                  name="address"
                  className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 disabled:opacity-50 disabled:pointer-events-none w-full text-base"
                  placeholder="chauhan"
                  rows="4"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  required
                />
              </form>
                {/*hidden field*/}
                <input
                  type="hidden"
                  value={userData.user_id}
                  name="order_user_id"
                  id="order_user_id"
                  required
                />
                <input
                  type="hidden"
                  value={shippingCharges}
                  name="order_shipping_charges"
                  id="order_shipping_charges"
                  required
                />
                <input
                  type="hidden"
                  value={calculateGrandTotal()}
                  name="order_grand_total"
                  id="order_grand_total"
                  required
                />
              </div>
              {/*coupon code */}
              <div className="flex flex-col">
                <Link onClick={() => setIsCouponOpen(!isCouponOpen)}>Have a Coupon Click herer to Enter coupon code </Link>
                {isCouponOpen && 
                  <div> 
                  <input type="text" name="coupon" id="coupon" value={couponCode} onChange={(e)=>setCouponCode}/>
                  <button onClick={()=>setIsCouponOpen(false)}>Apply</button>
                  </div>
                }
              </div>
              <ul className="flex flex-col pt-10">
                {/* list group item */}
                <li className="relative py-3 px-4 -mb-px border-b border-r-0 border-l-0 border-gray-300 no-underline flex justify-between items-start">
                  <div>
                    <div>Item Subtotal</div>
                  </div>
                  <span> ₹ {calculateTotal()}</span>
                </li>
                {/* list group item */}
                <li className="relative py-3 px-4 -mb-px border-b border-r-0 border-l-0 border-gray-300 no-underline flex justify-between items-start">
                  <div>
                    <div>Discount</div>
                  </div>
                  <span>₹ 0</span>
                </li>
                {/* list group item */}
                <li className="relative py-3 px-4 -mb-px border-r-0 border-l-0 border-gray-300 no-underline flex justify-between items-start">
                  <div>
                    <div className="font-bold text-gray-800">Grant Total</div>
                  </div>
                  <span className="font-bold text-gray-800">
                    {" "}
                    ₹ {calculateGrandTotal()}
                  </span>
                </li>
              </ul>

              <div>
                <div className="grid">
                  {/* btn */}

                  <div className="flex items-center gap-10 p-3">
                    <label className="flex items-center gap-2 font-bold  text-base">
                      <input
                        type="radio"
                        name="order_payment_mode"
                        value="InCash"
                        className="w-4 h-4"
                        onChange={(e) => {
                          setPaymentMode(e.target.value);
                        }}
                      />
                      Cash on Delivery
                    </label>

                    <label className="flex items-center gap-2 font-bold text-base">
                      <input
                        type="radio"
                        name="order_payment_mode"
                        value="Online"
                        className="w-4 h-4"
                        onChange={(e) => {
                          setPaymentMode(e.target.value);
                        }}
                      />
                      Online
                    </label>
                  </div>
                </div>
              </div>
          
            <button
              className="btn max-w-40  bg-green-600 text-white border-green-600 "
              type="submit"
              onClick={() => {
                if (validateForm()) {
                  paymentMode === "Online" ? initiateRazorpay() : placeOrder();
                } else {
                  toast.error("Please fill all required fields.");
                }
              }}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default Checkout;
