import './ProductList.css'

function ProductList({ products, onDeleteProduct, onEditProduct, editingId }) {
  return (
    <div className="list-container">
      <h2>Productos ({products.length})</h2>
      
      {products.length === 0 ? (
        <div className="empty-state">
          <p>No hay productos agregados aún</p>
          <p>Completa el formulario a la izquierda para crear tu primer producto</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div 
              key={product.id} 
              className={`product-card ${editingId === product.id ? 'editing' : ''}`}
            >
              {product.imagen && (
                <div className="product-image">
                  <img src={product.imagen} alt={product.nombre} onError={(e) => e.target.style.display = 'none'} />
                </div>
              )}
              
              <div className="product-info">
                <h3>{product.nombre}</h3>
                
                {product.categoria && (
                  <p className="category-badge">{product.categoria}</p>
                )}
                
                {product.descripcion && (
                  <p className="description">{product.descripcion}</p>
                )}
                
                <div className="product-details">
                  <div className="detail">
                    <span className="label">Precio:</span>
                    <span className="price">${product.precio.toFixed(2)}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Stock:</span>
                    <span className={`stock ${product.stock < 1 ? 'low' : ''}`}>
                      {product.stock}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="product-actions">
                <button 
                  className="btn-edit"
                  onClick={() => onEditProduct(product)}
                  title="Editar"
                >
                  ✏️
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => onDeleteProduct(product.id)}
                  title="Eliminar"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList
