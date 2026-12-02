import axios from "axios";

const api = axios.create({
    baseURL: "http://https://roseline-finale-4.onrender.com//api",
    headers: {
        "Content-Type": "application/json"
    }
});

export default api;