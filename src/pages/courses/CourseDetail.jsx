import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useAuth } from '../../context/AuthContext';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        // In a real app, you would fetch from your API
        // const response = await api.get(`/api/courses/${id}`);
        // setCourse(response.data);
        
        // Mock data for demonstration
        setTimeout(() => {
          setCourse({
            id: parseInt(id),
            title: 'Introduction to Web Development',
            description: 'Learn the basics of HTML, CSS, and JavaScript to build modern websites.',
            longDescription: `This comprehensive course will take you from zero to hero in web development. You'll learn:

- HTML5 structure and semantics
- CSS3 styling and layouts
- JavaScript fundamentals and DOM manipulation
- Responsive design principles
- Basic web accessibility
- Version control with Git
- Deployment to hosting platforms

By the end of this course, you'll be able to build fully functional, responsive websites from scratch.`,
            instructorId: 1,
            instructorName: 'John Doe',
            instructorBio: 'Senior Web Developer with 10+ years of experience teaching web technologies.',
            category: 'Web Development',
            level: 'Beginner',
            rating: 4.5,
            reviewCount: 128,
            enrollmentCount: 1250,
            thumbnail: 'https://via.placeholder.com/800x400',
            price: 0,
            duration: '8 weeks',
            modules: [
              {
                id: 1,
                title: 'Getting Started with HTML',
                description: 'Learn the fundamentals of HTML structure and elements.',
                lessons: [
                  { id: 1, title: 'Introduction to HTML', duration: '15 min', type: 'video' },
                  { id: 2, title: 'HTML Document Structure', duration: '20 min', type: 'video' },
                  { id: 3, title: 'Working with Text Elements', duration: '25 min', type: 'video' },
                  { id: 4, title: 'HTML Practice Exercise', duration: '30 min', type: 'exercise' },
                ]
              },
              {
                id: 2,
                title: 'CSS Fundamentals',
                description: 'Master the basics of CSS styling and selectors.',
                lessons: [
                  { id: 5, title: 'Introduction to CSS', duration: '15 min', type: 'video' },
                  { id: 6, title: 'CSS Selectors', duration: '20 min', type: 'video' },
                  { id: 7, title: 'Box Model and Layouts', duration: '25 min', type: 'video' },
                  { id: 8, title: 'CSS Styling Exercise', duration: '30 min', type: 'exercise' },
                ]
              },
              {
                id: 3,
                title: 'JavaScript Basics',
                description: 'Learn the core concepts of JavaScript programming.',
                lessons: [
                  { id: 9, title: 'Introduction to JavaScript', duration: '15 min', type: 'video' },
                  { id: 10, title: 'Variables and Data Types', duration: '20 min', type: 'video' },
                  { id: 11, title: 'Functions and Control Flow', duration: '25 min', type: 'video' },
                  { id: 12, title: 'DOM Manipulation', duration: '30 min', type: 'video' },
                  { id: 13, title: 'JavaScript Coding Challenge', duration: '45 min', type: 'exercise' },
                ]
              },
            ],
            requirements: [
              'Basic computer skills',
              'No prior programming experience required',
              'A computer with internet access',
              'Text editor (VS Code recommended)'
            ],
            objectives: [
              'Build responsive websites using HTML, CSS, and JavaScript',
              'Understand web development fundamentals',
              'Create interactive user interfaces',
              'Deploy websites to hosting platforms',
              'Implement basic web accessibility features'
            ],
            quizzes: [
              { id: 1, title: 'HTML Fundamentals Quiz', questions: 10 },
              { id: 2, title: 'CSS Concepts Quiz', questions: 10 },
              { id: 3, title: 'JavaScript Basics Quiz', questions: 15 },
              { id: 4, title: 'Final Assessment', questions: 30 }
            ]
          });
          
          // Check if user is enrolled (mock)
          setIsEnrolled(user ? Math.random() > 0.5 : false);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch course details');
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id, user]);

  const handleEnroll = async () => {
    try {
      // In a real app, you would call your API
      // await api.post(`/api/courses/${id}/enroll`);
      
      // Mock enrollment
      setIsEnrolled(true);
      alert('Successfully enrolled in the course!');
    } catch (err) {
      alert('Failed to enroll in the course');
    }
  };

  const handleStartLearning = () => {
    navigate(`/courses/${id}/learn`);
  };

  if (loading) return <div className="flex justify-center p-8">Loading course details...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;
  if (!course) return <div className="text-center p-8">Course not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Course Header */}
      <div className="bg-gray-100 rounded-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-2/3">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{course.title}</h1>
            <p className="text-lg text-gray-600 mb-4">{course.description}</p>
            
            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center">
                <span className="text-gray-700 font-medium">Level:</span>
                <span className="ml-2">{course.level}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium">Category:</span>
                <span className="ml-2">{course.category}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium">Duration:</span>
                <span className="ml-2">{course.duration}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium">Students:</span>
                <span className="ml-2">{course.enrollmentCount}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium">Rating:</span>
                <div className="flex items-center ml-2">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="ml-1">{course.rating} ({course.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              {!user ? (
                <Link to="/login" state={{ from: `/courses/${id}` }}>
                  <Button variant="primary" size="lg">
                    Login to Enroll
                  </Button>
                </Link>
              ) : isEnrolled ? (
                <Button variant="primary" size="lg" onClick={handleStartLearning}>
                  Continue Learning
                </Button>
              ) : (
                <Button variant="primary" size="lg" onClick={handleEnroll}>
                  {course.price === 0 ? 'Enroll for Free' : `Enroll for $${course.price}`}
                </Button>
              )}
              
              {user && (user.role === 'instructor' || user.role === 'admin') && (
                <Link to={`/courses/${id}/edit`} className="ml-4">
                  <Button variant="outline">
                    Edit Course
                  </Button>
                </Link>
              )}
            </div>
          </div>
          
          <div className="md:w-1/3">
            <img 
              src={course.thumbnail} 
              alt={course.title} 
              className="w-full rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
      
      {/* Course Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              className={`${activeTab === 'overview' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`${activeTab === 'curriculum' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              onClick={() => setActiveTab('curriculum')}
            >
              Curriculum
            </button>
            <button
              className={`${activeTab === 'instructor' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              onClick={() => setActiveTab('instructor')}
            >
              Instructor
            </button>
            <button
              className={`${activeTab === 'reviews' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews
            </button>
          </nav>
        </div>
        
        {/* Tab Content */}
        <div className="py-6">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">About This Course</h2>
              <div className="prose max-w-none mb-8">
                <p className="whitespace-pre-line">{course.longDescription}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">What You'll Learn</h3>
                  <ul className="space-y-2">
                    {course.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-4">Requirements</h3>
                  <ul className="space-y-2">
                    {course.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-gray-400 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span>{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4">Assessments</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {course.quizzes.map(quiz => (
                    <Card key={quiz.id} className="bg-gray-50">
                      <h4 className="font-medium text-lg mb-2">{quiz.title}</h4>
                      <p className="text-gray-600">{quiz.questions} questions</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'curriculum' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Course Curriculum</h2>
              <div className="space-y-4">
                {course.modules.map(module => (
                  <div key={module.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 flex justify-between items-center">
                      <h3 className="text-lg font-medium">{module.title}</h3>
                      <span className="text-sm text-gray-500">
                        {module.lessons.length} lessons
                      </span>
                    </div>
                    <div className="divide-y divide-gray-200">
                      {module.lessons.map(lesson => (
                        <div key={lesson.id} className="px-4 py-3 flex justify-between items-center">
                          <div className="flex items-center">
                            {lesson.type === 'video' ? (
                              <svg className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            ) : (
                              <svg className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                            )}
                            <span>{lesson.title}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm text-gray-500">{lesson.duration}</span>
                            {isEnrolled ? (
                              <button className="ml-4 text-primary-600 hover:text-primary-800">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </button>
                            ) : (
                              <svg className="h-5 w-5 ml-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                              </svg>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'instructor' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">About the Instructor</h2>
              <div className="flex items-start space-x-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="h-16 w-16 rounded-full bg-primary-500 flex items-center justify-center text-white text-xl font-medium">
                    {course.instructorName.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-medium">{course.instructorName}</h3>
                  <p className="text-gray-600 mt-1">{course.instructorBio}</p>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Student Reviews</h2>
              <div className="flex items-center mb-6">
                <div className="flex items-center text-3xl font-bold mr-4">
                  {course.rating}
                  <span className="text-gray-400 text-lg ml-1">/5</span>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg 
                      key={star}
                      className={`w-6 h-6 ${star <= Math.round(course.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="ml-4 text-gray-600">
                  Based on {course.reviewCount} reviews
                </div>
              </div>
              
              <div className="space-y-6">
                <p className="text-gray-500 italic">Reviews will be displayed here...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;