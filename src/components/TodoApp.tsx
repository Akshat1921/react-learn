import { useState, useReducer } from 'react'

// Types for our Todo application
interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: Date
}

// Actions for useReducer
type TodoAction = 
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: number }
  | { type: 'DELETE_TODO'; payload: number }
  | { type: 'EDIT_TODO'; payload: { id: number; text: string } }
  | { type: 'CLEAR_COMPLETED' }

// Reducer function
const todoReducer = (todos: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case 'ADD_TODO':
      return [
        ...todos,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
          createdAt: new Date()
        }
      ]
    case 'TOGGLE_TODO':
      return todos.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    case 'DELETE_TODO':
      return todos.filter(todo => todo.id !== action.payload)
    case 'EDIT_TODO':
      return todos.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      )
    case 'CLEAR_COMPLETED':
      return todos.filter(todo => !todo.completed)
    default:
      return todos
  }
}

// Filter types
type FilterType = 'all' | 'active' | 'completed'

// Individual Todo Item Component
interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, text: string) => void
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  
  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText.trim())
      setIsEditing(false)
    }
  }
  
  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }
  
  return (
    <div className={`flex items-center space-x-3 p-3 border rounded-lg ${
      todo.completed 
        ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700' 
        : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600'
    }`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
      />
      
      {isEditing ? (
        <div className="flex-1 flex space-x-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSave}
            autoFocus
            className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
          />
          <button
            onClick={handleSave}
            className="px-2 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            className="px-2 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 ${
              todo.completed 
                ? 'line-through text-gray-500 dark:text-gray-400' 
                : 'text-gray-900 dark:text-white'
            }`}
          >
            {todo.text}
          </span>
          <span className="text-xs text-gray-400">
            {todo.createdAt.toLocaleTimeString()}
          </span>
          <button
            onClick={() => setIsEditing(true)}
            className="px-2 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="px-2 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
          >
            Delete
          </button>
        </>
      )}
    </div>
  )
}

// Main Todo App Component
export const TodoApp: React.FC = () => {
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState<FilterType>('all')
  
  // Add new todo
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTodo.trim()) {
      dispatch({ type: 'ADD_TODO', payload: newTodo.trim() })
      setNewTodo('')
    }
  }
  
  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed
      case 'completed':
        return todo.completed
      default:
        return true
    }
  })
  
  // Statistics
  const totalTodos = todos.length
  const completedTodos = todos.filter(todo => todo.completed).length
  const activeTodos = totalTodos - completedTodos
  
  return (
    <div className="w-full space-y-6">
      {/* Information Panel */}
      <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-2">
          🚀 Todo App - Combining All Concepts:
        </h3>
        <ul className="text-sm text-purple-800 dark:text-purple-200 space-y-1">
          <li>• useState for form input and edit state</li>
          <li>• useReducer for complex todo state management</li>
          <li>• TypeScript interfaces for type safety</li>
          <li>• Event handling (forms, clicks, keyboard)</li>
          <li>• Conditional rendering and list rendering</li>
          <li>• Component composition (TodoItem component)</li>
          <li>• Props passing and event callbacks</li>
        </ul>
      </div>
      
      {/* Add Todo Form */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <form onSubmit={handleAddTodo} className="flex space-x-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add Todo
          </button>
        </form>
      </div>
      
      {/* Statistics */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-300">
          <span>Total: {totalTodos}</span>
          <span>Active: {activeTodos}</span>
          <span>Completed: {completedTodos}</span>
        </div>
      </div>
      
      {/* Filter Buttons */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <div className="flex space-x-2">
          {(['all', 'active', 'completed'] as FilterType[]).map(filterType => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-3 py-1 rounded-md text-sm capitalize ${
                filter === filterType
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {filterType}
            </button>
          ))}
          {completedTodos > 0 && (
            <button
              onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
              className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 text-sm"
            >
              Clear Completed
            </button>
          )}
        </div>
      </div>
      
      {/* Todo List */}
      <div className="space-y-2">
        {filteredTodos.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-500 dark:text-gray-400">
              {filter === 'all' 
                ? 'No todos yet. Add one above!' 
                : `No ${filter} todos.`}
            </p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={(id) => dispatch({ type: 'TOGGLE_TODO', payload: id })}
              onDelete={(id) => dispatch({ type: 'DELETE_TODO', payload: id })}
              onEdit={(id, text) => dispatch({ type: 'EDIT_TODO', payload: { id, text } })}
            />
          ))
        )}
      </div>
    </div>
  )
}
