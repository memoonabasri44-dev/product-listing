import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import products from './products.js'

function App() {
  return (
    <div className="app">
      <Header count={products.length} />
      <div className="product-grid">
        {products.map((product) => (
          // key must be unique & stable so React can track which item
          // changed, was added, or was removed between re-renders
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default App
