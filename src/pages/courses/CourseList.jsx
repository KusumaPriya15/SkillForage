import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    level: '',
    search: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // In a real app, you would fetch from your API
        // const response = await api.get('/api/courses', { params: filters });
        // setCourses(response.data);
        
        // Mock data for demonstration
        setTimeout(() => {
          setCourses([
            {
              id: 1,
              title: 'Introduction to Web Development',
              description: 'Learn the basics of HTML, CSS, and JavaScript to build modern websites.',
              instructorName: 'John Doe',
              category: 'Web Development',
              level: 'Beginner',
              rating: 4.5,
              enrollmentCount: 1250,
              thumbnail: 'https://via.placeholder.com/300x200',
              price: 0
            },
            {
              id: 2,
              title: 'Advanced React Patterns',
              description: 'Master advanced React concepts like hooks, context, and performance optimization.',
              instructorName: 'Jane Smith',
              category: 'Frontend',
              level: 'Advanced',
              rating: 4.8,
              enrollmentCount: 850,
              thumbnail: 'https://via.placeholder.com/300x200',
              price: 49.99
            },
            {
              id: 3,
              title: 'Node.js Backend Development',
              description: 'Build scalable backend services with Node.js, Express, and MongoDB.',
              instructorName: 'Mike Johnson',
              category: 'Backend',
              level: 'Intermediate',
              rating: 4.6,
              enrollmentCount: 1050,
              thumbnail: 'https://via.placeholder.com/300x200',
              price: 39.99
            },
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch courses');
        setLoading(false);
      }
    };

    fetchCourses();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearchChange = (e) => {
    setFilters(prev => ({
      ...prev,
      search: e.target.value
    }));
  };

  if (loading) return <div className="flex justify-center p-8">Loading courses...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Explore Courses</h1>
        {user && (user.role === 'instructor' || user.role === 'admin') && (
          <Link to="/courses/create">
            <Button variant="primary">Create Course</Button>
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input
              type="text"
              id="search"
              name="search"
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Search courses..."
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              id="category"
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Categories</option>
              <option value="Web Development">Web Development</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Mobile">Mobile Development</option>
              <option value="DevOps">DevOps</option>
            </select>
          </div>
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">Level</label>
            <select
              id="level"
              name="level"
              value={filters.level}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      {courses.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No courses found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

const CourseCard = ({ course }) => {
  return (
    <Card 
      className="h-full flex flex-col" 
      hoverable 
      bordered
    >
      <div className="relative">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-sm font-medium">
          {course.level}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <h3 className="text-xl font-semibold mt-4 mb-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{course.description}</p>
        
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-700 text-sm">By {course.instructorName}</span>
            <span className="flex items-center">
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 text-sm">{course.rating}</span>
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600 text-sm">{course.enrollmentCount} students</span>
            <span className="font-bold text-lg">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </span>
          </div>
          
          <Link to={`/courses/${course.id}`} className="block mt-4">
            <Button variant="primary" fullWidth>
              View Course
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default CourseList;