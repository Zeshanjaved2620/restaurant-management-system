import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

export const signupUser = async (userData: {
  name: string;
  email: string;
  password: string;
}) => {
  const response = await API.post("/register", userData);
  return response.data;
};

export const loginUser = async (userData: {
  email: string;
  password: string;
}) => {
  const response = await API.post("/login", userData);
  return response.data;
};