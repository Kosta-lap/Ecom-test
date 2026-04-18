import { useState, useEffect, useRef } from "react";
import itemsApi from "../api/itemsApi";

const useItems = () => {
    const pageSize = 12;

    const [items, setItems] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);

    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const cacheRef = useRef({});

    useEffect(() => {
        const timeout = setTimeout(() => {
            const key = `${searchQuery}|${currentPage}|${pageSize}`;
            const cached = cacheRef.current[key];

            if (cached) {
                setItems(cached.data);
                setTotalPages(cached.pages);

                setIsError(false);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setIsError(false);

            itemsApi.getItems(currentPage, pageSize, searchQuery).then((res) => {
                if (Object.keys(cacheRef.current).length > 50) {
                    cacheRef.current = {};
                }

                cacheRef.current[key] = {
                    pages: res.pages,
                    data: res.data
                };
                setTotalPages(res.pages);
                setItems(res.data);
            }).catch((error) => {
                setIsError(true);
            }).finally(() => {
                setIsLoading(false);
            });;
        }, 300);

        return () => clearTimeout(timeout);
    }, [searchQuery, currentPage]);

    const onPageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    }

    const onSearchChange = (value) => {
        setSearchQuery(value);
        setCurrentPage(1);
    };

    return {
        items,
        searchQuery,
        totalPages,
        currentPage,
        isLoading,
        isError,
        onSearchChange,
        onPageChange
    }
}


export default useItems