import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import '../styles/pages.css'

const monthlyData = [
  { name: 'Jan', sales: 4000, revenue: 2400, profit: 1600 },
  { name: 'Feb', sales: 3000, revenue: 1398, profit: 1602 },
  { name: 'Mar', sales: 2000, revenue: 9800, profit: -7800 },
  { name: 'Apr', sales: 2780, revenue: 3908, profit: -1128 },
  { name: 'May', sales: 1890, revenue: 4800, profit: -2910 },
  { name: 'Jun', sales: 2390, revenue: 3800, profit: -1410 },
  { name: 'Jul', sales: 3490, revenue: 4300, profit: -810 },
]

const productData = [
  { name: 'Product A', sales: 2400 },
  { name: 'Product B', sales: 1398 },
  { name: 'Product C', sales: 3200 },
  { name: 'Product D', sales: 2780 },
  { name: 'Product E', sales: 1890 },
]

function Analytics() {
  return (
    <div className="page-container">
      <h2 className="page-header">Analytics & Reports</h2>

      <div className="analytics-grid">
        <div className="chart-card">
          <h3 className="chart-title">Sales Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Area type="monotone" dataKey="sales" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Monthly Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="profit" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Top Products</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="name" type="category" stroke="#6b7280" width={80} />
              <Tooltip />
              <Bar dataKey="sales" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="stats-card">
          <h3>Key Metrics</h3>
          <div className="metrics-list">
            <div className="metric">
              <p className="metric-label">Total Orders</p>
              <p className="metric-value">8,234</p>
              <p className="metric-change positive">+12.5% from last month</p>
            </div>
            <div className="metric">
              <p className="metric-label">Conversion Rate</p>
              <p className="metric-value">3.14%</p>
              <p className="metric-change negative">-2.1% from last month</p>
            </div>
            <div className="metric">
              <p className="metric-label">Avg Order Value</p>
              <p className="metric-value">$125.50</p>
              <p className="metric-change positive">+5.3% from last month</p>
            </div>
            <div className="metric">
              <p className="metric-label">Customer Retention</p>
              <p className="metric-value">78.5%</p>
              <p className="metric-change positive">+3.2% from last month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
