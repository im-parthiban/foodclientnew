import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchFoodList } from "../service/foodService";
import {
    addToCart,
    getCartData,
    removeQtyFromCart,
    removeItemCompletely
} from "../service/cartService";

export const StoreContext = createContext(null);

export const StoreContextProvider = (props) => {

    const navigate = useNavigate();

    const [foodList, setFoodList] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [token, setToken] = useState("");

    // Cart actions need a logged-in user
    const requireLogin = () => {
        if (!token) {
            toast.info("Please login to use the cart.");
            navigate("/login");
            return false;
        }
        return true;
    };

    const loadCartData = async (authToken) => {
        try {
            const items = await getCartData(authToken);
            setQuantities(items || {});
        } catch (error) {
            const status = error.response?.status;
            if (status === 401 || status === 403) {
                // Expired or invalid token: log out locally
                localStorage.removeItem("token");
                setToken("");
                setQuantities({});
            } else {
                console.error("Unable to load the cart", error);
            }
        }
    };

    const increaseQty = async (foodId) => {
        if (!requireLogin()) return;
        setQuantities((prev) => ({ ...prev, [foodId]: (prev[foodId] || 0) + 1 }));
        try {
            await addToCart(foodId, token);
        } catch (error) {
            toast.error("Could not update the cart. Please try again.");
            await loadCartData(token); // re-sync with the server
        }
    };

    const decreaseQty = async (foodId) => {
        if (!requireLogin()) return;
        setQuantities((prev) => {
            const current = prev[foodId] || 0;
            const updated = { ...prev };
            if (current > 1) {
                updated[foodId] = current - 1;
            } else {
                delete updated[foodId];
            }
            return updated;
        });
        try {
            await removeQtyFromCart(foodId, token);
        } catch (error) {
            toast.error("Could not update the cart. Please try again.");
            await loadCartData(token);
        }
    };

    const removeFromCart = async (foodId) => {
        if (!requireLogin()) return;
        const qty = quantities[foodId] || 0;
        setQuantities((prev) => {
            const updated = { ...prev };
            delete updated[foodId];
            return updated;
        });
        try {
            await removeItemCompletely(foodId, qty, token);
        } catch (error) {
            toast.error("Could not remove the item. Please try again.");
            await loadCartData(token);
        }
    };

    const contextValue = {
        foodList,
        increaseQty,
        decreaseQty,
        quantities,
        removeFromCart,
        token,
        setToken,
        setQuantities,
        loadCartData
    };

    useEffect(() => {
        async function loadData() {
            const data = await fetchFoodList();
            setFoodList(data);

            const storedToken = localStorage.getItem("token");
            if (storedToken) {
                setToken(storedToken);
                await loadCartData(storedToken);
            }
        }
        loadData();
    }, []);

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};