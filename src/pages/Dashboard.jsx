import { FiTrendingUp, FiUsers, FiShoppingCart, FiDollarSign } from 'react-icons/fi'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import '../styles/dashboard.css'

const chartData = [
  { name: 'Jan', revenue: 4000, users: 2400, orders: 2210 },
  { name: 'Feb', revenue: 3000, users: 1398, orders: 2290 },
  { name: 'Mar', revenue: 2000, users: 9800, orders: 2000 },
  { name: 'Apr', revenue: 2780, users: 3908, orders: 2108 },
  { name: 'May', revenue: 1890, users: 4800, orders: 2105 },
  { name: 'Jun', revenue: 2390, users: 3800, orders: 2200 },
  { name: 'Jul', revenue: 3490, users: 4300, orders: 2100 },
]

function Dashboard() {
  const statCards = [
    { label: 'Total Users', value: '12,543', change: '+12.5%', icon: FiUsers, color: '#3b82f6' },
    { label: 'Total Orders', value: '8,234', change: '+8.2%', icon: FiShoppingCart, color: '#10b981' },
    { label: 'Total Revenue', value: '$45,231', change: '+23.1%', icon: FiDollarSign, color: '#f59e0b' },
    { label: 'Conversion', value: '3.14%', change: '+0.8%', icon: FiTrendingUp, color: '#8b5cf6' },
  ]

  return (
    <div className="dashboard">
      <h2 className="page-header">Dashboard Overview</h2>

      <div className="stats-grid">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="stat-card">
              <div className="stat-header">
                <h3>{stat.label}</h3>
                <span className="stat-icon" style={{ backgroundColor: stat.color }}>
                  <Icon size={20} color="white" />
                </span>
              </div>
              <p className="stat-value">{stat.value}</p>
              <span className="stat-change positive">{stat.change}</span>
            </div>
          )
        })}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Orders & Users</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Bar dataKey="orders" fill="#10b981" />
              <Bar dataKey="users" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="activity-item">
              <div className="activity-info">
                <p className="activity-title">Order #{10000 + item} received</p>
                <p className="activity-time">{item} hour ago</p>
              </div>
              <span className="activity-badge">Pending</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
