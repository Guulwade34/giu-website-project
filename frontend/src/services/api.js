import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/giu-api",
  withCredentials: true,
});

export default api;