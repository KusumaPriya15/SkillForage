import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useAuth } from '../../context/AuthContext';

const QuizAttempt = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  // Check if user is authenticated
  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="mb-4">You need to be logged in to take quizzes.</p>
        <Button variant="primary" onClick={() => navigate('/login')}>
          Log In
        </Button>
      </div>
    );
  }

  // Fetch quiz data
  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      setError(null);

      try {
        // In a real app, you would call your API
        // const response = await api.get(`/api/quizzes/${quizId}`);
        // setQuiz(response.data);
        
        // Mock quiz data
        setTimeout(() => {
          const mockQuiz = {
            id: quizId,
            title: 'React Fundamentals Quiz',
            description: 'Test your knowledge of React fundamentals and hooks.',
            category: 'Web Development',
            difficulty: 'Intermediate',
            timeLimit: 30, // minutes
            passingScore: 70,
            showResults: true,
            randomizeQuestions: true,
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
                correctAnswer: 1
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
                correctAnswer: 2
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
                correctAnswer: 1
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
                correctAnswer: 2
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
                correctAnswer: 2
              },
              {
                id: '6',
                text: 'React components must never directly mutate state.',
                type: 'true_false',
                options: ['True', 'False'],
                correctAnswer: 0
              },
              {
                id: '7',
                text: 'The useEffect hook runs after every render by default.',
                type: 'true_false',
                options: ['True', 'False'],
                correctAnswer: 0
              },
              {
                id: '8',
                text: 'Which of these is NOT a rule of React hooks?',
                type: 'multiple_choice',
                options: [
                  'Only call hooks at the top level',
                  'Only call hooks from React functions',
                  'Hooks must be named with the "use" prefix',
                  'Hooks can only be used in class components'
                ],
                correctAnswer: 3
              },
              {
                id: '9',
                text: 'What does the useMemo hook do?',
                type: 'multiple_choice',
                options: [
                  'Memoizes a component to prevent re-rendering',
                  'Memoizes a value to prevent recalculation on every render',
                  'Creates a mutable reference that persists across renders',
                  'Manages side effects in functional components'
                ],
                correctAnswer: 1
              },
              {
                id: '10',
                text: 'The useState hook can only be used with primitive values like strings and numbers.',
                type: 'true_false',
                options: ['True', 'False'],
                correctAnswer: 1
              }
            ]
          };
          
          // Randomize questions if enabled
          if (mockQuiz.randomizeQuestions) {
            mockQuiz.questions = [...mockQuiz.questions].sort(() => Math.random() - 0.5);
          }
          
          setQuiz(mockQuiz);
          setTimeLeft(mockQuiz.timeLimit * 60); // Convert minutes to seconds
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load quiz');
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId]);

  // Timer countdown
  useEffect(() => {
    if (!quiz || quizSubmitted || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, quizSubmitted, timeLeft]);

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    if (quizSubmitted) return;
    
    setLoading(true);
    setQuizSubmitted(true);

    try {
      // In a real app, you would call your API
      // const response = await api.post(`/api/quizzes/${quizId}/submit`, { answers });
      // setResults(response.data);
      
      // Calculate results
      const totalQuestions = quiz.questions.length;
      let correctAnswers = 0;
      
      quiz.questions.forEach(question => {
        if (answers[question.id] === question.correctAnswer) {
          correctAnswers++;
        }
      });
      
      const score = Math.round((correctAnswers / totalQuestions) * 100);
      const passed = score >= quiz.passingScore;
      
      const mockResults = {
        score,
        correctAnswers,
        totalQuestions,
        passed,
        timeTaken: quiz.timeLimit * 60 - timeLeft,
        answers: Object.keys(answers).map(questionId => {
          const question = quiz.questions.find(q => q.id === questionId);
          return {
            questionId,
            questionText: question.text,
            userAnswer: answers[questionId],
            correctAnswer: question.correctAnswer,
            isCorrect: answers[questionId] === question.correctAnswer
          };
        })
      };
      
      setTimeout(() => {
        setResults(mockResults);
        setLoading(false);
        
        // If quiz doesn't show results immediately, redirect to results page
        if (!quiz.showResults) {
          navigate(`/quizzes/results/${quizId}`, { state: { results: mockResults } });
        }
      }, 1500);
    } catch (err) {
      setError('Failed to submit quiz');
      setLoading(false);
      setQuizSubmitted(false);
    }
  };

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const calculateProgress = () => {
    const answeredCount = Object.keys(answers).length;
    return Math.round((answeredCount / quiz.questions.length) * 100);
  };

  if (loading && !quiz) {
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

  if (!quiz) return null;

  // Show results if quiz is submitted and showResults is enabled
  if (quizSubmitted && results && quiz.showResults) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{quiz.title} - Results</h1>
        <p className="text-gray-600 mb-8">You've completed the quiz!</p>
        
        <Card className="mb-8">
          <div className="text-center py-6">
            <div className="text-5xl font-bold mb-4">
              {results.score}%
            </div>
            <div className="text-xl mb-2">
              {results.passed ? (
                <span className="text-green-600">Passed</span>
              ) : (
                <span className="text-red-600">Failed</span>
              )}
            </div>
            <p className="text-gray-600">
              You answered {results.correctAnswers} out of {results.totalQuestions} questions correctly.
            </p>
            <p className="text-gray-600 mt-2">
              Time taken: {Math.floor(results.timeTaken / 60)} minutes {results.timeTaken % 60} seconds
            </p>
          </div>
        </Card>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Question Review</h2>
        
        <div className="space-y-6 mb-8">
          {quiz.questions.map((question, index) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <Card 
                key={question.id} 
                className={`border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}
              >
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-medium mb-2">Question {index + 1}</h3>
                    <div className={`px-2 py-1 rounded text-sm ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </div>
                  </div>
                  
                  <p className="mb-4">{question.text}</p>
                  
                  <div className="space-y-2 mb-4">
                    {question.options.map((option, optionIndex) => (
                      <div 
                        key={optionIndex} 
                        className={`p-3 rounded-lg border ${userAnswer === optionIndex && question.correctAnswer === optionIndex ? 'bg-green-100 border-green-500' : userAnswer === optionIndex ? 'bg-red-100 border-red-500' : question.correctAnswer === optionIndex ? 'bg-green-50 border-green-300' : 'border-gray-200'}`}
                      >
                        <div className="flex items-center">
                          <div className="mr-2">
                            {userAnswer === optionIndex && (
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
        
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => navigate('/quizzes')}>
            Back to Quizzes
          </Button>
          <Button variant="primary" onClick={() => navigate(`/quizzes/results/${quizId}`)}>
            View Detailed Results
          </Button>
        </div>
      </div>
    );
  }

  // Quiz taking interface
  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isAnswered = answers[currentQuestion.id] !== undefined;
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const progressPercentage = calculateProgress();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{quiz.title}</h1>
          <p className="text-gray-600">{quiz.category} • {quiz.difficulty}</p>
        </div>
        <div className="text-right">
          <div className={`text-xl font-bold ${timeLeft < 60 ? 'text-red-600 animate-pulse' : timeLeft < 300 ? 'text-orange-500' : 'text-gray-800'}`}>
            {formatTime(timeLeft)}
          </div>
          <p className="text-gray-600">Time Remaining</p>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div className="font-medium">Question {currentQuestionIndex + 1} of {quiz.questions.length}</div>
            <div className="text-sm text-gray-600">
              {Object.keys(answers).length} of {quiz.questions.length} answered
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
            <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
        
        <div className="p-6">
          <h2 className="text-xl font-medium mb-6">{currentQuestion.text}</h2>
          
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-lg border ${answers[currentQuestion.id] === index ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'} cursor-pointer transition-colors`}
                onClick={() => handleAnswerSelect(currentQuestion.id, index)}
              >
                <div className="flex items-center">
                  <div className={`h-5 w-5 rounded-full border ${answers[currentQuestion.id] === index ? 'border-primary-500 bg-primary-500' : 'border-gray-400'} mr-3 flex items-center justify-center`}>
                    {answers[currentQuestion.id] === index && (
                      <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={handlePrevQuestion}
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </Button>
        
        <div className="flex space-x-3">
          {isLastQuestion ? (
            <Button 
              variant="primary" 
              onClick={handleSubmitQuiz}
              disabled={loading || Object.keys(answers).length < quiz.questions.length}
            >
              {loading ? 'Submitting...' : 'Submit Quiz'}
            </Button>
          ) : (
            <Button 
              variant="primary" 
              onClick={handleNextQuestion}
              disabled={!isAnswered}
            >
              Next
            </Button>
          )}
        </div>
      </div>
      
      {/* Question Navigation */}
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-3">Question Navigation</h3>
        <div className="flex flex-wrap gap-2">
          {quiz.questions.map((question, index) => (
            <button
              key={question.id}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`h-10 w-10 rounded-full flex items-center justify-center font-medium ${currentQuestionIndex === index ? 'bg-primary-600 text-white' : answers[question.id] !== undefined ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-gray-100 text-gray-800 border border-gray-300'}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
      
      {/* Submit Quiz Button */}
      {Object.keys(answers).length === quiz.questions.length && (
        <div className="mt-8 text-center">
          <Button 
            variant="primary" 
            size="lg" 
            onClick={handleSubmitQuiz}
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Quiz'}
          </Button>
          <p className="text-sm text-gray-600 mt-2">
            You've answered all questions. Review your answers or submit your quiz.
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizAttempt;