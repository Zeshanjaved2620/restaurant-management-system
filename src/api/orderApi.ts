import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/orders",
});

// Save Order
export const saveOrder = async (orderData: {
  name: string;
  price: string;
  category: string;
}) => {
  const response = await API.post("/", orderData);
  return response.data;
};

// Get Orders
export const getOrders = async () => {
  const response = await API.get("/");
  return response.data;
};