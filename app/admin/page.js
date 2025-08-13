"use client";
import { useEffect, useState } from "react";
import { 
  FaSearch, 
  FaShoppingCart, 
  FaBell, 
  FaUser, 
  FaFlag, 
  FaMoon, 
  FaThLarge,
  FaArrowLeft,
  FaChartBar,
  FaDollarSign,
  FaUsers,
  FaShoppingBag
} from "react-icons/fa";

const AdminDashboard = () => {
  const [data, setData] = useState({ users: [], products: [] });
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  // Mock data for demonstration
  const mockData = {
    users: [
      { _id: "1", name: "John Doe", email: "john@example.com", createdAt: new Date() },
      { _id: "2", name: "Jane Smith", email: "jane@example.com", createdAt: new Date() },
      { _id: "3", name: "Bob Johnson", email: "bob@example.com", createdAt: new Date() },
      { _id: "4", name: "Alice Brown", email: "alice@example.com", createdAt: new Date() },
      { _id: "5", name: "Charlie Wilson", email: "charlie@example.com", createdAt: new Date() }
    ],
    products: [
      { _id: "1", name: "Classic Denim Jeans", category: "Clothing", material: "Denim", price: 89.99, rating: 4.5, image: "https://images.unsplash.com/photo-1542272604-787ed383bb76?w=400&h=400&fit=crop" },
      { _id: "2", name: "Premium Cotton T-Shirt", category: "Clothing", material: "Cotton", price: 29.99, rating: 4.2, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop" },
      { _id: "3", name: "Leather Sneakers", category: "Footwear", material: "Leather", price: 129.99, rating: 4.7, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop" },
      { _id: "4", name: "Silk Blouse", category: "Clothing", material: "Silk", price: 79.99, rating: 4.4, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop" },
      { _id: "5", name: "Wool Sweater", category: "Clothing", material: "Wool", price: 69.99, rating: 4.3, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop" },
      { _id: "6", name: "Canvas Sneakers", category: "Footwear", material: "Canvas", price: 59.99, rating: 4.1, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop" }
    ]
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminName === "admin" && adminPassword === "admin123") {
      setAuthenticated(true);
      // Use mock data instead of fetching
      setData(mockData);
    } else {
      alert("Invalid credentials");
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin");
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      // Fallback to mock data if API fails
      setData(mockData);
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md space-y-6 border border-gray-100">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Rocker</h1>
            <p className="text-gray-600">Admin Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Admin Name"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const totalOrders = data.products.length * 120;
  const totalRevenue = data.products.reduce((sum, product) => sum + product.price, 0);
  const bounceRate = 34.6;
  const totalCustomers = data.users.length * 100;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800">Rocker</h1>
        </div>
        
        <div className="px-6 mb-6">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <nav className="px-6 space-y-2">
          <div className="space-y-1">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Dashboard</h3>
            <button className="w-full text-left px-3 py-2 rounded-lg bg-blue-100 text-blue-700 transition-colors">
              Default
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
              Alternate
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
              Graphical
            </button>
          </div>

          <div className="space-y-1 pt-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Application</h3>
            <button className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-between">
              <span>Application</span>
              <span className="text-gray-400">›</span>
            </button>
          </div>

          <div className="space-y-1 pt-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">UI Elements</h3>
            {["Widgets", "eCommerce", "Components", "Content", "Icons", "Froala Editor"].map((item) => (
              <button key={item} className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-between">
                <span>{item}</span>
                <span className="text-gray-400">›</span>
              </button>
            ))}
          </div>

          <div className="space-y-1 pt-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Forms & Tables</h3>
            {["Forms", "Tables"].map((item) => (
              <button key={item} className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-between">
                <span>{item}</span>
                <span className="text-gray-400">›</span>
              </button>
            ))}
          </div>

          <div className="space-y-1 pt-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Pages</h3>
            {["Authentication", "User Profile"].map((item) => (
              <button key={item} className="w-full text-left px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-between">
                <span>{item}</span>
                <span className="text-gray-400">›</span>
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <FaArrowLeft className="text-gray-600" />
              </button>
              <h1 className="text-xl font-semibold text-gray-800">Rocker</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              <div className="flex items-center space-x-3">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaFlag className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaMoon className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaThLarge className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                  <FaBell className="text-gray-600" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">7</span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                  <FaShoppingCart className="text-gray-600" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">8</span>
                </button>
                <div className="flex items-center space-x-3 ml-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <FaUser className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">Admin User</p>
                    <p className="text-xs text-gray-500">Administrator</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-blue-600">{totalOrders.toLocaleString()}</p>
                  <p className="text-sm text-green-600 flex items-center">
                    <span>↑</span> +2.5% from last week
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaShoppingCart className="text-blue-600 text-xl" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-red-600">${totalRevenue.toLocaleString()}</p>
                  <p className="text-sm text-green-600 flex items-center">
                    <span>↑</span> +5.4% from last week
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <FaDollarSign className="text-red-600 text-xl" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Bounce Rate</p>
                  <p className="text-2xl font-bold text-green-600">{bounceRate}%</p>
                  <p className="text-sm text-red-600 flex items-center">
                    <span>↓</span> -4.5% from last week
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <FaChartBar className="text-green-600 text-xl" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Customers</p>
                  <p className="text-2xl font-bold text-orange-600">{(totalCustomers/1000).toFixed(1)}K</p>
                  <p className="text-sm text-green-600 flex items-center">
                    <span>↑</span> +8.4% from last week
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <FaUsers className="text-orange-600 text-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sales Overview */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Sales Overview</h3>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Sales</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Visits</span>
                </div>
              </div>
              
              {/* Simple Bar Chart */}
              <div className="h-48 flex items-end justify-between space-x-2">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, index) => (
                  <div key={month} className="flex flex-col items-center space-y-2">
                    <div className="flex flex-col space-y-1">
                      <div 
                        className="w-6 bg-blue-500 rounded-t"
                        style={{ height: `${Math.random() * 60 + 20}px` }}
                      ></div>
                      <div 
                        className="w-6 bg-yellow-500 rounded-t"
                        style={{ height: `${Math.random() * 60 + 20}px` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">{month}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-800">24.15M</p>
                  <p className="text-sm text-gray-600">Overall Visitor</p>
                  <p className="text-sm text-green-600 flex items-center justify-center">
                    <span>↑</span> 2.43%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-800">12:38</p>
                  <p className="text-sm text-gray-600">Visitor Duration</p>
                  <p className="text-sm text-green-600 flex items-center justify-center">
                    <span>↑</span> 12.65%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-800">639.82</p>
                  <p className="text-sm text-gray-600">Pages/Visit</p>
                  <p className="text-sm text-green-600 flex items-center justify-center">
                    <span>↑</span> 5.62%
                  </p>
                </div>
              </div>
            </div>

            {/* Trending Products */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Trending Products</h3>
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeDasharray="25, 100"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                      strokeDasharray="10, 100"
                      strokeDashoffset="25"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeDasharray="65, 100"
                      strokeDashoffset="35"
                    />
                  </svg>
                </div>
              </div>
              
              <div className="space-y-3">
                {[
                  { name: "Jeans", count: 25, color: "bg-green-500" },
                  { name: "T-Shirts", count: 10, color: "bg-red-500" },
                  { name: "Shoes", count: 65, color: "bg-blue-500" },
                  { name: "Lingerie", count: 14, color: "bg-orange-500" }
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{item.name}</span>
                    <span className={`${item.color} text-white text-xs px-2 py-1 rounded-full`}>
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800">Recent Orders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Photo</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shipping</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {data.products.slice(0, 10).map((product, index) => (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <img src={product.image} alt={product.name} className="h-10 w-10 rounded-lg object-cover" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        #{product._id.slice(-6)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          Delivered
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${product.price}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date().toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Express
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 text-center text-sm text-gray-500">
        Copyright © 2024. All rights reserved.
      </div>
    </div>
  );
};

export default AdminDashboard;
