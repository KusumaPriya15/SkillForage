import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import adminService from '../../services/adminService';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalQuizzes: 0,
    totalQuizAttempts: 0,
  });
  const [userDistribution, setUserDistribution] = useState([]);
  const [activityTrend, setActivityTrend] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        // Fetch platform statistics
        const statsResponse = await adminService.getPlatformStats();
        setStats(statsResponse.data);
        
        // Fetch user role distribution
        const userDistResponse = await adminService.getUserDistribution();
        setUserDistribution(userDistResponse.data);
        
        // Fetch activity trend
        const activityResponse = await adminService.getActivityTrend();
        setActivityTrend(activityResponse.data);
        
        // Fetch recent users
        const usersResponse = await adminService.getRecentUsers();
        setRecentUsers(usersResponse.data);
      } catch (error) {
        console.error('Error fetching admin dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-700"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex space-x-2">
          <Link to="/courses/create" className="btn-primary">
            Create Course
          </Link>
          <Link to="/quizzes/create" className="btn-secondary">
            Create Quiz
          </Link>
        </div>
      </div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-primary-50 border border-primary-100">
          <h3 className="text-lg font-medium text-primary-700 mb-2">Total Users</h3>
          <p className="text-3xl font-bold">{stats.totalUsers}</p>
        </div>
        
        <div className="card bg-secondary-50 border border-secondary-100">
          <h3 className="text-lg font-medium text-secondary-700 mb-2">Total Courses</h3>
          <p className="text-3xl font-bold">{stats.totalCourses}</p>
        </div>
        
        <div className="card bg-green-50 border border-green-100">
          <h3 className="text-lg font-medium text-green-700 mb-2">Total Quizzes</h3>
          <p className="text-3xl font-bold">{stats.totalQuizzes}</p>
        </div>
        
        <div className="card bg-yellow-50 border border-yellow-100">
          <h3 className="text-lg font-medium text-yellow-700 mb-2">Quiz Attempts</h3>
          <p className="text-3xl font-bold">{stats.totalQuizAttempts}</p>
        </div>
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Distribution */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">User Role Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {userDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Activity Trend */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Platform Activity (Last 30 Days)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={activityTrend}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="registrations" stroke="#8884d8" name="New Users" />
                <Line type="monotone" dataKey="quizAttempts" stroke="#82ca9d" name="Quiz Attempts" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Recent Users */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Users</h2>
          <Link to="/admin/users" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
            View All Users
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Joined
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentUsers.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.role === 'STUDENT' ? 'bg-green-100 text-green-800' :
                      user.role === 'INSTRUCTOR' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Link to={`/admin/users/${user.id}`} className="text-primary-600 hover:text-primary-900">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Platform Performance */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Platform Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium mb-2">Most Active Course</h3>
            <p className="text-xl font-bold text-primary-700">{stats.mostActiveCourse?.title || 'N/A'}</p>
            <p className="text-sm text-gray-500">{stats.mostActiveCourse?.student_count || 0} students enrolled</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium mb-2">Most Difficult Quiz</h3>
            <p className="text-xl font-bold text-primary-700">{stats.mostDifficultQuiz?.title || 'N/A'}</p>
            <p className="text-sm text-gray-500">Avg. score: {stats.mostDifficultQuiz?.average_score || 0}%</p>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium mb-2">Top Instructor</h3>
            <p className="text-xl font-bold text-primary-700">{stats.topInstructor?.name || 'N/A'}</p>
            <p className="text-sm text-gray-500">{stats.topInstructor?.course_count || 0} courses created</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;