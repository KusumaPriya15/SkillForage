import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import { useAuth } from '../../context/AuthContext';

const QuizList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [quizzes, setQuizzes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        // In a real app, you would call your API
        // const response = await api.get('/api/quizzes');
        // setQuizzes(response.data);
        
        // Mock data fetch
        setTimeout(() => {
          setQuizzes([
            {
              id: 1,
              title: 'JavaScript Fundamentals',
              description: 'Test your knowledge of JavaScript basics including variables, functions, and control flow.',
              category: 'Web Development',
              difficulty: 'Beginner',
              questionCount: 15,
              timeLimit: 20,
              createdBy: 'John Doe',
              createdAt: '2023-05-15',
              attempts: 245
            },
            {
              id: 2,
              title: 'React Hooks Deep Dive',
              description: 'Advanced quiz on React hooks including useState, useEffect, useContext, and custom hooks.',
              category: 'Web Development',
              difficulty: 'Advanced',
              questionCount: 20,
              timeLimit: 30,
              createdBy: 'Jane Smith',
              createdAt: '2023-06-22',
              attempts: 178
            },
            {
              id: 3,
              title: 'Python Data Structures',
              description: 'Test your understanding of Python data structures including lists, dictionaries, sets, and tuples.',
              category: 'Data Science',
              difficulty: 'Intermediate',
              questionCount: 18,
              timeLimit: 25,
              createdBy: 'Alex Johnson',
              createdAt: '2023-07-10',
              attempts: 312
            },
            {
              id: 4,
              title: 'Machine Learning Basics',
              description: 'Quiz covering fundamental concepts in machine learning including algorithms, models, and evaluation metrics.',
              category: 'Machine Learning',
              difficulty: 'Intermediate',
              questionCount: 25,
              timeLimit: 40,
              createdBy: 'Sarah Williams',
              createdAt: '2023-08-05',
              attempts: 156
            },
            {
              id: 5,
              title: 'SQL Mastery',
              description: 'Comprehensive quiz on SQL queries, joins, indexes, and database optimization techniques.',
              category: 'Database',
              difficulty: 'Advanced',
              questionCount: 22,
              timeLimit: 35,
              createdBy: 'Michael Brown',
              createdAt: '2023-09-18',
              attempts: 203
            }
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        console.error('Failed to fetch quizzes:', err);
        setLoading(false);
      }
    };
    
    fetchQuizzes();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryFilter = (e) => {
    setFilterCategory(e.target.value);
  };

  const handleDifficultyFilter = (e) => {
    setFilterDifficulty(e.target.value);
  };

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          quiz.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === '' || quiz.category === filterCategory;
    const matchesDifficulty = filterDifficulty === '' || quiz.difficulty === filterDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const categories = [...new Set(quizzes.map(quiz => quiz.category))];
  const difficulties = [...new Set(quizzes.map(quiz => quiz.difficulty))];

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading quizzes...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Quizzes</h1>
          <p className="text-gray-600 mt-2">Test your knowledge and skills with our interactive quizzes</p>
        </div>
        
        {(user?.role === 'instructor' || user?.role === 'admin') && (
          <Button 
            variant="primary" 
            onClick={() => navigate('/quizzes/create')}
            className="mt-4 md:mt-0"
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Create Quiz
          </Button>
        )}
      </div>
      
      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Search quizzes..."
            value={searchTerm}
            onChange={handleSearch}
            icon={
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />
          
          <Select
            value={filterCategory}
            onChange={handleCategoryFilter}
            options={[
              { value: '', label: 'All Categories' },
              ...categories.map(category => ({ value: category, label: category }))
            ]}
          />
          
          <Select
            value={filterDifficulty}
            onChange={handleDifficultyFilter}
            options={[
              { value: '', label: 'All Difficulties' },
              ...difficulties.map(difficulty => ({ value: difficulty, label: difficulty }))
            ]}
          />
        </div>
      </div>
      
      {/* Quiz List */}
      {filteredQuizzes.length === 0 ? (
        <div className="text-center py-12">
          <svg className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900">No quizzes found</h3>
          <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredQuizzes.map(quiz => (
            <Card 
              key={quiz.id} 
              className="h-full flex flex-col"
              hoverable
              bordered
            >
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-semibold text-gray-800">{quiz.title}</h2>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    quiz.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                    quiz.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{quiz.description}</p>
                
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-gray-600">{quiz.questionCount} questions</span>
                  </div>
                  
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-gray-600">{quiz.timeLimit} minutes</span>
                  </div>
                  
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    <span className="text-sm text-gray-600">{quiz.category}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <svg className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-sm text-gray-600">{quiz.attempts} attempts</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Created by {quiz.createdBy}</span>
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => navigate(`/quizzes/${quiz.id}/attempt`)}
                  >
                    Start Quiz
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizList;