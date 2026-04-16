import Search from "./components/Search/Search";
import Card from "./components/Card/Card";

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
      </div>
    </div>
  )
}

export default App;