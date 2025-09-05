const fetchOrder = async () => {
    const formData = new FormData();
    formData.append("user_id",1);
    const response = await axios.post( "/api/Product/user_wise_orders", formData,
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
  useEffect(() => { 
    handleStorageChange();
    fetchOrder();
  },[]);