import axios from "axios";

const api = axios.create({
    baseURL: "https://deep-translate1.p.rapidapi.com/language/translate/v2",
    headers:{
        "x-rapidapi-key": import.meta.env.VITE_API_KEY,
        "-rapidapi-host": "deep-translate1.p.rapidapi.com",
        "Content-Type": "aplication/json"
    }
})

export default api