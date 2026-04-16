import "./PaginationItem.scss"

const PaginationItem = (props) => {
    const { type, children, active } = props;

    if (type === "ellipsis") {
        return (<span className="pagination__ellipsis">...</span>)
    }

    return (
        <button className={`pagination__item ${active ? "active" : ""}`} type="button" data-type={type}>{children}</button>
    )
}

export default PaginationItem;