import axios from "axios";
import { getCookies } from "@/server/getToken";
// import dayjs from "dayjs";

export const api = axios.create({
  baseURL: process.env.baseUrl, // Replace with actual fallback or use env
})

api.interceptors.request.use(async (config) => {
    const token = await getCookies('token');
    // const createdAt = dayjs().startOf("day").format("YYYY-MM-DD HH:mm:ss");
    
    config.headers.Authorization = `Bearer ${token?.value}`
    // config.headers['API-KEY'] = process.env.apiKey
    // config.headers['CREATED-AT'] = createdAt

    return config
})

// api.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const status = error.response?.status;

//     switch (status) {
//       case 401:
       
//         console.warn("Unauthorized, redirecting to login...");
        
//         break;

//       case 403:
//         console.error("Forbidden: You don’t have access.");
//         break;

//       case 404:
//         console.warn("Not found: The requested resource was not found.");
//         break;

//       case 500:
//         console.error("Server error: Something went wrong on the server.");
//         break;

//       default:
//         if (!error.response) {
//           console.error("⚠️ Network Error - Server is unreachable.");
//         } else {
//           console.warn("Unhandled error:", error.message);
//         }
//         break;
//     }

//     return Promise.reject(error);
//   }
// );