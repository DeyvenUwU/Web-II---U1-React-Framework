import { useState } from 'react'
import './App.css'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'

function App() {
  const [products, setProducts] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editingProduct, setEditingProduct] = useState(null)

  const handleAddProduct = (product) => {
    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...product, id: editingId } : p))
      setEditingId(null)
      setEditingProduct(null)
    } else {
      const newProduct = {
        ...product,
        id: Date.now()
      }
      setProducts([...products, newProduct])
    }
  }

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setEditingProduct(null)
    }
  }

  const handleEditProduct = (product) => {
    setEditingId(product.id)
    setEditingProduct(product)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditingProduct(null)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Gestión de Productos</h1>
      </header>
      
      <div className="main-content">
        <div className="form-section">
          <ProductForm 
            onAddProduct={handleAddProduct}
            editingProduct={editingProduct}
            onCancelEdit={handleCancelEdit}
          />
        </div>
        
        <div className="list-section">
          <ProductList 
            products={products}
            onDeleteProduct={handleDeleteProduct}
            onEditProduct={handleEditProduct}
            editingId={editingId}
          />
        </div>
      </div>
    </div>
  )
}

export default App
