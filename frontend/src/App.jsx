
import { useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')

  const addProduct = (e) => {
    e.preventDefault()

    const newProduct = {
      name,
      price,
      category
    }

    setProducts([...products, newProduct])

    setName('')
    setPrice('')
    setCategory('')
  }

  return (
    <div className="container">
      <h1>Product Management System</h1>
      <p>Manage your products easily</p>

      <div className="form-box">
        <h2>Add New Product</h2>

        <form onSubmit={addProduct}>
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Product Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Product Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />

          <button type="submit">Add Product</button>
        </form>
      </div>

      <div className="products">
        <h2>Product List</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr key={index}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>{product.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
