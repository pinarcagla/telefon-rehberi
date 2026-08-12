export const getKisiler = (api) => {
    return api.get("/kisiler");
};

export const searchKisiler = (api, ad) => {
    return api.get("/kisiler/search", {
        params: {
            ad: ad
        }
    });
};

export const updateKisi = (api, id, data) => {
    return api.put(`/kisiler/${id}`, data);
};

export const deleteKisi = (api, id) => {
    return api.delete(`/kisiler/${id}`);
};

export const createKisi = (api, data) => {
    return api.post("/kisiler", data);
};