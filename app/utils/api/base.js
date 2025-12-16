import axios from "axios";

const BASE_URL = "https://eb1866b9dd53.ngrok-free.app/api/";

const API = axios.create({ baseURL: BASE_URL });

export default API;
