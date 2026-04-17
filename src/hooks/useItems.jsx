import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import itemsApi from "../api/itemsApi";

const useItems = () => {
    const [items, setItems] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        itemsApi.getAll().then(setItems);
    }, []);


    return {
        items,
        searchQuery,
        setSearchQuery
    }
}


export default useItems