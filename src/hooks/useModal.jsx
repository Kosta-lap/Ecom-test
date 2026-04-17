import { useMemo, useRef, useState, useCallback } from "react";

const useModal = (items) => {
    const [selectedItemId, setSelectedItemId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const modalRef = useRef(null);

    const selectedItem = useMemo(() => {
        return items.find(({ id }) => id === selectedItemId) || null;
    }, [items, selectedItemId])

    const openModal = useCallback((id) => {
        setSelectedItemId(id);
        setIsModalOpen(true);
    }, [])

    const closeModal = useCallback(() => {
        setIsModalOpen(false)
    }, [])

    return {
        modalRef,
        selectedItem,
        isModalOpen,
        openModal,
        closeModal
    }
}

export default useModal;