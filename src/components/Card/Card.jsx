
import img from "../../assets/placeholder_img.jpg"
import "./Card.scss"

const Card = (props) => {
    // const { title, description } = props;

    return (
        <div className="card">
            <div className="card__img">
                <img src={img} alt="" />
            </div>
            <div className="card__body">
                <h3 className="card__title">Смарт‑часы X100</h3>
                <p className="card__desc">7490 ₽</p>
            </div>
        </div>
    );
}

export default Card;