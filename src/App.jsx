import Search from "./components/Search/Search";
import Card from "./components/Card/Card";
import Pagination from "./components/Pagination/Pagination";
import Modal from "./components/Modal/Modal";
import useItems from "./hooks/useItems";
import useModal from "./hooks/useModal";

const App = () => {
  const { items, searchQuery, totalPages, currentPage, isLoading, isError, onSearchChange, onPageChange } = useItems();
  const { modalRef, selectedItem, isModalOpen, openModal, closeModal } = useModal(items);

  return (
    <>
      <div className="container">
        <div className="grid">
          <Search label="Поиск товара" searchQuery={searchQuery} setSearchQuery={onSearchChange}></Search>

          {isError ? (
            <div className="error-msg">Ошибка при загрузке данных.</div>
          ) : isLoading ? (
            <div className="loading-msg">Загрузка...</div>
          ) : items.length === 0 ? (
            <div className="empty-msg">Ничего не найдено.</div>
          ) : (
            items.map((item) => (
              <Card key={item.id} item={item} onClick={openModal} />
            ))
          )}

          {!isError && totalPages > 1 && (
            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={onPageChange} />
          )}
        </div>
      </div>
      <Modal ref={modalRef} selectedItem={selectedItem} isOpen={isModalOpen} onClose={closeModal} />
    </>
  )
}

export default App;