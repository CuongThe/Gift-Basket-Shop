import api from "./axios";

export const createOrder = async (orderData) => {
    const response = await api.post("/orders", orderData);
    return response.data;
};

export const getAllOrders = async () => {
    const response = await api.get("/orders");
    return response.data;
};

export const updateOrderStatus = async (id, status) => {
    const response = await api.patch(`/orders/${id}/status`, { status });
    return response.data;
};

export const getOrderById = async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
};

export const trackOrder = async (orderId) => {
    const response = await api.get(`/orders/track/${orderId}`);
    return response.data;
};
