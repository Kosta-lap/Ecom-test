import { useEffect } from "react";
import "./Modal.scss"

const Modal = (props) => {
    const { ref, selectedItem, isOpen, onClose } = props

    useEffect(() => {
        if (isOpen) {
            ref.current?.showModal();
        } else {
            ref.current?.close();
        }
    }, [isOpen]);

    if (!selectedItem) {
        return null;
    };

    return (
        <dialog
            ref={ref}
            className="modal"
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="modal__box">
                <div className="modal__img">
                    <img src={selectedItem.image} alt="" />
                    <button className="modal__close" type="button" onClick={onClose}></button>
                </div>
                <div className="modal__body">
                    <div className="title__box">
                        <h3 className="modal__title">{selectedItem.title}</h3>
                        <small className="modal_category">{selectedItem.category}</small>
                    </div>
                    <p className="modal__desc">{selectedItem.description}</p>
                    <div className="modal__pricing">
                        <p className="modal__price">{selectedItem.price} ₽</p>
                        <button className="modal__button" type="button">Купить</button>
                    </div>

                </div>
            </div>
        </dialog>
    )
}

export default Modal;