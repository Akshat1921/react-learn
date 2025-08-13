import { useState, useEffect, useRef, useMemo, useReducer } from 'react'
import { useTheme } from '../context/ThemeContext'

// useReducer example
interface CounterState {
  count: number
  history: number[]
}

type CounterAction = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' }
  | { type: 'SET_VALUE'; payload: number }

const counterReducer = (state: CounterState, action: CounterAction): CounterState => {
  switch (action.type) {
    case 'INCREMENT':
      return {
        count: state.count + 1,
        history: [...state.history, state.count + 1]
      }
    case 'DECREMENT':
      return {
        count: state.count - 1,
        history: [...state.history, state.count - 1]
      }
    case 'RESET':
      return {
        count: 0,
        history: [0]
      }
    case 'SET_VALUE':
      return {
        count: action.payload,
        history: [...state.history, action.payload]
      }
    default:
      return state
  }
}

// useState Hook Demo
const UseStateDemo: React.FC = () => {
  const [count, setCount] = useState<number>(0)
  const [user, setUser] = useState<{name: string; email: string}>({
    name: '',
    email: ''
  })
  const [items, setItems] = useState<string[]>(['Apple', 'Banana'])
  
  const addItem = () => {
    const newItem = `Item ${items.length + 1}`
    setItems(prev => [...prev, newItem])
  }
  
  const removeItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        useState Hook
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Simple Counter: {count}
          </label>
          <div className="mt-1 space-x-2">
            <button
              onClick={() => setCount(c => c + 1)}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              +1
            </button>
            <button
              onClick={() => setCount(c => c - 1)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              -1
            </button>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Object State:
          </label>
          <div className="mt-1 space-y-2">
            <input
              type="text"
              placeholder="Name"
              value={user.name}
              onChange={(e) => setUser(prev => ({...prev, name: e.target.value}))}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
            />
            <input
              type="email"
              placeholder="Email"
              value={user.email}
              onChange={(e) => setUser(prev => ({...prev, email: e.target.value}))}
              className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
            />
            <p className="text-sm text-gray-600 dark:text-gray-300">
              User: {user.name} ({user.email})
            </p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Array State:
          </label>
          <div className="mt-1">
            <button
              onClick={addItem}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 mb-2"
            >
              Add Item
            </button>
            <div className="space-y-1">
              {items.map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                  <span className="text-gray-900 dark:text-white">{item}</span>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// useEffect Hook Demo
const UseEffectDemo: React.FC = () => {
  const [seconds, setSeconds] = useState<number>(0)
  const [data, setData] = useState<string>('')
  const [isRunning, setIsRunning] = useState<boolean>(false)
  
  // Effect 1: Timer (cleanup example)
  useEffect(() => {
    let interval: number | undefined
    
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(s => s + 1)
      }, 1000)
    }
    
    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [isRunning])
  
  // Effect 2: Document title update
  useEffect(() => {
    document.title = `Timer: ${seconds}s`
    
    return () => {
      document.title = 'React Learning Lab'
    }
  }, [seconds])
  
  // Effect 3: Data fetching simulation
  useEffect(() => {
    const fetchData = () => {
      setTimeout(() => {
        setData(`Data loaded at ${new Date().toLocaleTimeString()}`)
      }, 1000)
    }
    
    fetchData()
  }, []) // Empty dependency array - runs once
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        useEffect Hook
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Timer: {seconds} seconds
          </label>
          <div className="mt-1 space-x-2">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-3 py-1 rounded text-white ${
                isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {isRunning ? 'Stop' : 'Start'}
            </button>
            <button
              onClick={() => {
                setSeconds(0)
                setIsRunning(false)
              }}
              className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </div>
        
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Fetched Data: {data || 'Loading...'}
          </p>
        </div>
      </div>
    </div>
  )
}

// useRef Hook Demo
const UseRefDemo: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null)
  const countRef = useRef<number>(0)
  const [renderCount, setRenderCount] = useState<number>(0)
  
  const focusInput = () => {
    inputRef.current?.focus()
  }
  
  const incrementCount = () => {
    countRef.current += 1
    console.log('Ref count (no re-render):', countRef.current)
  }
  
  const forceRender = () => {
    setRenderCount(c => c + 1)
  }
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        useRef Hook
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            DOM Reference:
          </label>
          <div className="mt-1 space-x-2">
            <input
              ref={inputRef}
              type="text"
              placeholder="Click focus button to focus me"
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={focusInput}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Focus Input
            </button>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Persistent Value (check console):
          </label>
          <div className="mt-1 space-x-2">
            <button
              onClick={incrementCount}
              className="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600"
            >
              Increment Ref (No Re-render)
            </button>
            <button
              onClick={forceRender}
              className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"
            >
              Force Re-render ({renderCount})
            </button>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
            Ref value persists: {countRef.current}
          </p>
        </div>
      </div>
    </div>
  )
}

// useMemo Hook Demo
const UseMemoDemo: React.FC = () => {
  const [numbers, setNumbers] = useState<number[]>([1, 2, 3, 4, 5])
  const [filter, setFilter] = useState<number>(0)
  const [counter, setCounter] = useState<number>(0)
  
  // Expensive calculation - only runs when dependencies change
  const expensiveCalculation = useMemo(() => {
    console.log('Running expensive calculation...')
    
    const filtered = numbers.filter(num => num > filter)
    const sum = filtered.reduce((acc, num) => acc + num, 0)
    const average = filtered.length > 0 ? sum / filtered.length : 0
    
    return {
      filtered,
      sum,
      average: average.toFixed(2)
    }
  }, [numbers, filter])
  
  const addNumber = () => {
    const newNumber = Math.floor(Math.random() * 10) + 1
    setNumbers(prev => [...prev, newNumber])
  }
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        useMemo Hook
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Numbers: {numbers.join(', ')}
          </label>
          <button
            onClick={addNumber}
            className="mt-1 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Add Random Number
          </button>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Filter (show numbers greater than):
          </label>
          <input
            type="number"
            value={filter}
            onChange={(e) => setFilter(Number(e.target.value))}
            className="mt-1 block w-20 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white"
          />
        </div>
        
        <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Memoized Results:</strong>
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Filtered: {expensiveCalculation.filtered.join(', ')}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Sum: {expensiveCalculation.sum}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Average: {expensiveCalculation.average}
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Counter (doesn't trigger calculation): {counter}
          </p>
          <button
            onClick={() => setCounter(c => c + 1)}
            className="mt-1 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Increment Counter
          </button>
        </div>
      </div>
    </div>
  )
}

// useContext Hook Demo
const UseContextDemo: React.FC = () => {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        useContext Hook
      </h3>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Current theme: <strong>{theme}</strong>
        </p>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors"
        >
          Toggle Theme
        </button>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          This theme state is shared across the entire app using Context!
        </p>
      </div>
    </div>
  )
}

// useReducer Hook Demo
const UseReducerDemo: React.FC = () => {
  const initialState: CounterState = {
    count: 0,
    history: [0]
  }
  
  const [state, dispatch] = useReducer(counterReducer, initialState)
  
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        useReducer Hook
      </h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-lg font-medium text-gray-900 dark:text-white">
            Count: {state.count}
          </p>
        </div>
        
        <div className="space-x-2">
          <button
            onClick={() => dispatch({ type: 'INCREMENT' })}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
          >
            +
          </button>
          <button
            onClick={() => dispatch({ type: 'DECREMENT' })}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            -
          </button>
          <button
            onClick={() => dispatch({ type: 'RESET' })}
            className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Reset
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_VALUE', payload: 10 })}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Set to 10
          </button>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            History:
          </h4>
          <div className="flex flex-wrap gap-1 mt-1">
            {state.history.map((value, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Main Hooks Demo Component
export const HooksDemo: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-2">
          🎣 React Hooks Demonstrations:
        </h3>
        <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
          <li>• useState - Local state management</li>
          <li>• useEffect - Side effects and lifecycle</li>
          <li>• useRef - DOM references and persistent values</li>
          <li>• useMemo - Performance optimization</li>
          <li>• useContext - Global state sharing</li>
          <li>• useReducer - Complex state management</li>
        </ul>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <UseStateDemo />
        <UseEffectDemo />
        <UseRefDemo />
        <UseMemoDemo />
        <UseContextDemo />
        <UseReducerDemo />
      </div>
    </div>
  )
}
