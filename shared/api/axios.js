import axios from "axios";

let api = null;

export const configureApi = (baseURL, getToken) => {

    api = axios.create({
        baseURL,
        headers: {
            "Content-Type": "application/json",
        },
    });

    api.interceptors.request.use(
        async (config) => {

            if (config.url === "/auth/login") {
                return config;
            }

            const token = await getToken();

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            return config;
        },

        (error) => {
            return Promise.reject(error);
        }
    );

    return api;
};


export const getApi = () => {

    if (!api) {
        throw new Error("API henüz yapılandırılmadı.");
    }

    return api;
};