import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi'
import '../styles/pages.css'

function Orders() {
  const orders = [
    { id: 10001, customer: 'John Doe', total: '$234.99', status: 'Delivered', date: '2024-01-15' },
    { id: 10002, customer: 'Jane Smith', total: '$89.50', status: 'Processing', date: '2024-03-20' },
    { id: 10003, customer: 'Bob Wilson', total: '$456.00', status: 'Shipped', date: '2024-03-18' },
    { id: 10004, customer: 'Alice Brown', total: '$123.45', status: 'Pending', date: '2024-03-21' },
    { id: 10005, customer: 'Charlie Davis', total: '$567.89', status: 'Delivered', date: '2024-03-10' },
  ]

  return (
    <div className="page-container">
      <div className="page-header-section">
        <h2>Orders Management</h2>
        <button className="btn btn-primary">
          <FiPlus /> New Order
        </button>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td className="font-medium">#{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.total}</td>
                <td>
                  <span className={`badge badge-${
                    order.status === 'Delivered' ? 'success' :
                    order.status === 'Shipped' ? 'info' :
                    order.status === 'Processing' ? 'warning' :
                    'secondary'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.date}</td>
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

export default Orders
