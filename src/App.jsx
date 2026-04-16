import Search from "./components/Search/Search";
import Card from "./components/Card/Card";
import Pagination from "./components/Pagination/Pagination";

const App = () => {
  return (
    <div className="container">
      <div className="grid">
        <Search label="Поиск товара"></Search>
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Pagination />
      </div>
    </div>
  )
}

export default App;