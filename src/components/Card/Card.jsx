import { memo } from "react";
import "./Card.scss"

const Card = (props) => {
    const { item, onClick } = props;

    return (
        <div className="card" onClick={() => onClick(item.id)}>
            <div className="card__img">
                <img src={item.image} alt="" />
            </div>
            <div className="card__body">
                <h3 className="card__title">{item.title}</h3>
                <p className="card__price">{item.price} ₽</p>
            </div>
        </div>
    );
}

export default memo(Card);