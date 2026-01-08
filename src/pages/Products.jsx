import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi'
import '../styles/pages.css'

function Products() {
  const products = [
    { id: 1, name: 'Product A', category: 'Electronics', price: '$99.99', stock: 45, status: 'Active' },
    { id: 2, name: 'Product B', category: 'Clothing', price: '$29.99', stock: 120, status: 'Active' },
    { id: 3, name: 'Product C', category: 'Electronics', price: '$149.99', stock: 8, status: 'Low Stock' },
    { id: 4, name: 'Product D', category: 'Home', price: '$49.99', stock: 0, status: 'Out of Stock' },
    { id: 5, name: 'Product E', category: 'Sports', price: '$79.99', stock: 34, status: 'Active' },
  ]

  return (
    <div className="page-container">
      <div className="page-header-section">
        <h2>Products Management</h2>
        <button className="btn btn-primary">
          <FiPlus /> Add Product
        </button>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td className="font-medium">{product.name}</td>
                <td>{product.category}</td>
                <td>{product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <span className={`badge badge-${
                    product.status === 'Active' ? 'success' :
                    product.status === 'Low Stock' ? 'warning' :
                    'danger'
                  }`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon" title="Edit">
                      <FiEdit2 size={18} />
                    </button>
                    <button className="btn-icon btn-danger" title="Delete">
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Products
