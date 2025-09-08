import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import courseService from '../../services/courseService';
import quizService from '../../services/quizService';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const InstructorDashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [studentStats, setStudentStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    completionRate: 0,
    averageScore: 0,
  });
  const [difficultyDistribution, setDifficultyDistribution] = useState([]);
  const [coursePerformance, setCoursePerformance] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        // Fetch instructor's courses
        const coursesResponse = await courseService.getInstructorCourses();
        setCourses(coursesResponse.data);
        
        // Fetch instructor's quizzes
        const quizzesResponse = await quizService.getInstructorQuizzes();
        setQuizzes(quizzesResponse.data);
        
        // Fetch student statistics
        const statsResponse = await courseService.getStudentStatistics();
        setStudentStats(statsResponse.data);
        
        // Fetch difficulty distribution
        const difficultyResponse = await courseService.getDifficultyDistribution();
        setDifficultyDistribution(difficultyResponse.data);
        
        // Fetch course performance
        const performanceResponse = await courseService.getCoursePerformance();
        setCoursePerformance(performanceResponse.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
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
        <h1 className="text-2xl font-bold">Instructor Dashboard</h1>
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
          <h3 className="text-lg font-medium text-primary-700 mb-2">Total Courses</h3>
          <p className="text-3xl font-bold">{courses.length}</p>
        </div>
        
        <div className="card bg-secondary-50 border border-secondary-100">
          <h3 className="text-lg font-medium text-secondary-700 mb-2">Total Quizzes</h3>
          <p className="text-3xl font-bold">{quizzes.length}</p>
        </div>
        
        <div className="card bg-green-50 border border-green-100">
          <h3 className="text-lg font-medium text-green-700 mb-2">Total Students</h3>
          <p className="text-3xl font-bold">{studentStats.totalStudents}</p>
        </div>
        
        <div className="card bg-yellow-50 border border-yellow-100">
          <h3 className="text-lg font-medium text-yellow-700 mb-2">Avg. Quiz Score</h3>
          <p className="text-3xl font-bold">{studentStats.averageScore}%</p>
        </div>
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Difficulty Distribution */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Course Difficulty Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={difficultyDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {difficultyDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Course Performance */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Course Performance</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={coursePerformance}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completion" fill="#8884d8" name="Completion Rate" />
                <Bar dataKey="score" fill="#82ca9d" name="Avg. Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Recent Courses */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your Courses</h2>
          <Link to="/courses" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
            View All
          </Link>
        </div>
        
        {courses.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Students
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avg. Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {courses.slice(0, 5).map((course) => (
                  <tr key={course.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{course.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        course.difficulty_level === 'BEGINNER' ? 'bg-green-100 text-green-800' :
                        course.difficulty_level === 'INTERMEDIATE' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {course.difficulty_level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {course.student_count || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-primary-600"
                          style={{ width: `${course.average_progress || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">{course.average_progress || 0}%</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link to={`/courses/edit/${course.id}`} className="text-primary-600 hover:text-primary-900 mr-4">
                        Edit
                      </Link>
                      <Link to={`/courses/${course.id}`} className="text-secondary-600 hover:text-secondary-900">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">You haven't created any courses yet.</p>
            <Link to="/courses/create" className="btn-primary">
              Create Your First Course
            </Link>
          </div>
        )}
      </div>
      
      {/* Recent Quizzes */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Quizzes</h2>
          <Link to="/quizzes/create" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
            Create Quiz
          </Link>
        </div>
        
        {quizzes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quiz
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    AI Generated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Attempts
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avg. Score
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {quizzes.slice(0, 5).map((quiz) => (
                  <tr key={quiz.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{quiz.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {quiz.course_title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {quiz.generated_by_ai ? (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                          AI Generated
                        </span>
                      ) : 'Manual'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {quiz.attempt_count || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        (quiz.average_score || 0) >= 70 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {quiz.average_score || 0}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">You haven't created any quizzes yet.</p>
            <Link to="/quizzes/create" className="btn-primary">
              Create Your First Quiz
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorDashboard;