import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { useAuth } from '../../context/AuthContext';

const CourseEdit = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    level: '',
    price: 0,
    thumbnail: '',
    duration: '',
    objectives: [''],
    requirements: [''],
    modules: [
      {
        title: '',
        description: '',
        lessons: [
          {
            title: '',
            type: 'video',
            duration: '',
            content: ''
          }
        ]
      }
    ]
  });

  // Fetch course data
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        // In a real app, you would call your API
        // const response = await api.get(`/api/courses/${courseId}`);
        // setFormData(response.data);
        
        // Mock data fetch
        setTimeout(() => {
          setFormData({
            title: 'Advanced React Development',
            description: 'Master advanced React concepts including hooks, context API, and performance optimization techniques.',
            category: 'Web Development',
            level: 'Advanced',
            price: 79.99,
            thumbnail: 'https://example.com/course-thumbnail.jpg',
            duration: '8 weeks',
            objectives: [
              'Understand and implement React hooks effectively',
              'Master the Context API for state management',
              'Optimize React applications for performance'
            ],
            requirements: [
              'Basic knowledge of React and JavaScript',
              'Familiarity with ES6 syntax',
              'Understanding of component-based architecture'
            ],
            modules: [
              {
                title: 'React Hooks Deep Dive',
                description: 'Explore all React hooks in depth with practical examples',
                lessons: [
                  {
                    title: 'Understanding useState and useEffect',
                    type: 'video',
                    duration: '25 min',
                    content: 'https://example.com/video1.mp4'
                  },
                  {
                    title: 'Custom Hooks',
                    type: 'video',
                    duration: '30 min',
                    content: 'https://example.com/video2.mp4'
                  }
                ]
              },
              {
                title: 'State Management with Context API',
                description: 'Learn how to use Context API for global state management',
                lessons: [
                  {
                    title: 'Context API Basics',
                    type: 'video',
                    duration: '20 min',
                    content: 'https://example.com/video3.mp4'
                  },
                  {
                    title: 'Building a Theme Switcher',
                    type: 'exercise',
                    duration: '45 min',
                    content: 'Create a theme switcher using Context API'
                  }
                ]
              }
            ]
          });
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch course data');
        setLoading(false);
      }
    };
    
    fetchCourse();
  }, [courseId]);

  // Check if user is authorized
  if (!user || (user.role !== 'instructor' && user.role !== 'admin')) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="mb-4">You don't have permission to edit courses.</p>
        <Button variant="primary" onClick={() => navigate('/courses')}>
          Back to Courses
        </Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading course data...</p>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleObjectiveChange = (index, value) => {
    const updatedObjectives = [...formData.objectives];
    updatedObjectives[index] = value;
    setFormData(prev => ({
      ...prev,
      objectives: updatedObjectives
    }));
  };

  const handleRequirementChange = (index, value) => {
    const updatedRequirements = [...formData.requirements];
    updatedRequirements[index] = value;
    setFormData(prev => ({
      ...prev,
      requirements: updatedRequirements
    }));
  };

  const addObjective = () => {
    setFormData(prev => ({
      ...prev,
      objectives: [...prev.objectives, '']
    }));
  };

  const removeObjective = (index) => {
    const updatedObjectives = [...formData.objectives];
    updatedObjectives.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      objectives: updatedObjectives
    }));
  };

  const addRequirement = () => {
    setFormData(prev => ({
      ...prev,
      requirements: [...prev.requirements, '']
    }));
  };

  const removeRequirement = (index) => {
    const updatedRequirements = [...formData.requirements];
    updatedRequirements.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      requirements: updatedRequirements
    }));
  };

  const handleModuleChange = (index, field, value) => {
    const updatedModules = [...formData.modules];
    updatedModules[index] = {
      ...updatedModules[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      modules: updatedModules
    }));
  };

  const addModule = () => {
    setFormData(prev => ({
      ...prev,
      modules: [
        ...prev.modules,
        {
          title: '',
          description: '',
          lessons: [
            {
              title: '',
              type: 'video',
              duration: '',
              content: ''
            }
          ]
        }
      ]
    }));
  };

  const removeModule = (index) => {
    const updatedModules = [...formData.modules];
    updatedModules.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      modules: updatedModules
    }));
  };

  const handleLessonChange = (moduleIndex, lessonIndex, field, value) => {
    const updatedModules = [...formData.modules];
    updatedModules[moduleIndex].lessons[lessonIndex] = {
      ...updatedModules[moduleIndex].lessons[lessonIndex],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      modules: updatedModules
    }));
  };

  const addLesson = (moduleIndex) => {
    const updatedModules = [...formData.modules];
    updatedModules[moduleIndex].lessons.push({
      title: '',
      type: 'video',
      duration: '',
      content: ''
    });
    setFormData(prev => ({
      ...prev,
      modules: updatedModules
    }));
  };

  const removeLesson = (moduleIndex, lessonIndex) => {
    const updatedModules = [...formData.modules];
    updatedModules[moduleIndex].lessons.splice(lessonIndex, 1);
    setFormData(prev => ({
      ...prev,
      modules: updatedModules
    }));
  };

  const nextStep = () => {
    setActiveStep(prev => prev + 1);
  };

  const prevStep = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // In a real app, you would call your API
      // const response = await api.put(`/api/courses/${courseId}`, formData);
      // navigate(`/courses/${response.data.id}`);
      
      // Mock submission
      console.log('Updated course data:', formData);
      setTimeout(() => {
        setSubmitting(false);
        alert('Course updated successfully!');
        navigate(`/courses/${courseId}`);
      }, 1500);
    } catch (err) {
      setError('Failed to update course');
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Course</h1>
      
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${activeStep >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
              1
            </div>
            <div className="ml-2 font-medium">Basic Info</div>
          </div>
          <div className="h-1 w-16 bg-gray-200 mx-4">
            <div className={`h-full ${activeStep >= 2 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          </div>
          <div className="flex items-center">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${activeStep >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
              2
            </div>
            <div className="ml-2 font-medium">Curriculum</div>
          </div>
          <div className="h-1 w-16 bg-gray-200 mx-4">
            <div className={`h-full ${activeStep >= 3 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          </div>
          <div className="flex items-center">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${activeStep >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
              3
            </div>
            <div className="ml-2 font-medium">Review & Update</div>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {/* Step 1: Basic Info */}
        {activeStep === 1 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Course Basic Information</h2>
            
            <div className="grid grid-cols-1 gap-6">
              <Input
                label="Course Title"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter a descriptive title"
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                  placeholder="Provide a detailed description of your course"
                  required
                ></textarea>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Category"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  options={[
                    { value: 'Web Development', label: 'Web Development' },
                    { value: 'Mobile Development', label: 'Mobile Development' },
                    { value: 'Data Science', label: 'Data Science' },
                    { value: 'Machine Learning', label: 'Machine Learning' },
                    { value: 'DevOps', label: 'DevOps' },
                    { value: 'Design', label: 'Design' },
                  ]}
                  required
                />
                
                <Select
                  label="Level"
                  id="level"
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  options={[
                    { value: 'Beginner', label: 'Beginner' },
                    { value: 'Intermediate', label: 'Intermediate' },
                    { value: 'Advanced', label: 'Advanced' },
                    { value: 'All Levels', label: 'All Levels' },
                  ]}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Price ($)"
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  helperText="Set to 0 for a free course"
                />
                
                <Input
                  label="Duration"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 8 weeks, 10 hours"
                  required
                />
              </div>
              
              <Input
                label="Thumbnail URL"
                id="thumbnail"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleChange}
                placeholder="Enter URL for course thumbnail image"
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Course Objectives
                </label>
                {formData.objectives.map((objective, index) => (
                  <div key={index} className="flex mb-2">
                    <Input
                      value={objective}
                      onChange={(e) => handleObjectiveChange(index, e.target.value)}
                      placeholder={`Objective ${index + 1}`}
                      className="flex-grow"
                    />
                    <button
                      type="button"
                      onClick={() => removeObjective(index)}
                      className="ml-2 text-red-500 hover:text-red-700"
                      disabled={formData.objectives.length <= 1}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addObjective}
                  className="mt-2 text-primary-600 hover:text-primary-800 flex items-center"
                >
                  <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Objective
                </button>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Course Requirements
                </label>
                {formData.requirements.map((requirement, index) => (
                  <div key={index} className="flex mb-2">
                    <Input
                      value={requirement}
                      onChange={(e) => handleRequirementChange(index, e.target.value)}
                      placeholder={`Requirement ${index + 1}`}
                      className="flex-grow"
                    />
                    <button
                      type="button"
                      onClick={() => removeRequirement(index)}
                      className="ml-2 text-red-500 hover:text-red-700"
                      disabled={formData.requirements.length <= 1}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addRequirement}
                  className="mt-2 text-primary-600 hover:text-primary-800 flex items-center"
                >
                  <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Requirement
                </button>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <Button type="button" variant="primary" onClick={nextStep}>
                Next: Curriculum
              </Button>
            </div>
          </div>
        )}
        
        {/* Step 2: Curriculum */}
        {activeStep === 2 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Course Curriculum</h2>
            
            <div className="space-y-8">
              {formData.modules.map((module, moduleIndex) => (
                <div key={moduleIndex} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium">Module {moduleIndex + 1}</h3>
                    <button
                      type="button"
                      onClick={() => removeModule(moduleIndex)}
                      className="text-red-500 hover:text-red-700"
                      disabled={formData.modules.length <= 1}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 mb-6">
                    <Input
                      label="Module Title"
                      value={module.title}
                      onChange={(e) => handleModuleChange(moduleIndex, 'title', e.target.value)}
                      placeholder="Enter module title"
                      required
                    />
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Module Description
                      </label>
                      <textarea
                        value={module.description}
                        onChange={(e) => handleModuleChange(moduleIndex, 'description', e.target.value)}
                        rows="2"
                        className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                        placeholder="Provide a brief description of this module"
                      ></textarea>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-md font-medium mb-2">Lessons</h4>
                    <div className="space-y-4">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div key={lessonIndex} className="border border-gray-200 rounded p-3">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="text-sm font-medium">Lesson {lessonIndex + 1}</h5>
                            <button
                              type="button"
                              onClick={() => removeLesson(moduleIndex, lessonIndex)}
                              className="text-red-500 hover:text-red-700"
                              disabled={module.lessons.length <= 1}
                            >
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <Input
                              label="Lesson Title"
                              value={lesson.title}
                              onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'title', e.target.value)}
                              placeholder="Enter lesson title"
                              required
                            />
                            
                            <div className="grid grid-cols-2 gap-3">
                              <Select
                                label="Type"
                                value={lesson.type}
                                onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'type', e.target.value)}
                                options={[
                                  { value: 'video', label: 'Video' },
                                  { value: 'text', label: 'Text' },
                                  { value: 'quiz', label: 'Quiz' },
                                  { value: 'exercise', label: 'Exercise' },
                                ]}
                              />
                              
                              <Input
                                label="Duration"
                                value={lesson.duration}
                                onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'duration', e.target.value)}
                                placeholder="e.g., 15 min"
                              />
                            </div>
                          </div>
                          
                          <div className="mt-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Content/URL
                            </label>
                            <textarea
                              value={lesson.content}
                              onChange={(e) => handleLessonChange(moduleIndex, lessonIndex, 'content', e.target.value)}
                              rows="2"
                              className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                              placeholder={`Enter ${lesson.type === 'video' ? 'video URL' : 'content'}`}
                            ></textarea>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => addLesson(moduleIndex)}
                      className="mt-3 text-primary-600 hover:text-primary-800 flex items-center text-sm"
                    >
                      <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add Lesson
                    </button>
                  </div>
                </div>
              ))}
              
              <button
                type="button"
                onClick={addModule}
                className="text-primary-600 hover:text-primary-800 flex items-center"
              >
                <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Module
              </button>
            </div>
            
            <div className="mt-8 flex justify-between">
              <Button type="button" variant="outline" onClick={prevStep}>
                Back: Basic Info
              </Button>
              <Button type="button" variant="primary" onClick={nextStep}>
                Next: Review & Update
              </Button>
            </div>
          </div>
        )}
        
        {/* Step 3: Review & Update */}
        {activeStep === 3 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Review & Update</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Course Overview</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Title</p>
                      <p className="text-md">{formData.title || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Category</p>
                      <p className="text-md">{formData.category || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Level</p>
                      <p className="text-md">{formData.level || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Price</p>
                      <p className="text-md">{formData.price > 0 ? `$${formData.price}` : 'Free'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Duration</p>
                      <p className="text-md">{formData.duration || 'Not provided'}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-500">Description</p>
                    <p className="text-md">{formData.description || 'Not provided'}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">Course Structure</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500 mb-2">Modules: {formData.modules.length}</p>
                  <ul className="list-disc list-inside space-y-1">
                    {formData.modules.map((module, index) => (
                      <li key={index}>
                        {module.title || `Module ${index + 1}`} ({module.lessons.length} lessons)
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      Please review all information carefully before updating. These changes will be immediately visible to enrolled students.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between">
              <Button type="button" variant="outline" onClick={prevStep}>
                Back: Curriculum
              </Button>
              <Button 
                type="submit" 
                variant="primary" 
                disabled={submitting}
              >
                {submitting ? 'Updating...' : 'Update Course'}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default CourseEdit;