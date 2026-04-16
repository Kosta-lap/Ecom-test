import { useEffect, useRef } from "react";

import img from "../../assets/placeholder_img.jpg"
import "./Modal.scss"

const Modal = () => {
    const ref = useRef(null);

    const closeModal = () => {
        ref.current?.close()
    }

    useEffect(() => {
        if (ref.current && !ref.current.open) ref.current.showModal();
        return () => ref.current?.close();
    }, []);

    return (
        <dialog ref={ref} className="modal">
            <div className="modal__box">
                <div className="modal__img">
                    <img src={img} alt="" />
                    <button className="modal__close" type="button" onClick={closeModal}></button>
                </div>
                <div className="modal__body">
                    <h3 className="modal__title">Смарт‑часы X100</h3>
                    <p className="modal__desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, pariatur.</p>
                    <div className="modal__pricing">
                        <p className="modal__price">7490 ₽</p>
                        <button className="modal__button" type="button">Купить</button>
                    </div>

                </div>
            </div>
        </dialog>
    )
}

export default Modal;