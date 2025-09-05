import { Link, useNavigate, Outlet } from "react-router-dom";
import React, { useState, useEffect } from "react";
const Profile = () => {
  //const storedData=sessionStorage.getItem("user");
  const navigate = useNavigate();
  const [userData, setUserData] = useState(() => {
    const storedUserData = sessionStorage.getItem("user");
    return storedUserData ? JSON.parse(storedUserData) : {};
  });
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/");
  };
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
  return (
    <>
      <div className="container flex flex-row">
        <div className="lg:col-span-2 md:col-span-4 col-span-12 border-r hidden md:block">
          <div className="pt-10 md:pr-10">
            {/* nav */}
            <ul className="nav flex-col nav-pills nav-pills-dark">
              {/* nav item */}
              <li className="nav-item">
                <Link className="nav-link gap-2" to="/profile">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-shopping-bag"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z" />
                    <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
                  </svg>
                Account
                </Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link gap-2" to="order" >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-map-pin"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                  </svg>
                  My Order
                </Link>
              </li> 
              <li className="nav-item">
              <Link className="nav-link gap-2" >
               
              </Link>
            </li>
              {/* nav item */}
              <li className="nav-item">
                <hr className="pt-3 mt-5" />
              </li>
              {/* nav item */}
              <li className="nav-item">
                <button
                  onClick={handleLogout}
                  className="nav-link gap-2"
                  to="https://freshcart.codescandy.com/index.html"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-logout"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
                    <path d="M9 12h12l-3 -3" />
                    <path d="M18 15l3 -3" />
                  </svg>
                  Log out
                </button>
              </li>
            </ul>
           
          </div>
        </div>

        <div className="account">
        <Outlet/>

        </div> 
      </div>
    </>
  );
};
export default Profile;
