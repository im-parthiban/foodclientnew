import axios from "axios";

const API_URL = "https://foodrestapi-production-75fe.up.railway.app/api/cart";

export const addToCart = async(foodId, token) => {
    try {
        await axios.post(API_URL, {foodId}, {headers: {"Authorization": `Bearer ${token}`}});
    } catch (error) {
        console.error(error)
    }
}


export const removeQtyFromCart = async(foodId, token) => {
    try {
        axios.post(API_URL+"/remove", {foodId}, {headers: {"Authorization": `Bearer ${token}`}})
    } catch (error) {
        console.error(error)
    }
}

/*export const getCartData = async(token) => {
    try {
        const response = await axios.get(API_URL, {headers: {"Authorization": `Bearer ${token}`}})
        return response.data.items;
    } catch (error) {
        console.error(error)
        return{};//thissssssssssssssssss
    }
}*/

export const getCartData = async (token) => {
    try {
        const response = await axios.get(API_URL, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data.items;
    } catch (error) {
        if (error.response?.status === 403) {
            localStorage.removeItem("token");
            window.location.href = "/login"; // redirect
        }
        console.error(error);
    }
};