import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      name: "Яблоко 1 кг",
      price: 125,
      image: "https://i.pinimg.com/originals/3a/59/c7/3a59c74b00fac40e868b613dd0c38519.jpg"
    },
    {
      id: 2,
      name: "Апельсин 1 кг",
      price: 142,
      image: "https://i.pinimg.com/originals/72/c6/2b/72c62b910926758738626bf19c259583.png"
    },
    {
      id: 3,
      name: "Персик 1 кг",
      price: 169,
      image: "https://i.pinimg.com/736x/6b/af/a9/6bafa9080d67058a55446bb544164a44.jpg"
    }
  ];

  return (
    <div className="app">
      <h1>Бакалея</h1>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;