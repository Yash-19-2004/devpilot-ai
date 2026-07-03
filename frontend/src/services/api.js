import axios from "axios";

const api = axios.create({
  baseURL: "https://devpilot-ai-backend.onrender.com",
});

export default api;
