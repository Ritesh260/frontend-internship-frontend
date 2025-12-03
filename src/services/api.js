import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // tumhara backend port
});

// Add token automatically if logged in
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) {
    req.headers.Authorization = user.token;
  }
  return req;
});

export default API;
