function Header({ count }) {
  return (
    <header className="header">
      <h1>🛍️ Product Listing</h1>
      <p>{count} products available</p>
    </header>
  )
}

export default Header
