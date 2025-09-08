import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useAuth } from '../../context/AuthContext';

const QuizResults = () => {
  const { quizId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const [quiz, setQuiz] = useState(null);

  // Check if user is authenticated
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="mb-4">You need to be logged in to view quiz results.</p>
        <Button variant="primary" onClick={() => navigate('/login')}>
          Log In
        </Button>
      </div>
    );
  }

  // Use results from location state if available (coming from quiz attempt)
  useEffect(() => {
    if (location.state?.results) {
      setResults(location.state.results);
      setLoading(false);
    } else {
      fetchResults();
    }
  }, [quizId, location.state]);

  // Fetch results if not available in location state
  const fetchResults = async () => {
    setLoading(true);
    setError(null);

    try {
      // In a real app, you would call your API
      // const response = await api.get(`/api/quizzes/${quizId}/results`);
      // setResults(response.data.results);
      // setQuiz(response.data.quiz);
      
      // Mock data
      setTimeout(() => {
        const mockQuiz = {
          id: quizId,
          title: 'React Fundamentals Quiz',
          description: 'Test your knowledge of React fundamentals and hooks.',
          category: 'Web Development',
          difficulty: 'Intermediate',
          timeLimit: 30,
          passingScore: 70,
          questions: [
            {
              id: '1',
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
              id: '2',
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
              id: '3',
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
              id: '4',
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
              id: '5',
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
          ]
        };
        
        const mockResults = {
          score: 80,
          correctAnswers: 4,
          totalQuestions: 5,
          passed: true,
          timeTaken: 720, // seconds
          completedAt: new Date().toISOString(),
          answers: [
            {
              questionId: '1',
              questionText: 'What is the primary purpose of React hooks?',
              userAnswer: 1,
              correctAnswer: 1,
              isCorrect: true
            },
            {
              questionId: '2',
              questionText: 'Which hook would you use to perform side effects in a functional component?',
              userAnswer: 2,
              correctAnswer: 2,
              isCorrect: true
            },
            {
              questionId: '3',
              questionText: 'What is the correct way to update state that depends on the previous state?',
              userAnswer: 1,
              correctAnswer: 1,
              isCorrect: true
            },
            {
              questionId: '4',
              questionText: 'What is the purpose of the useContext hook?',
              userAnswer: 1,
              correctAnswer: 2,
              isCorrect: false
            },
            {
              questionId: '5',
              questionText: 'Which of the following is NOT a built-in React hook?',
              userAnswer: 2,
              correctAnswer: 2,
              isCorrect: true
            }
          ]
        };
        
        setQuiz(mockQuiz);
        setResults(mockResults);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to load quiz results');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-8"></div>
          <div className="h-64 bg-gray-200 rounded mb-4"></div>
          <div className="h-12 bg-gray-200 rounded w-1/4 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
        <p className="mb-4">{error}</p>
        <Button variant="primary" onClick={() => navigate('/quizzes')}>
          Back to Quizzes
        </Button>
      </div>
    );
  }

  if (!results) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        {quiz?.title || 'Quiz'} - Results
      </h1>
      <p className="text-gray-600 mb-8">
        Completed on {new Date(results.completedAt).toLocaleDateString()} at {new Date(results.completedAt).toLocaleTimeString()}
      </p>
      
      {/* Score Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="text-center py-6">
          <h2 className="text-lg font-medium text-gray-600 mb-2">Score</h2>
          <div className="text-5xl font-bold text-gray-800">{results.score}%</div>
          <div className="mt-2">
            {results.passed ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
                Passed
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-red-100 text-red-800">
                Failed
              </span>
            )}
          </div>
        </Card>
        
        <Card className="text-center py-6">
          <h2 className="text-lg font-medium text-gray-600 mb-2">Accuracy</h2>
          <div className="text-5xl font-bold text-gray-800">
            {results.correctAnswers}/{results.totalQuestions}
          </div>
          <div className="mt-2 text-gray-600">
            Questions Answered Correctly
          </div>
        </Card>
        
        <Card className="text-center py-6">
          <h2 className="text-lg font-medium text-gray-600 mb-2">Time Taken</h2>
          <div className="text-5xl font-bold text-gray-800">
            {Math.floor(results.timeTaken / 60)}:{(results.timeTaken % 60).toString().padStart(2, '0')}
          </div>
          <div className="mt-2 text-gray-600">
            Minutes
          </div>
        </Card>
      </div>
      
      {/* Performance Analysis */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Performance Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <h3 className="text-lg font-medium mb-4">Score Breakdown</h3>
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                  Correct
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold inline-block text-green-600">
                  {Math.round((results.correctAnswers / results.totalQuestions) * 100)}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-green-200">
              <div style={{ width: `${(results.correctAnswers / results.totalQuestions) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500"></div>
            </div>
            
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-red-600 bg-red-200">
                  Incorrect
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold inline-block text-red-600">
                  {Math.round(((results.totalQuestions - results.correctAnswers) / results.totalQuestions) * 100)}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-red-200">
              <div style={{ width: `${((results.totalQuestions - results.correctAnswers) / results.totalQuestions) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-500"></div>
            </div>
          </div>
        </Card>
        
        <Card>
          <h3 className="text-lg font-medium mb-4">Time Efficiency</h3>
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">
                {Math.round(results.timeTaken / results.totalQuestions)} sec
              </div>
              <p className="text-gray-600">Average time per question</p>
              
              {results.timeTaken / results.totalQuestions < 30 ? (
                <div className="mt-4 text-green-600">
                  <svg className="h-6 w-6 inline-block mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Good time management
                </div>
              ) : (
                <div className="mt-4 text-yellow-600">
                  <svg className="h-6 w-6 inline-block mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Consider practicing for faster responses
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
      
      {/* Question Review */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Question Review</h2>
      <div className="space-y-6 mb-8">
        {results.answers.map((answer, index) => {
          const question = quiz?.questions.find(q => q.id === answer.questionId) || {
            options: [],
            explanation: ''
          };
          
          return (
            <Card 
              key={answer.questionId} 
              className={`border-l-4 ${answer.isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}
            >
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-medium mb-2">Question {index + 1}</h3>
                  <div className={`px-2 py-1 rounded text-sm ${answer.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {answer.isCorrect ? 'Correct' : 'Incorrect'}
                  </div>
                </div>
                
                <p className="mb-4">{answer.questionText}</p>
                
                <div className="space-y-2 mb-4">
                  {question.options.map((option, optionIndex) => (
                    <div 
                      key={optionIndex} 
                      className={`p-3 rounded-lg border ${answer.userAnswer === optionIndex && answer.correctAnswer === optionIndex ? 'bg-green-100 border-green-500' : answer.userAnswer === optionIndex ? 'bg-red-100 border-red-500' : answer.correctAnswer === optionIndex ? 'bg-green-50 border-green-300' : 'border-gray-200'}`}
                    >
                      <div className="flex items-center">
                        <div className="mr-2">
                          {answer.userAnswer === optionIndex && (
                            <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                        </div>
                        <span>{option}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {question.explanation && (
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-800 mb-1">Explanation:</p>
                    <p className="text-sm text-blue-700">{question.explanation}</p>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Recommendations */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Recommendations</h2>
      <Card className="mb-8">
        <div className="p-4">
          <div className="space-y-4">
            {results.score < 70 && (
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">Review Core Concepts</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>Consider reviewing the fundamental concepts covered in this quiz. Focus on areas where you answered incorrectly.</p>
                  </div>
                </div>
              </div>
            )}
            
            {results.correctAnswers < results.totalQuestions && (
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Practice Makes Perfect</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <p>Try taking similar quizzes to reinforce your knowledge and improve your understanding of the topics you missed.</p>
                  </div>
                </div>
              </div>
            )}
            
            {results.score >= 70 && (
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-800">Great Job!</h3>
                  <div className="mt-2 text-sm text-green-700">
                    <p>You've demonstrated a good understanding of the material. Consider exploring more advanced topics to further enhance your knowledge.</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-purple-800">Recommended Courses</h3>
                <div className="mt-2 text-sm text-purple-700">
                  <p>Based on your performance, you might benefit from these courses:</p>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>Advanced React Patterns</li>
                    <li>State Management in React</li>
                    <li>React Performance Optimization</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
      
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-between">
        <Button variant="outline" onClick={() => navigate('/quizzes')}>
          Back to Quizzes
        </Button>
        
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => navigate(`/quizzes/${quizId}/attempt`)}>
            Retake Quiz
          </Button>
          
          <Button variant="primary" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;