import axios from "axios";

export const AxiosInstance = axios.create({
  baseURL: 'http://localhost:5000',
});

// AxiosInstance.interceptors.request.use((config) => {
//   console.log("➡️ [AXIOS REQUEST]");
//   console.log("URL:", config?.baseURL + config?.url);
//   console.log("Method:", config.method.toUpperCase());
//   console.log("Headers:", config.headers);
//   console.log("Data (body):", config.data);
//   return config;
// });

// AxiosInstance.interceptors.response.use(
//   (res) => res,
//   (err) => {
//     console.error("❌ [AXIOS ERROR RESPONSE]");
//     if (err.response) {
//       console.error("Status:", err.response.status);
//       console.error("Data:", err.response.data);
//     } else {
//       console.error("Error Message:", err.message);
//     }
//     return Promise.reject(err);
//   }
// );

