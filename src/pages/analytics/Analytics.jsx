import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Select from '../../components/common/Select';
import { useAuth } from '../../context/AuthContext';

const Analytics = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('month');
  const [analyticsData, setAnalyticsData] = useState(null);

  // Check if user is authorized (admin or instructor)
  if (!user || (user.role !== 'admin' && user.role !== 'instructor')) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="mb-4">You don't have permission to view analytics.</p>
        <Button variant="primary" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  // Fetch analytics data
  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      setError(null);

      try {
        // In a real app, you would call your API with the timeRange parameter
        // const response = await api.get(`/api/analytics?timeRange=${timeRange}`);
        // setAnalyticsData(response.data);
        
        // Mock data
        setTimeout(() => {
          const mockData = {
            overview: {
              totalStudents: 1250,
              totalCourses: 45,
              totalQuizzes: 120,
              totalCompletions: 3750,
              averageScore: 78.5,
              revenueGenerated: 45000
            },
            coursePerformance: [
              { id: 1, name: 'Web Development Bootcamp', enrollments: 320, completionRate: 68, averageScore: 82, revenue: 12800 },
              { id: 2, name: 'Data Science Fundamentals', enrollments: 280, completionRate: 72, averageScore: 79, revenue: 11200 },
              { id: 3, name: 'Mobile App Development', enrollments: 210, completionRate: 65, averageScore: 76, revenue: 8400 },
              { id: 4, name: 'Machine Learning Basics', enrollments: 175, completionRate: 70, averageScore: 81, revenue: 7000 },
              { id: 5, name: 'DevOps for Beginners', enrollments: 150, completionRate: 62, averageScore: 74, revenue: 6000 }
            ],
            quizPerformance: [
              { id: 1, name: 'JavaScript Fundamentals', attempts: 450, averageScore: 76, passRate: 82 },
              { id: 2, name: 'React Hooks Quiz', attempts: 380, averageScore: 81, passRate: 88 },
              { id: 3, name: 'Python Basics', attempts: 320, averageScore: 72, passRate: 78 },
              { id: 4, name: 'SQL Fundamentals', attempts: 290, averageScore: 68, passRate: 72 },
              { id: 5, name: 'Git & GitHub', attempts: 260, averageScore: 84, passRate: 90 }
            ],
            studentEngagement: {
              dailyActiveUsers: 450,
              weeklyActiveUsers: 850,
              monthlyActiveUsers: 1100,
              averageSessionDuration: 35, // minutes
              averageCoursesPerStudent: 2.3,
              averageQuizzesPerCourse: 3.5
            },
            learningPathProgress: [
              { path: 'Web Developer', enrollments: 420, averageCompletion: 58, averageScore: 76 },
              { path: 'Data Scientist', enrollments: 350, averageCompletion: 62, averageScore: 79 },
              { path: 'Mobile Developer', enrollments: 280, averageCompletion: 55, averageScore: 74 },
              { path: 'DevOps Engineer', enrollments: 200, averageCompletion: 60, averageScore: 77 }
            ],
            monthlyTrends: {
              months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
              enrollments: [120, 145, 160, 175, 210, 230],
              completions: [65, 80, 95, 110, 125, 140],
              revenue: [4800, 5800, 6400, 7000, 8400, 9200]
            }
          };
          
          setAnalyticsData(mockData);
          setLoading(false);
        }, 1500);
      } catch (err) {
        setError('Failed to load analytics data');
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [timeRange]);

  const handleTimeRangeChange = (e) => {
    setTimeRange(e.target.value);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Format percentage
  const formatPercentage = (value) => {
    return `${value}%`;
  };

  if (loading && !analyticsData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Analytics Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
        <p className="mb-4">{error}</p>
        <Button variant="primary" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  if (!analyticsData) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Analytics Dashboard</h1>
        
        <div className="flex items-center">
          <Select
            id="timeRange"
            name="timeRange"
            value={timeRange}
            onChange={handleTimeRangeChange}
            options={[
              { value: 'week', label: 'Last Week' },
              { value: 'month', label: 'Last Month' },
              { value: 'quarter', label: 'Last Quarter' },
              { value: 'year', label: 'Last Year' },
              { value: 'all', label: 'All Time' }
            ]}
            className="w-40 mr-4"
          />
          
          <Button variant="outline" onClick={() => window.print()}>
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Export
          </Button>
        </div>
      </div>
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-700">Total Students</h2>
              <div className="p-2 bg-blue-100 rounded-full">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">{analyticsData.overview.totalStudents.toLocaleString()}</div>
            <p className="text-sm text-green-600">+12% from last period</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-700">Total Courses</h2>
              <div className="p-2 bg-purple-100 rounded-full">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">{analyticsData.overview.totalCourses}</div>
            <p className="text-sm text-green-600">+5% from last period</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-700">Total Quizzes</h2>
              <div className="p-2 bg-yellow-100 rounded-full">
                <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">{analyticsData.overview.totalQuizzes}</div>
            <p className="text-sm text-green-600">+8% from last period</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-700">Course Completions</h2>
              <div className="p-2 bg-green-100 rounded-full">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">{analyticsData.overview.totalCompletions.toLocaleString()}</div>
            <p className="text-sm text-green-600">+15% from last period</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-700">Average Score</h2>
              <div className="p-2 bg-indigo-100 rounded-full">
                <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">{analyticsData.overview.averageScore}%</div>
            <p className="text-sm text-green-600">+3% from last period</p>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-700">Revenue Generated</h2>
              <div className="p-2 bg-red-100 rounded-full">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">{formatCurrency(analyticsData.overview.revenueGenerated)}</div>
            <p className="text-sm text-green-600">+10% from last period</p>
          </div>
        </Card>
      </div>
      
      {/* Monthly Trends Chart */}
      <Card className="mb-8">
        <div className="p-6">
          <h2 className="text-xl font-bold mb-6">Monthly Trends</h2>
          <div className="h-80">
            {/* In a real app, you would use a charting library like Chart.js or Recharts */}
            <div className="flex h-64 items-end space-x-2">
              {analyticsData.monthlyTrends.months.map((month, index) => {
                const enrollmentHeight = (analyticsData.monthlyTrends.enrollments[index] / Math.max(...analyticsData.monthlyTrends.enrollments)) * 100;
                const completionHeight = (analyticsData.monthlyTrends.completions[index] / Math.max(...analyticsData.monthlyTrends.enrollments)) * 100;
                
                return (
                  <div key={month} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex justify-center space-x-1">
                      <div 
                        className="w-6 bg-blue-500 rounded-t" 
                        style={{ height: `${enrollmentHeight}%` }}
                        title={`Enrollments: ${analyticsData.monthlyTrends.enrollments[index]}`}
                      ></div>
                      <div 
                        className="w-6 bg-green-500 rounded-t" 
                        style={{ height: `${completionHeight}%` }}
                        title={`Completions: ${analyticsData.monthlyTrends.completions[index]}`}
                      ></div>
                    </div>
                    <div className="mt-2 text-xs font-medium">{month}</div>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-center mt-4 space-x-6">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                <span className="text-sm">Enrollments</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                <span className="text-sm">Completions</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
      
      {/* Course Performance */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Top Performing Courses</h2>
      <div className="overflow-x-auto mb-8">
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Course Name</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Enrollments</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Completion Rate</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Avg. Score</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {analyticsData.coursePerformance.map(course => (
              <tr key={course.id} className="hover:bg-gray-50">
                <td className="py-3 px-4">{course.name}</td>
                <td className="py-3 px-4">{course.enrollments}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="w-16 bg-gray-200 rounded-full h-2.5 mr-2">
                      <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${course.completionRate}%` }}></div>
                    </div>
                    <span>{formatPercentage(course.completionRate)}</span>
                  </div>
                </td>
                <td className="py-3 px-4">{course.averageScore}%</td>
                <td className="py-3 px-4">{formatCurrency(course.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Quiz Performance */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Top Quiz Performance</h2>
      <div className="overflow-x-auto mb-8">
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Quiz Name</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Attempts</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Avg. Score</th>
              <th className="py-3 px-4 text-left font-medium text-gray-600">Pass Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {analyticsData.quizPerformance.map(quiz => (
              <tr key={quiz.id} className="hover:bg-gray-50">
                <td className="py-3 px-4">{quiz.name}</td>
                <td className="py-3 px-4">{quiz.attempts}</td>
                <td className="py-3 px-4">{quiz.averageScore}%</td>
                <td className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="w-16 bg-gray-200 rounded-full h-2.5 mr-2">
                      <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${quiz.passRate}%` }}></div>
                    </div>
                    <span>{formatPercentage(quiz.passRate)}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Student Engagement and Learning Paths */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Student Engagement */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-bold mb-6">Student Engagement</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Daily Active Users</span>
                  <span className="text-sm font-medium">{analyticsData.studentEngagement.dailyActiveUsers}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(analyticsData.studentEngagement.dailyActiveUsers / analyticsData.overview.totalStudents) * 100}%` }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Weekly Active Users</span>
                  <span className="text-sm font-medium">{analyticsData.studentEngagement.weeklyActiveUsers}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(analyticsData.studentEngagement.weeklyActiveUsers / analyticsData.overview.totalStudents) * 100}%` }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Monthly Active Users</span>
                  <span className="text-sm font-medium">{analyticsData.studentEngagement.monthlyActiveUsers}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(analyticsData.studentEngagement.monthlyActiveUsers / analyticsData.overview.totalStudents) * 100}%` }}></div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Avg. Session Duration</p>
                    <p className="text-xl font-bold">{analyticsData.studentEngagement.averageSessionDuration} min</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avg. Courses/Student</p>
                    <p className="text-xl font-bold">{analyticsData.studentEngagement.averageCoursesPerStudent}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avg. Quizzes/Course</p>
                    <p className="text-xl font-bold">{analyticsData.studentEngagement.averageQuizzesPerCourse}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Learning Paths */}
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-bold mb-6">Learning Path Progress</h2>
            <div className="space-y-6">
              {analyticsData.learningPathProgress.map((path, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{path.path}</span>
                    <span className="text-sm">{path.enrollments} students</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex-grow">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs">Completion</span>
                        <span className="text-xs">{formatPercentage(path.averageCompletion)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: `${path.averageCompletion}%` }}></div>
                      </div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs">Avg. Score</span>
                        <span className="text-xs">{path.averageScore}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${path.averageScore}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
      
      {/* Recommendations */}
      <Card>
        <div className="p-6">
          <h2 className="text-xl font-bold mb-6">Recommendations</h2>
          <div className="space-y-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium">Strong Course Completion Rates</h3>
                <p className="text-gray-600 mt-1">Your Web Development Bootcamp and Data Science Fundamentals courses have high completion rates. Consider expanding these offerings with advanced modules.</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium">Improvement Areas</h3>
                <p className="text-gray-600 mt-1">DevOps for Beginners has a lower completion rate. Consider reviewing the curriculum and adding more interactive elements to improve engagement.</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium">Growth Opportunities</h3>
                <p className="text-gray-600 mt-1">The Mobile Developer learning path has the lowest average completion. Consider breaking it into smaller, more manageable modules to improve student progress.</p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium">Content Suggestions</h3>
                <p className="text-gray-600 mt-1">Based on quiz performance, students are excelling in Git & GitHub and React Hooks topics. Consider developing more advanced content in these areas to capitalize on student interest.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;