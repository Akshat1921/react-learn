import { useState } from 'react'

// Example of different prop types
interface UserCardProps {
  name: string
  age?: number
  isOnline: boolean
  hobbies: string[]
  onUpdate: (name: string) => void
}

// Functional Component with Props
const UserCard: React.FC<UserCardProps> = ({ 
  name, 
  age, 
  isOnline, 
  hobbies, 
  onUpdate 
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {name}
      </h3>
      {age && (
        <p className="text-gray-600 dark:text-gray-300">Age: {age}</p>
      )}
      <div className="flex items-center space-x-2 mt-2">
        <span 
          className={`w-3 h-3 rounded-full ${
            isOnline ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        <span className="text-sm text-gray-600 dark:text-gray-300">
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>
      <div className="mt-3">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Hobbies:
        </h4>
        <div className="flex flex-wrap gap-1 mt-1">
          {hobbies.map((hobby, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
            >
              {hobby}
            </span>
          ))}
        </div>
      </div>
      <button
        onClick={() => onUpdate(`${name} (Updated)`)}
        className="mt-3 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
      >
        Update Name
      </button>
    </div>
  )
}

// Component demonstrating State vs Props
const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0)
  const [message, setMessage] = useState<string>('')
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        State Management Example
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Count (State): {count}
          </label>
          <div className="mt-1 space-x-2">
            <button
              onClick={() => setCount(c => c + 1)}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              +
            </button>
            <button
              onClick={() => setCount(c => c - 1)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              -
            </button>
            <button
              onClick={() => setCount(0)}
              className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Message (State):
          </label>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {message && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              You typed: "{message}"
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

// Main Components Demo
export const ComponentsDemo: React.FC = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      age: 25,
      isOnline: true,
      hobbies: ['Reading', 'Gaming', 'Cooking']
    },
    {
      id: 2,
      name: 'Jane Smith',
      isOnline: false,
      hobbies: ['Photography', 'Travel']
    }
  ])
  
  const handleUserUpdate = (userId: number, newName: string) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId ? { ...user, name: newName } : user
      )
    )
  }
  
  return (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
          📚 Concepts Demonstrated:
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li>• Functional Components with TypeScript</li>
          <li>• Props with interfaces and optional properties</li>
          <li>• State management with useState</li>
          <li>• Event handling</li>
          <li>• Conditional rendering</li>
          <li>• TSX syntax and expressions</li>
        </ul>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200">
            User Cards (Props Demo)
          </h4>
          {users.map(user => (
            <UserCard
              key={user.id}
              name={user.name}
              age={user.age}
              isOnline={user.isOnline}
              hobbies={user.hobbies}
              onUpdate={(newName) => handleUserUpdate(user.id, newName)}
            />
          ))}
        </div>
        
        <div>
          <h4 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-4">
            Counter (State Demo)
          </h4>
          <Counter />
        </div>
      </div>
    </div>
  )
}
