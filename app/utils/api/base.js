import axios from "axios";

const BASE_URL = "https://78441751cd97.ngrok-free.app/api/";

const API = axios.create({ baseURL: BASE_URL });

export default API;
