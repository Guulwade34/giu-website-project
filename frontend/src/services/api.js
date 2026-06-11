import axios from "axios";

const api = axios.create({
  baseURL: "https://giuwebsite.infinityfreeapp.com/giu-api",
  withCredentials: true,
});

export default api;