import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import itemsApi from "../api/itemsApi";

const useItems = () => {
    const [items, setItems] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    const cacheRef = useRef({});

    useEffect(() => {
        itemsApi.getAll().then(setItems);
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (cacheRef.current[searchQuery]) {
                setItems(cacheRef.current[searchQuery]);
                return;
            }

            const request = searchQuery.trim() ? itemsApi.getByTitle(searchQuery) : itemsApi.getAll();

            request.then((data) => {
                if (Object.keys(cacheRef.current).length > 50) {
                    cacheRef.current = {};
                }

                cacheRef.current[searchQuery] = data;
                setItems(data);
            });
        }, 300);

        return () => clearTimeout(timeout);
    }, [searchQuery]);


    return {
        items,
        searchQuery,
        setSearchQuery
    }
}


export default useItems