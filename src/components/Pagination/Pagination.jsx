import { useState } from "react";
import PaginationItem from "../PagintaionItem/PaginationItem";

import "./Pagination.scss"

const Pagination = (props) => {
    const { totalPages, currentPage, onPageChange } = props;

    const getPaginationItems = () => {
        const items = [];
        const sideItems = 1;

        items.push({ type: "page", value: 1, active: currentPage === 1 });

        let startPage = Math.max(2, currentPage - sideItems);
        let endPage = Math.min(totalPages - 1, currentPage + sideItems);

        if (startPage > 2) {
            items.push({ type: "ellipsis" });
        }

        for (let i = startPage; i <= endPage; i++) {
            items.push({ type: "page", value: i, active: currentPage === i });
        }

        if (endPage < totalPages - 1) {
            items.push({ type: "ellipsis" });
        }

        if (totalPages > 1) {
            items.push({
                type: "page",
                value: totalPages,
                active: currentPage === totalPages
            });
        }

        return items;
    };

    const paginationItems = getPaginationItems();

    return (
        <div className="pagination">
            <PaginationItem type="prev" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)} />
            {paginationItems.map((item, index) => {
                if (item.type === "ellipsis") {
                    return <PaginationItem key={index} type="ellipsis" />;
                }
                return (
                    <PaginationItem
                        key={index}
                        active={item.active}
                        onClick={() => onPageChange(item.value)}
                    >
                        {item.value}
                    </PaginationItem>
                );
            })}
            <PaginationItem type="next" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)} />
        </div>
    )
}

export default Pagination;