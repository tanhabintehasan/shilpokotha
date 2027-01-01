import axios from "axios";
// Live services are intentionally disabled in the storefront preview.
// The secured backend can be enabled separately using VITE_BACKEND_URL.
const axiosInstance = axios.create({baseURL: import.meta.env.VITE_BACKEND_URL || "",timeout: 8000, withCredentials: false});
export default axiosInstance;
