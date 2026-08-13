import { getApi } from "./axios";

export const getKisiler = () => {
    return getApi().get("/kisiler");
};

export const searchKisiler = (ad) => {
    return getApi().get("/kisiler/search", {
        params: {
            ad: ad
        }
    });
};

export const updateKisi = (id, data) => {
    return getApi().put(`/kisiler/${id}`, data);
};

export const deleteKisi = (id) => {
    return getApi().delete(`/kisiler/${id}`);
};

export const createKisi = (data) => {
    return getApi().post("/kisiler", data);
};