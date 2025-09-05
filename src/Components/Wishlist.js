import { useEffect, useState } from "react";
import {Link} from "react-router-dom"
import axios from "axios";
import { toast } from "react-toastify";
//import {apikey } from "../config/ConstData";

const Wishlist=()=>{
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
   const [userData, setUserData] = useState(() => {
   const storedUserData = sessionStorage.getItem("user");
     return storedUserData ? JSON.parse(storedUserData) : {}; 
   });

    const [list,setList] =useState([]);
    const user_id = userData?.user_id
    const fetchWishlist=async(user_id)=>{
          try {
            const formData=new FormData();
            formData.append("user id",user_id);
            const response =await axios.post("/api/Product/wishlist_product_list",
               formData,{
                headers:{
                  "x-api-key":apikey,
                  "Content-type":"multipart/form-data"
                }
               }
            )
            if(response.data.message==="success")
            {
              console.log(response.data.result);
              setList(response.data.result);
            }
          }catch(error)
          {
             console.error(error);
          }
    }
    useEffect(() => {
      fetchWishlist(user_id);
    }, [user_id]);

    const handleDelete=async(product_id,w_id)=>{
      try{
      const formData=new FormData();
      formData.append("product_id",product_id);
      formData.append("w_id",w_id);
      const removeData=await axios.post("/api/Product/product_delete_wishlist",
        formData,{
          headers:{
            "x-api-key":apikey,
            "Content-type":"multipart/form-data",
          }
        }

      )
      if(removeData.data.message==="success")
      {
        toast.success("deleted");
        setList(prevList => prevList.filter(item => item.w_id !== w_id));
      }
    }catch(error)
    {
      console.error(error);
    }

    }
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
              <li className="inline-block text-green-600 mr-2">
                <a href="#!">
                  Shop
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
              <li
                className="inline-block text-gray-500 active"
                aria-current="page"
              >
                My Wishlist
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
  <div className="my-10">
    <div className="container">
      <div className="flex flex-wrap gap-6">
        <div className="w-full">
          {/* card */}
          <h1 className="text-xl">My Wishlist</h1>
          <p>There are {list.length} products in this wishlist.</p>
        </div>
        {/* table */}
        
        <div className="block w-full overflow-auto scrolling-touch">
          <table className="w-full max-w-full bg-transparent whitespace-nowrap table-with-checkbox">
            <thead className="bg-gray-100">
              <tr className="border-gray-300 border-b">
                <th className="py-3 pl-6 text-left">
                  {/* form check */}
                  <div className="block mb-2">
                    {/* input */}
                    <input
                      className="w-4 h-4 text-green-600 bg-white border-gray-300 rounded focus:ring-green-600 focus:outline-none focus:ring-2"
                      type="checkbox"
                      defaultValue=""
                      id="checkAll"
                    />
                    {/* label */}
                    <label
                      className="text-gray-700 inline-block"
                      htmlFor="checkAll"
                    />
                  </div>
                </th>
                <th className="px-6 py-3 text-left" />
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
                <th className="px-6 py-3 text-left">Remove</th>
              </tr>
            </thead>
          
            {list.map((product)=>(

              product.variations && product.variations.length > 0 ? (
            <tbody key={product.w_id}>
              <tr className="border-gray-300 border-b"  >
             
                <td className="align-middle px-6 py-3" >
                  {/* form check */}
                  <div className="relative block">
                    {/* input */}
                    <input
                      className="w-4 h-4 text-green-600 bg-white border-gray-300 rounded focus:ring-green-600 focus:outline-none focus:ring-2"
                      type="checkbox"
                      defaultValue=""
                      id="chechboxTwo"
                    />
                    {/* label */}
                    <label
                      className="text-gray-700 inline-block pl-6"
                      htmlFor="chechboxTwo"
                    />
                  </div>
                </td>
                <td className="align-middle px-6 py-3">
                  <a href="#">
                    <img src={product.image}
                      className="w-16 h-16 max-w-screen-lg"
                      alt=""
                    />
                  </a>
                </td>
                
                <td className="align-middle px-6 py-3">
                  <div>
                    <div className="text-base font-semibold text-gray-900">
                      <Link to="#" className="text-inherit">
                        {product.title}
                      </Link>
                    </div>
                    <span className="text-sm"> {product.variations[0].mrp_price}</span>
                  </div>
                </td>
                <td className="align-middle px-6 py-3"> {product.variations[0].sell_price}</td>
               

                <td className="align-middle px-6 py-3">
                  <span className="inline-block p-1 text-center font-semibold text-sm align-baseline leading-none rounded text-white bg-green-600">
                    In Stock
                  </span>
                </td>
                <td className="align-middle px-6 py-3">
                  <button
                    type="button"
                    className="btn btn-sm gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
                  >
                    Add to Cart
                  </button>
                </td>
                <td className="align-middle px-6 py-3">
                  <button  onClick={()=>handleDelete(product.product_id,product.w_id)}
                    href="#"
                    className="text-gray-700 inline-block"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title="Delete"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="icon icon-tabler icon-tabler-trash"
                      width={18}
                      height={18}
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M4 7l16 0" />
                      <path d="M10 11l0 6" />
                      <path d="M14 11l0 6" />
                      <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                      <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                    </svg>
                  </button>
                  
                </td>
              </tr>
            </tbody>
              ):(<p>no variation</p>)
          ))}
          </table>
        </div>
      </div>
    </div>
  </div>
</main>


        </>
    );
}
    export default Wishlist;
