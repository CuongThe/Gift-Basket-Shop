
import api from "./axios";

export const getAllGift = async () => {
    const response = await api.get("/gifts")
    return response.data
}

export const createGift = async (giftData) => {
    try {
        const response = await api.post("/gifts", giftData, {
            headers: {
                "Content-Type": "multipart/form-data",
            }
        })
        return response.data      
    } catch (error) {
        console.error("Lỗi khi thêm quà:", error.response?.data || error.message);
        throw error;
    }
}

export const getGiftById = async (id) => {
    try {
        const response = await api.get(`/gifts/${id}`);
        return response.data;
    } catch (error) {
        console.error("Lỗi khi lấy chi tiết quà:", error);
        throw error;
    }
}

export const getHiddenGift = async () => {
    try {
        const response = await api.get("/gifts/hidden");
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const restoreGift = async (id) => {
    try {
        const response = await api.patch(`/gifts/${id}/restore`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const updateGift = async (id, giftData) => {
    try {
        const response = await api.put(`/gifts/${id}`, giftData, {
            headers: {
                "Content-Type": "multipart/form-data",
            }
        });
        return response.data;
    } catch (error) {
        console.error("Lỗi khi cập nhật quà:", error);
        throw error;
    }
}

export const softDeleteGift = async (id) => {
    try {
        const response = await api.patch(`/gifts/${id}/soft-delete`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const hardDeleteGift = async (id) => {
    try {
        const response = await api.delete(`/gifts/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getGiftBySku = async (sku) => {
    const response = await api.get(`/gifts/sku/${sku}`);
    return response.data;
}
