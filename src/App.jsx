import Search from "./components/Search/Search";
import Card from "./components/Card/Card";
import Pagination from "./components/Pagination/Pagination";
import Modal from "./components/Modal/Modal";
import useItems from "./hooks/useItems";
import useModal from "./hooks/useModal";


const App = () => {
  const { items, searchQuery, setSearchQuery } = useItems();
  const { modalRef, selectedItem, isModalOpen, openModal, closeModal } = useModal(items);

  return (
    <>
      <div className="container">
        <div className="grid">
          <Search label="Поиск товара" searchQuery={searchQuery} setSearchQuery={setSearchQuery}></Search>
          {items.map((item) => {
            return (
              <Card
                key={item.id}
                item={item}
                onClick={openModal}
              />
            );
          })}
          <Pagination />
        </div>
      </div>
      <Modal ref={modalRef} selectedItem={selectedItem} isOpen={isModalOpen} onClose={closeModal} />
    </>
  )
}

export default App;