import { useState, useEffect } from 'react'
import './ProductForm.css'

function ProductForm({ onAddProduct, editingProduct, onCancelEdit }) {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    imagen: '',
    precio: '',
    stock: '',
    categoria: ''
  })

  useEffect(() => {
    if (editingProduct) {
      setFormData(editingProduct)
    }
  }, [editingProduct])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData({
          ...formData,
          imagen: event.target.result
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleClearImage = () => {
    setFormData({
      ...formData,
      imagen: ''
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.nombre.trim() || !formData.precio.trim()) {
      alert('Por favor completa los campos requeridos')
      return
    }

    onAddProduct({
      ...formData,
      precio: parseFloat(formData.precio),
      stock: parseInt(formData.stock) || 0
    })

    setFormData({
      nombre: '',
      descripcion: '',
      imagen: '',
      precio: '',
      stock: '',
      categoria: ''
    })
  }

  const handleCancel = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      imagen: '',
      precio: '',
      stock: '',
      categoria: ''
    })
    onCancelEdit()
  }

  return (
    <div className="form-container">
      <h2>{editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h2>
      
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="nombre">Nombre *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Nombre del producto"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Descripción del producto"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label>Imagen del Producto</label>
          <div className="image-upload-section">
            <input
              type="file"
              id="imagen-file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file-input"
            />
            <label htmlFor="imagen-file" className="file-label">
              📁 Seleccionar imagen
            </label>
          </div>
          {formData.imagen && (
            <div className="image-preview">
              <img src={formData.imagen} alt="Preview" />
              <button 
                type="button"
                className="btn-clear-image"
                onClick={handleClearImage}
              >
                ✕ Limpiar
              </button>
            </div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="precio">Precio *</label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
          >
            <option value="">Selecciona una categoría</option>
            <option value="Electrónica">Electrónica</option>
            <option value="Ropa">Ropa</option>
            <option value="Alimentos">Alimentos</option>
            <option value="Libros">Libros</option>
            <option value="Hogar">Hogar</option>
            <option value="Deportes">Deportes</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-submit">
            {editingProduct ? 'Actualizar' : 'Agregar'}
          </button>
          {editingProduct && (
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default ProductForm
