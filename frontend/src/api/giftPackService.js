import api from "./axios";

export const getAllGiftPack = async () => {
    const response = await api.get("/gift-packs");
    return response.data;
}

export const createGiftPack = async (giftPackData) => {
    try {
        const response = await api.post("/gift-packs", giftPackData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        return response.data;      
    } catch (error) {
        throw error;
    }
}

export const getGiftPackById = async (id) => {
    try {
        const response = await api.get(`/gift-packs/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getHiddenGiftPack = async () => {
    try {
        const response = await api.get("/gift-packs/hidden");
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const restoreGiftPack = async (id) => {
    try {
        const response = await api.patch(`/gift-packs/${id}/restore`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const updateGiftPack = async (id, giftPackData) => {
    try {
        const response = await api.put(`/gift-packs/${id}`, giftPackData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const softDeleteGiftPack = async (id) => {
    try {
        const response = await api.patch(`/gift-packs/${id}/soft-delete`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const hardDeleteGiftPack = async (id) => {
    try {
        const response = await api.delete(`/gift-packs/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getGiftPackBySku = async (sku) => {
    const response = await api.get(`/gift-packs/sku/${sku}`);
    return response.data;
}
