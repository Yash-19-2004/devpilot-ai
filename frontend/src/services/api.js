import axios from "axios";

const api = axios.create({
  baseURL: "https://devpilot-ai-backend.onrender.com/api",
});

export default api;
