import { NavLink } from 'react-router-dom';

const Sidebar = ({ userRole }) => {
  // Define navigation items based on user role
  const getNavItems = () => {
    const commonItems = [
      { to: '/courses', label: 'Courses', icon: '📚' },
      { to: '/profile', label: 'Profile', icon: '👤' },
      { to: '/settings', label: 'Settings', icon: '⚙️' },
    ];

    const roleSpecificItems = {
      'STUDENT': [
        { to: '/dashboard/student', label: 'Dashboard', icon: '🏠' },
        { to: '/quizzes', label: 'Quizzes', icon: '📝' },
        { to: '/analytics', label: 'My Progress', icon: '📊' },
      ],
      'INSTRUCTOR': [
        { to: '/dashboard/instructor', label: 'Dashboard', icon: '🏠' },
        { to: '/courses/create', label: 'Create Course', icon: '➕' },
        { to: '/quizzes/create', label: 'Create Quiz', icon: '🤖' },
        { to: '/analytics', label: 'Analytics', icon: '📊' },
      ],
      'ADMIN': [
        { to: '/dashboard/admin', label: 'Dashboard', icon: '🏠' },
        { to: '/courses/create', label: 'Create Course', icon: '➕' },
        { to: '/quizzes/create', label: 'Create Quiz', icon: '🤖' },
        { to: '/analytics', label: 'Analytics', icon: '📊' },
      ],
    };

    return [...(roleSpecificItems[userRole] || []), ...commonItems];
  };

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 pt-16 hidden md:block">
      <div className="overflow-y-auto py-4 px-3 h-full">
        <ul className="space-y-2">
          {getNavItems().map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center p-2 text-base font-normal rounded-lg ${
                    isActive
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-900 hover:bg-gray-100'
                  }`
                }
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;