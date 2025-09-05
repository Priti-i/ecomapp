import React from "react";
import { useState, useEffect, useRef, Link } from "react";
import axios from "axios";
import CategorySlider from "./CategorySlider";
import TopSelling from "./TopSelling";
import { useDispatch } from "react-redux";
//import {apikey } from "../config/ConstData";
import { useNavigate } from "react-router-dom";
import ProductView from "./ProductView";

const Home = () => {
  const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [isPop, setIspop] = useState(false);
  const [categories, setCategories] = useState([]);
  const [slides, setSlides] = useState([]);
  const [popularProduct, setPopularProduct] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post(
        "/api/Product/main_category_list",
        {},
        {
          headers: {
            "x-api-key": apikey,
          },
        }
      )
      .then((response) => {
        if (response.data.message === "success") {
          setCategories(response.data.result);
          // console.log(response.data.result);
        } else {
          console.error(response.data.error_msg);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    axios
      .post(
        "/api/Product/banner_list",
        {},
        {
          headers: { "x-api-key": apikey },
        }
      )
      .then((response) => {
        console.log("Slides Data:", response.data.result);
        setSlides(response.data.result);
      })
      .catch((error) => {
        if (error.response) {
          console.error(
            "API Error:",
            error.response.status,
            error.response.data
          );
        } else {
          console.error("Network Error:", error.message);
        }
      });

    axios
      .post(
        "/api/Product/popular_product_list",
        {},
        {
          headers: {
            "x-api-key": apikey,
          },
        }
      )
      .then((response) => {
        if (response.data.message === "success") {
          setPopularProduct(response.data.result);
          console.log(response.data.result);
        } else {
          console.error(response.data.error);
        }
      })
      .catch((error) => {
        if (error.response) {
          console.error(
            "API Error:",
            error.response.status,
            error.response.data
          );
        } else {
          console.error("Network Error:", error.message);
        }
      });
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    // Auto-slide logic
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer); // Cleanup
  }, [slides]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const show = () => {
    setIspop(false);
    setSelectedProductId(null); // Reset product ID on close
  };

  const handlePop = (slug) => {
    setIspop(true);
    setSelectedProductId(slug);
  };

  return (
    <>
      <main>
        <section className="mt-8">
          <div className="container relative overflow-hidden rounded-lg">
            {slides.length > 0 ? (
              <div
              className="relative  h-[300px]  md:w-full transition-transform duration-500 ease-in-out md:h-[500px]"
                style={{
                  height: "500px",
                  backgroundImage: `url(${slides[currentSlide]?.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="lg:py-32 p-12 lg:pl-12 xl:w-2/5 md:w-3/5">
                  <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold">
                    {slides[currentSlide]?.badge}
                  </span>
                  <div className="my-7 flex flex-col gap-2">
                    <p className="text-md font-light">
                      {slides[currentSlide]?.description}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p>Loading slides...</p>
            )}

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {slides?.length > 0 ? (
                slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      currentSlide === index
                        ? "bg-white scale-110"
                        : "bg-white/50"
                    }`}
                  />
                ))
              ) : (
                <p>Loading...</p> // Optional: Show a loading state while slides are being fetched
              )}
            </div>
          </div>
        </section>

        <CategorySlider categories={categories} />

        <section>
          <div className="container">
            <div className="flex md:space-x-2 lg:space-x-6 flex-wrap md:flex-nowrap">
              <div className="w-full md:w-1/2 mb-3 h-72">
                <div
                  className="h-full py-10 px-8 rounded-lg"
                  style={{
                    background:
                      "url(assets/images/banner/hair_banner.png) no-repeat center center",
                    backgroundSize: "cover",
                  }}
                >
                  <div className="flex flex-col gap-5 text-white">
                    <div className="flex flex-col gap-1">
                      <h2 className="font-bold text-xl"></h2>
                      <p>
                        <span className="font-bold text-gray-100"> </span>
                      </p>
                    </div>
                    <div className="flex flex-wrap">
                      <a
                        href="#!"
                        className="btn inline-flex items-center gap-x-2 bg-white text-black border-white hover:bg-gray-100"
                      ></a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 h-72">
                <div
                  className="h-full py-10 px-8 rounded-lg"
                  style={{
                    background:
                      "url(assets/images/banner/nail.png) no-repeat center center",
                    backgroundSize: "cover",
                  }}
                >
                  <div className="flex flex-col gap-5 text-white">
                    <div className="flex flex-col gap-1">
                      <h2 className="font-bold text-xl"></h2>
                      <p>
                        <span className="font-bold text-gray-100"> </span>
                      </p>
                    </div>
                    <div className="flex flex-wrap">
                      <a
                        href="#!"
                        className="btn inline-flex items-center gap-x-2 bg-white text-black border-white hover:bg-gray-100"
                      >
                        Shop Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Products Start*/}
        <section className="lg:my-14 my-8">
          <div className="container">
            <div className="flex flex-wrap">
              <div className="w-full mb-6">
                <h2 className="text-lg">Popular Products</h2>
              </div>
            </div>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-4 lg:gap-4 xl:grid-cols-5 ">
              {popularProduct?.length > 0 ? (
                popularProduct.map((popularProduct) => (
                  <div className="relative rounded-lg break-words border bg-white border-gray-300 card-product">
                    <div
                      key={popularProduct.product_id}
                      className="flex-auto p-4"
                    >
                      <div className="text-center relative flex justify-center">
                        <a href="#!">
                          <img
                            src={popularProduct.image}
                            alt={popularProduct.title}
                            className="w-full h-auto"
                          />
                        </a>
                        <div className="absolute w-full bottom-[15%] opacity-0 invisible card-product-action">
                          <a
                            href="#!"
                            className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                            data-bs-toggle="tooltip"
                            data-bs-html="true"
                            title="Quick View"
                          >
                            <span
                              onClick={() => handlePop(popularProduct.slug)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-eye"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                                <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
                              </svg>
                            </span>
                          </a>
                          <a
                            href="#!"
                            className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                            data-bs-toggle="tooltip"
                            data-bs-html="true"
                            title="Wishlist"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="icon icon-tabler icon-tabler-heart"
                              width={16}
                              height={16}
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path
                                stroke="none"
                                d="M0 0h24v24H0z"
                                fill="none"
                              />
                              <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
                            </svg>
                          </a>
                          <a
                            href="#!"
                            className="h-[34px] w-[34px] leading-[34px] bg-white shadow inline-flex items-center justify-center rounded-lg hover:bg-green-600 hover:text-white"
                            data-bs-toggle="tooltip"
                            data-bs-html="true"
                            title="Compare"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="icon icon-tabler icon-tabler-arrows-exchange"
                              width={16}
                              height={16}
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                              fill="none"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path
                                stroke="none"
                                d="M0 0h24v24H0z"
                                fill="none"
                              />
                              <path d="M7 10h14l-4 -4" />
                              <path d="M17 14h-14l4 4" />
                            </svg>
                          </a>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-2">
                          <h3 className="text-base truncate">
                            <a href="shop-single.html">
                              {popularProduct.title}
                            </a>
                          </h3>
                        </div>
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-gray-900 font-semibold">
                              ₹{popularProduct.variations[0].sell_price}{" "}
                            </span>
                            <span className="line-through text-gray-500 ml-2">
                              ₹{popularProduct.variations[0].mrp_price}
                            </span>
                          </div>
                          <div>
                            <button
                              type="button"
                              className="btn inline-flex items-center gap-x-1 bg-green-600 text-white border-green-600 disabled:opacity-50 disabled:pointer-events-none hover:text-white hover:bg-green-700 hover:border-green-700 active:bg-green-700 active:border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 btn-sm"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="icon icon-tabler icon-tabler-plus"
                                width={14}
                                height={14}
                                viewBox="0 0 24 24"
                                strokeWidth={3}
                                stroke="currentColor"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path
                                  stroke="none"
                                  d="M0 0h24v24H0z"
                                  fill="none"
                                />
                                <path d="M12 5l0 14" />
                                <path d="M5 12l14 0" />
                              </svg>
                              {/*<span>Add</span>*/}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>Loading....</p>
              )}
            </div>
          </div>
          {isPop && <ProductView show={show} slug={selectedProductId} />}
        </section>
        {/* Popular Products End*/}

        <TopSelling />

        <section className="lg:my-14 my-8">
          <div className="container">
            <div className="flex flex-wrap gap-y-6">
              <div className="md:w-1/2 lg:w-1/4 px-3">
                <div className="flex flex-col gap-4">
                  <div className="inline-block">
                    <img src="assets/images/icons/clock.svg" alt="" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-md">Refund</h3>
                    <p>
                      Get your order delivered to your doorstep at the earliest
                      from FreshCart pickup stores near you.
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 lg:w-1/4 px-3">
                <div className="flex flex-col gap-4">
                  <div className="inline-block">
                    <img src="assets/images/icons/gift.svg" alt="" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-md">Best Prices &amp; Offers</h3>
                    <p>
                      Cheaper prices than your local supermarket, great cashback
                      offers to top it off. Get best pricess &amp; offers.
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 lg:w-1/4 px-3">
                <div className="flex flex-col gap-4">
                  <div className="inline-block">
                    <img src="assets/images/icons/package.svg" alt="" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-md">Wide Assortment</h3>
                    <p>
                      Choose from 5000+ products across food, personal care,
                      household, bakery, veg and non-veg &amp; other categories.
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 lg:w-1/4 px-3">
                <div className="flex flex-col gap-4">
                  <div className="inline-block">
                    <img src="assets/images/icons/refresh-cw.svg" alt="" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-md">Easy Returns</h3>
                    <p>
                      Not satisfied with a product? Return it at the doorstep
                      &amp; get a refund within hours. No questions asked
                      <a href="#!" className="text-green-600">
                        policy
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Home;
