import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { toast } from 'react-toastify';
import { addToCart,removeCart,clearCart,updateQuantity} from "./Cartslice";

const ShopCart = () => {
  const dispatch=useDispatch();
  const cartItems = useSelector((state) => state.cart.items) || [];
  const setQuantity=(product_id,var_id,newQuantity)=>{
    dispatch(updateQuantity({ productId:product_id, varId:var_id, quantity:newQuantity}))
    }

    const handleRemoveItem=(product_id,var_id)=>{
        dispatch( removeCart({productId:product_id,varId:var_id}))
        toast.error("Product is remove from cart");
    }
    const handleClear=()=>{
      dispatch(clearCart());
      toast.success("cart is empty");
}
  return (
    <>
      <div
        className="offcanvas offcanvas-right"
        tabIndex={-1}
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header border-b">
          <div>
            <h5 id="offcanvasRightLabel">Shop Cart</h5>
            <span>Location in 382480</span>
          </div>
          <button
            type="button"
            className="btn-close text-inherit"
            data-bs-dismiss="offcanvas"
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
        <div className="offcanvas-body p-4">
          <div>
            {/* alert */}
            <div
              className="bg-red-500 bg-opacity-25 text-red-800 mb-3 rounded-lg p-4"
              role="alert"
            >
              You’ve got FREE delivery. Start
              <Link to="#!" className="alert-link">
                checkout now!
              </Link>
            </div>
  
            { cartItems.length > 0 ?( cartItems.map((item) => (
              <ul key={item.var_id} className="list-none">
                <li className="py-3 border-t">
                  <div className="flex items-center">
                    {/* Image and title */}
                    <div className="w-1/2 md:w-1/2 lg:w-3/5">
                      <div className="flex">
                        <img src={item.image} alt="Ecommerce" className="w-16 h-16" />
                        <div className="ml-3">
                          <h6>{item.package}</h6>
                          <span><small className="text-gray-500 ">₹{item.sell_price}</small></span>
                          <div class="mt-2 small leading-none">
										<a href="#!" class="text-green-600 flex items-center">
											<span class="mr-1 align-text-bottom">
												<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-trash" width="14"
													height="14" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
													stroke-linecap="round" stroke-linejoin="round">
													<path stroke="none" d="M0 0h24v24H0z" fill="none" />
													<path d="M4 7l16 0" />
													<path d="M10 11l0 6" />
													<path d="M14 11l0 6" />
													<path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
													<path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
												</svg>
											</span>
											<button  onClick={() => handleRemoveItem(item.product_id,item.var_id)}>Remove</button>
										</a>
									</div>
                        </div>
                      </div>
                    </div>
                    {/* Quantity controls */}
                    <div className="w-1/3 md:w-1/4 lg:w-1/5">
                      <button onClick={()=>{setQuantity(item.product_id,item.var_id,item.quantity-1)}}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => dispatch(addToCart(item))}>+</button>
                    </div>
                    {/* Total Price */}
                    <div className="w-1/5 text-center md:w-1/5">
                      <span className="font-bold text-gray-800">₹{item.quantity*item.sell_price}</span>
                    </div>
                  </div>
                </li>
              </ul>
            )) ): (<p> Empty Cart</p>)}
        
            {/* btn */}
            <div className="flex justify-between mt-4">
              <Link
                to="/"
                className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
              >
                Continue Shopping
              </Link>
              <Link
              to="#!"  onClick={()=>{handleClear()}}
              className="btn inline-flex items-center gap-x-2 bg-red-600 text-white border-red-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
            >
              Clear Cart
            </Link>   
            </div> 
          </div>
        </div> 
      </div>
      
    </>
  );
};
export default ShopCart;
