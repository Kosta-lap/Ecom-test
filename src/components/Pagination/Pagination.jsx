import PaginationItem from "../PagintaionItem/PaginationItem";

import "./Pagination.scss"

const Pagination = () => {
    return (
        <div className="pagination">
            <PaginationItem type="prev" />
            <PaginationItem active>1</PaginationItem>
            <PaginationItem >2</PaginationItem>
            <PaginationItem type="ellipsis" />
            <PaginationItem >56</PaginationItem>
            <PaginationItem >57</PaginationItem>
            <PaginationItem type="next" />
        </div>
    )
}

export default Pagination;