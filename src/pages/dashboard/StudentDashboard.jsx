import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import courseService from '../../services/courseService';
import quizService from '../../services/quizService';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [suggestedContent, setSuggestedContent] = useState([]);
  const [overallProgress, setOverallProgress] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        // Fetch enrolled courses
        const coursesResponse = await courseService.getEnrolledCourses();
        setEnrolledCourses(coursesResponse.data);
        
        // Fetch recent quiz attempts
        const quizzesResponse = await quizService.getRecentAttempts();
        setRecentQuizzes(quizzesResponse.data);
        
        // Fetch suggested content based on progress
        const suggestedResponse = await courseService.getSuggestedContent();
        setSuggestedContent(suggestedResponse.data);
        
        // Calculate overall progress
        if (coursesResponse.data.length > 0) {
          const totalProgress = coursesResponse.data.reduce(
            (sum, course) => sum + (course.progress || 0), 0
          );
          setOverallProgress(totalProgress / coursesResponse.data.length);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  // Function to determine progress color
  const getProgressColor = (progress) => {
    if (progress < 30) return 'bg-red-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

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
        <h1 className="text-2xl font-bold">Welcome, {user?.name}!</h1>
      </div>
      
      {/* Overall Progress */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Your Learning Progress</h2>
        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div 
            className={`h-4 rounded-full ${getProgressColor(overallProgress)}`}
            style={{ width: `${overallProgress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600">
          Overall completion: {overallProgress.toFixed(1)}%
        </p>
      </div>
      
      {/* Suggested Content */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Recommended For You</h2>
        {suggestedContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestedContent.map((item) => (
              <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {item.type === 'course' ? 'Course' : 'Quiz'} • {item.difficulty_level}
                </p>
                <Link 
                  to={item.type === 'course' ? `/courses/${item.id}` : `/quizzes/attempt/${item.id}`}
                  className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                >
                  {item.type === 'course' ? 'Continue Learning' : 'Take Quiz'} →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No recommendations available yet. Start exploring courses!</p>
        )}
      </div>
      
      {/* Enrolled Courses */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your Courses</h2>
          <Link to="/courses" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
            View All
          </Link>
        </div>
        
        {enrolledCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrolledCourses.slice(0, 3).map((course) => (
              <div key={course.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-gray-300"></div>
                <div className="p-4">
                  <h3 className="font-medium">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">Instructor: {course.instructor_name}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(course.progress)}`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{course.progress}% complete</span>
                    <Link 
                      to={`/courses/${course.id}`}
                      className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                    >
                      Continue →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="btn-primary">
              Browse Courses
            </Link>
          </div>
        )}
      </div>
      
      {/* Recent Quiz Attempts */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Recent Quiz Attempts</h2>
        
        {recentQuizzes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quiz
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentQuizzes.map((quiz) => (
                  <tr key={quiz.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{quiz.title}</div>
                      <div className="text-sm text-gray-500">{quiz.course_title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${quiz.score >= 70 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {quiz.score}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(quiz.attempt_time).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link to={`/quizzes/results/${quiz.id}`} className="text-primary-600 hover:text-primary-900">
                        View Results
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">You haven't attempted any quizzes yet.</p>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;