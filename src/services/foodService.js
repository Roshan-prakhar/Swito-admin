import axios from "axios";
import { FOOD_API_URL } from "../config/api.js";

export const addFood = async (foodData, image) => {
    console.log("Admin Panel - Adding food:", foodData);
    console.log("Admin Panel - API URL:", FOOD_API_URL);
    
    const formData = new FormData();
    formData.append('food', JSON.stringify(foodData));
    formData.append('file', image); 

    try {
        const response = await axios.post(FOOD_API_URL, formData, {headers: { "Content-Type": "multipart/form-data"}});
        console.log("Admin Panel - Food added successfully:", response.status);
    } catch (error) {
        console.error('Admin Panel - Error adding food:', error);
        if (error.response) {
            console.error('Admin Panel - Error status:', error.response.status);
            console.error('Admin Panel - Error data:', error.response.data);
        }
        throw error;
    }
}

export const getFoodList = async () => {
    console.log("Admin Panel - Getting food list");
    console.log("Admin Panel - API URL:", FOOD_API_URL);
    
    try {
        const response = await axios.get(FOOD_API_URL);
        console.log("Admin Panel - Food list retrieved successfully:", response.data.length, "items");
        return response.data;
    } catch (error) {
        console.error('Admin Panel - Error fetching food list:', error);
        if (error.response) {
            console.error('Admin Panel - Error status:', error.response.status);
            console.error('Admin Panel - Error data:', error.response.data);
        }
        throw error;
    }
}

export const deleteFood = async (foodId) => {
    try {
        const response = await axios.delete(FOOD_API_URL+"/"+foodId);
        return response.status === 204;
    } catch (error) {
        console.log('Error while deleting the food.', error);
        throw error;
    }
}