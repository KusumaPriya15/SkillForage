import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { useAuth } from '../../context/AuthContext';

const QuizCreate = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: '',
    timeLimit: 30,
    passingScore: 70,
    showResults: true,
    randomizeQuestions: false,
    questions: [
      {
        text: '',
        type: 'multiple_choice',
        options: ['', '', '', ''],
        correctAnswer: 0,
        explanation: ''
      }
    ]
  });

  // Check if user is authorized
  if (!user || (user.role !== 'instructor' && user.role !== 'admin')) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="mb-4">You don't have permission to create quizzes.</p>
        <Button variant="primary" onClick={() => navigate('/quizzes')}>
          Back to Quizzes
        </Button>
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

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleQuestionChange = (index, field, value) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[index] = {
      ...updatedQuestions[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      questions: updatedQuestions
    }));
  };

  const handleOptionChange = (questionIndex, optionIndex, value) => {
    const updatedQuestions = [...formData.questions];
    const updatedOptions = [...updatedQuestions[questionIndex].options];
    updatedOptions[optionIndex] = value;
    updatedQuestions[questionIndex] = {
      ...updatedQuestions[questionIndex],
      options: updatedOptions
    };
    setFormData(prev => ({
      ...prev,
      questions: updatedQuestions
    }));
  };

  const handleCorrectAnswerChange = (questionIndex, value) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[questionIndex] = {
      ...updatedQuestions[questionIndex],
      correctAnswer: parseInt(value)
    };
    setFormData(prev => ({
      ...prev,
      questions: updatedQuestions
    }));
  };

  const addQuestion = () => {
    setFormData(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          text: '',
          type: 'multiple_choice',
          options: ['', '', '', ''],
          correctAnswer: 0,
          explanation: ''
        }
      ]
    }));
  };

  const removeQuestion = (index) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions.splice(index, 1);
    setFormData(prev => ({
      ...prev,
      questions: updatedQuestions
    }));
  };

  const addOption = (questionIndex) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[questionIndex].options.push('');
    setFormData(prev => ({
      ...prev,
      questions: updatedQuestions
    }));
  };

  const removeOption = (questionIndex, optionIndex) => {
    const updatedQuestions = [...formData.questions];
    updatedQuestions[questionIndex].options.splice(optionIndex, 1);
    
    // Adjust correctAnswer if needed
    if (updatedQuestions[questionIndex].correctAnswer >= updatedQuestions[questionIndex].options.length) {
      updatedQuestions[questionIndex].correctAnswer = 0;
    }
    
    setFormData(prev => ({
      ...prev,
      questions: updatedQuestions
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
    setLoading(true);
    setError(null);

    try {
      // In a real app, you would call your API
      // const response = await api.post('/api/quizzes', formData);
      // navigate(`/quizzes/${response.data.id}`);
      
      // Mock submission
      console.log('Quiz data:', formData);
      setTimeout(() => {
        setLoading(false);
        alert('Quiz created successfully!');
        navigate('/quizzes');
      }, 1500);
    } catch (err) {
      setError('Failed to create quiz');
      setLoading(false);
    }
  };

  const generateAIQuestions = async () => {
    if (!formData.title || !formData.description || !formData.category || !formData.difficulty) {
      setError('Please fill in the quiz details before generating AI questions');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, you would call your OpenAI API
      // const response = await api.post('/api/generate-questions', {
      //   title: formData.title,
      //   description: formData.description,
      //   category: formData.category,
      //   difficulty: formData.difficulty
      // });
      // setFormData(prev => ({
      //   ...prev,
      //   questions: response.data.questions
      // }));
      
      // Mock AI generation
      setTimeout(() => {
        const aiGeneratedQuestions = [
          {
            text: 'What is the primary purpose of React hooks?',
            type: 'multiple_choice',
            options: [
              'To replace class components with functional components',
              'To add state and lifecycle features to functional components',
              'To improve performance of React applications',
              'To simplify component styling'
            ],
            correctAnswer: 1,
            explanation: 'React hooks were introduced to allow functional components to use state and lifecycle features that were previously only available in class components.'
          },
          {
            text: 'Which hook would you use to perform side effects in a functional component?',
            type: 'multiple_choice',
            options: [
              'useState',
              'useReducer',
              'useEffect',
              'useContext'
            ],
            correctAnswer: 2,
            explanation: 'useEffect is designed for handling side effects such as data fetching, subscriptions, or manually changing the DOM.'
          },
          {
            text: 'What is the correct way to update state that depends on the previous state?',
            type: 'multiple_choice',
            options: [
              'setState(state + 1)',
              'setState(state => state + 1)',
              'setState({...state, value: state.value + 1})',
              'setState(prevState.value + 1)'
            ],
            correctAnswer: 1,
            explanation: 'When updating state based on the previous state, you should use the functional form of setState which provides the previous state as an argument.'
          },
          {
            text: 'What is the purpose of the useContext hook?',
            type: 'multiple_choice',
            options: [
              'To create a new context object',
              'To provide context values to child components',
              'To consume values from a context',
              'To replace Redux for state management'
            ],
            correctAnswer: 2,
            explanation: 'useContext is used to consume values from a React context without wrapping components in a Context.Consumer.'
          },
          {
            text: 'Which of the following is NOT a built-in React hook?',
            type: 'multiple_choice',
            options: [
              'useEffect',
              'useState',
              'useHistory',
              'useReducer'
            ],
            correctAnswer: 2,
            explanation: 'useHistory is not a built-in React hook. It is provided by React Router for accessing the history instance.'
          }
        ];
        
        setFormData(prev => ({
          ...prev,
          questions: aiGeneratedQuestions
        }));
        setLoading(false);
        setActiveStep(2); // Move to questions step
      }, 2000);
    } catch (err) {
      setError('Failed to generate AI questions');
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Create New Quiz</h1>
      
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${activeStep >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
              1
            </div>
            <div className="ml-2 font-medium">Quiz Details</div>
          </div>
          <div className="h-1 w-16 bg-gray-200 mx-4">
            <div className={`h-full ${activeStep >= 2 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          </div>
          <div className="flex items-center">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${activeStep >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
              2
            </div>
            <div className="ml-2 font-medium">Questions</div>
          </div>
          <div className="h-1 w-16 bg-gray-200 mx-4">
            <div className={`h-full ${activeStep >= 3 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          </div>
          <div className="flex items-center">
            <div className={`rounded-full h-10 w-10 flex items-center justify-center ${activeStep >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
              3
            </div>
            <div className="ml-2 font-medium">Review & Publish</div>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {/* Step 1: Quiz Details */}
        {activeStep === 1 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Quiz Details</h2>
            
            <div className="grid grid-cols-1 gap-6">
              <Input
                label="Quiz Title"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter a descriptive title"
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quiz Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                  placeholder="Provide a detailed description of your quiz"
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
                    { value: 'Database', label: 'Database' },
                  ]}
                  required
                />
                
                <Select
                  label="Difficulty"
                  id="difficulty"
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  options={[
                    { value: 'Beginner', label: 'Beginner' },
                    { value: 'Intermediate', label: 'Intermediate' },
                    { value: 'Advanced', label: 'Advanced' },
                  ]}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Time Limit (minutes)"
                  id="timeLimit"
                  name="timeLimit"
                  type="number"
                  min="1"
                  max="180"
                  value={formData.timeLimit}
                  onChange={handleChange}
                  required
                />
                
                <Input
                  label="Passing Score (%)"
                  id="passingScore"
                  name="passingScore"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.passingScore}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="flex flex-col space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="showResults"
                    name="showResults"
                    checked={formData.showResults}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="showResults" className="ml-2 block text-sm text-gray-700">
                    Show results immediately after submission
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="randomizeQuestions"
                    name="randomizeQuestions"
                    checked={formData.randomizeQuestions}
                    onChange={handleCheckboxChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="randomizeQuestions" className="ml-2 block text-sm text-gray-700">
                    Randomize question order
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between">
              <Button 
                type="button" 
                variant="secondary" 
                onClick={generateAIQuestions}
                disabled={loading}
              >
                {loading ? 'Generating...' : 'Generate AI Questions'}
              </Button>
              
              <Button type="button" variant="primary" onClick={nextStep}>
                Next: Questions
              </Button>
            </div>
          </div>
        )}
        
        {/* Step 2: Questions */}
        {activeStep === 2 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Quiz Questions</h2>
            
            <div className="space-y-8">
              {formData.questions.map((question, questionIndex) => (
                <div key={questionIndex} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium">Question {questionIndex + 1}</h3>
                    <button
                      type="button"
                      onClick={() => removeQuestion(questionIndex)}
                      className="text-red-500 hover:text-red-700"
                      disabled={formData.questions.length <= 1}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Question Text
                      </label>
                      <textarea
                        value={question.text}
                        onChange={(e) => handleQuestionChange(questionIndex, 'text', e.target.value)}
                        rows="2"
                        className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                        placeholder="Enter your question"
                        required
                      ></textarea>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Question Type
                      </label>
                      <select
                        value={question.type}
                        onChange={(e) => handleQuestionChange(questionIndex, 'type', e.target.value)}
                        className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                        required
                      >
                        <option value="multiple_choice">Multiple Choice</option>
                        <option value="true_false">True/False</option>
                      </select>
                    </div>
                  </div>
                  
                  {question.type === 'true_false' ? (
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Answer
                      </label>
                      <div className="flex space-x-4">
                        <div className="flex items-center">
                          <input
                            type="radio"
                            id={`true-${questionIndex}`}
                            name={`correctAnswer-${questionIndex}`}
                            value="0"
                            checked={question.correctAnswer === 0}
                            onChange={(e) => handleCorrectAnswerChange(questionIndex, e.target.value)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                            required
                          />
                          <label htmlFor={`true-${questionIndex}`} className="ml-2 block text-sm text-gray-700">
                            True
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            type="radio"
                            id={`false-${questionIndex}`}
                            name={`correctAnswer-${questionIndex}`}
                            value="1"
                            checked={question.correctAnswer === 1}
                            onChange={(e) => handleCorrectAnswerChange(questionIndex, e.target.value)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                            required
                          />
                          <label htmlFor={`false-${questionIndex}`} className="ml-2 block text-sm text-gray-700">
                            False
                          </label>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Answer Options
                        </label>
                        <button
                          type="button"
                          onClick={() => addOption(questionIndex)}
                          className="text-primary-600 hover:text-primary-800 text-sm flex items-center"
                        >
                          <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          Add Option
                        </button>
                      </div>
                      
                      {question.options.map((option, optionIndex) => (
                        <div key={optionIndex} className="flex items-center mb-2">
                          <input
                            type="radio"
                            id={`option-${questionIndex}-${optionIndex}`}
                            name={`correctAnswer-${questionIndex}`}
                            value={optionIndex}
                            checked={question.correctAnswer === optionIndex}
                            onChange={(e) => handleCorrectAnswerChange(questionIndex, e.target.value)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                            required
                          />
                          <div className="ml-2 flex-grow flex items-center">
                            <Input
                              value={option}
                              onChange={(e) => handleOptionChange(questionIndex, optionIndex, e.target.value)}
                              placeholder={`Option ${optionIndex + 1}`}
                              className="flex-grow"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => removeOption(questionIndex, optionIndex)}
                              className="ml-2 text-red-500 hover:text-red-700"
                              disabled={question.options.length <= 2}
                            >
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Explanation (Optional)
                    </label>
                    <textarea
                      value={question.explanation}
                      onChange={(e) => handleQuestionChange(questionIndex, 'explanation', e.target.value)}
                      rows="2"
                      className="w-full rounded-md border border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
                      placeholder="Explain why this answer is correct (shown after quiz)"
                    ></textarea>
                  </div>
                </div>
              ))}
              
              <button
                type="button"
                onClick={addQuestion}
                className="text-primary-600 hover:text-primary-800 flex items-center"
              >
                <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add Question
              </button>
            </div>
            
            <div className="mt-8 flex justify-between">
              <Button type="button" variant="outline" onClick={prevStep}>
                Back: Quiz Details
              </Button>
              <Button type="button" variant="primary" onClick={nextStep}>
                Next: Review & Publish
              </Button>
            </div>
          </div>
        )}
        
        {/* Step 3: Review & Publish */}
        {activeStep === 3 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Review & Publish</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Quiz Overview</h3>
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
                      <p className="text-sm font-medium text-gray-500">Difficulty</p>
                      <p className="text-md">{formData.difficulty || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Time Limit</p>
                      <p className="text-md">{formData.timeLimit} minutes</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Passing Score</p>
                      <p className="text-md">{formData.passingScore}%</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Settings</p>
                      <p className="text-md">
                        {formData.showResults ? 'Show results immediately' : 'Hide results until completion'}, 
                        {formData.randomizeQuestions ? 'Randomize questions' : 'Fixed question order'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-500">Description</p>
                    <p className="text-md">{formData.description || 'Not provided'}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">Questions Summary</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500 mb-2">Total Questions: {formData.questions.length}</p>
                  <div className="space-y-2">
                    {formData.questions.map((question, index) => (
                      <div key={index} className="border-b border-gray-200 pb-2 last:border-b-0 last:pb-0">
                        <p className="font-medium">Question {index + 1}: {question.text}</p>
                        <p className="text-sm text-gray-600">
                          Type: {question.type === 'multiple_choice' ? 'Multiple Choice' : 'True/False'}, 
                          Options: {question.options.length}
                        </p>
                      </div>
                    ))}
                  </div>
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
                      Please review all information carefully before publishing. Once published, students can take this quiz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between">
              <Button type="button" variant="outline" onClick={prevStep}>
                Back: Questions
              </Button>
              <Button 
                type="submit" 
                variant="primary" 
                disabled={loading}
              >
                {loading ? 'Publishing...' : 'Publish Quiz'}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default QuizCreate;