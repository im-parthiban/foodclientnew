import axios from "axios";
import { API_URL } from "../util/apiConfig";

const CART_URL = `${API_URL}/cart`;

const authHeader = (token) => ({
    headers: { Authorization: `Bearer ${token}` }
});

export const addToCart = async (foodId, token) => {
    await axios.post(CART_URL, { foodId }, authHeader(token));
};

export const removeQtyFromCart = async (foodId, token) => {
    await axios.post(`${CART_URL}/remove`, { foodId }, authHeader(token));
};

// The backend removes one unit per call, so repeat it for the whole quantity.
export const removeItemCompletely = async (foodId, quantity, token) => {
    for (let i = 0; i < quantity; i++) {
        await removeQtyFromCart(foodId, token);
    }
};

export const clearCart = async (token) => {
    await axios.delete(CART_URL, authHeader(token));
};

export const getCartData = async (token) => {
    try {
        const response = await axios.get(CART_URL, authHeader(token));
        return response.data.items || {};
    } catch (error) {
        const status = error.response?.status;
        if (status === 401 || status === 403) {
            // Expired or invalid token: log the user out locally.
            localStorage.removeItem("token");
        }
        throw error;
    }
};