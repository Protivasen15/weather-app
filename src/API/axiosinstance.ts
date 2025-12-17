import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_BASE_URL,
  params: {
    appid: import.meta.env.VITE_PUBLIC_API_KEY, 
  },
});

export default axiosInstance;
