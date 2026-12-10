import axios from "axios";
import { API_URL } from "../util/apiConfig";

const FOODS_URL = `${API_URL}/foods`;

export const fetchFoodList = async () => {
    try {
        const response = await axios.get(FOODS_URL);
        return response.data;
    } catch (error) {
        console.log("Error fetching the food list: ", error);
        return [];
    }
};

export const fetchFoodDetails = async (id) => {
    try {
        const response = await axios.get(`${FOODS_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.log("Error fetching food details.", error);
        throw error;
    }
};