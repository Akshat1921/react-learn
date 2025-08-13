# Day 1: React TypeScript Fundamentals & Hooks

## Table of Contents
1. [React Components](#react-components)
2. [React Hooks](#react-hooks)
3. [Practical Examples](#practical-examples)
4. [Mini Projects](#mini-projects)

---

## React Components

### 1. Functional Components

Functional components are the modern way to write React components. They're simpler than class components and work great with hooks.

**Basic Syntax:**
```typescript
// Basic functional component
function Welcome() {
  return <h1>Hello, World!</h1>;
}

// Arrow function syntax (preferred)
const Welcome = () => {
  return <h1>Hello, World!</h1>;
};

// With TypeScript typing
const Welcome: React.FC = () => {
  return <h1>Hello, World!</h1>;
};
```

**Key Points:**
- Always return JSX
- Component names must start with a capital letter
- Use TypeScript for better type safety

### 2. TSX (TypeScript JSX)

TSX is TypeScript's version of JSX. It provides type safety for your React components.

**TSX Rules:**
```typescript
// ✅ Correct TSX
const MyComponent = () => {
  const message = "Hello";
  const isVisible = true;
  
  return (
    <div>
      <h1>{message}</h1>
      {isVisible && <p>This is visible</p>}
      <button onClick={() => console.log('Clicked!')}>
        Click me
      </button>
    </div>
  );
};

// ❌ Common mistakes
const WrongComponent = () => {
  return (
    <div>
      <!-- HTML comments don't work -->
      <h1>class is not allowed</h1> {/* Use className */}
      <input for="name"> {/* Use htmlFor */}
    </div>
  );
};
```

**TSX vs JSX Differences:**
- Use `className` instead of `class`
- Use `htmlFor` instead of `for`
- Self-closing tags must end with `/>`
- Expressions go inside `{}`

### 3. Props vs State

**Props (Properties):**
- Data passed from parent to child
- Read-only (immutable)
- Used for component communication

```typescript
// Define prop types with interface
interface GreetingProps {
  name: string;
  age?: number; // Optional prop
  isOnline: boolean;
}

const Greeting: React.FC<GreetingProps> = ({ name, age, isOnline }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age && <p>You are {age} years old</p>}
      <span className={`status ${isOnline ? 'online' : 'offline'}`}>
        {isOnline ? 'Online' : 'Offline'}
      </span>
    </div>
  );
};

// Usage
const App = () => {
  return (
    <Greeting 
      name="John" 
      age={25} 
      isOnline={true} 
    />
  );
};
```

**State:**
- Component's internal data
- Mutable (can be changed)
- Triggers re-renders when updated

```typescript
import { useState } from 'react';

const Counter = () => {
  // State declaration with TypeScript
  const [count, setCount] = useState<number>(0);
  const [message, setMessage] = useState<string>('');
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <input 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
      />
    </div>
  );
};
```

### 4. Component Lifecycle

Functional components use hooks to handle lifecycle events:

```typescript
import { useState, useEffect } from 'react';

const LifecycleExample = () => {
  const [data, setData] = useState<string | null>(null);
  
  // Component Mount (like componentDidMount)
  useEffect(() => {
    console.log('Component mounted');
    fetchData();
  }, []); // Empty dependency array = run once on mount
  
  // Component Update (like componentDidUpdate)
  useEffect(() => {
    console.log('Data changed:', data);
  }, [data]); // Runs when 'data' changes
  
  // Component Unmount (like componentWillUnmount)
  useEffect(() => {
    return () => {
      console.log('Component will unmount - cleanup here');
    };
  }, []);
  
  const fetchData = async () => {
    // Simulate API call
    setTimeout(() => {
      setData('Fetched data');
    }, 1000);
  };
  
  return (
    <div>
      <h2>Lifecycle Example</h2>
      <p>Data: {data || 'Loading...'}</p>
    </div>
  );
};
```

---

## React Hooks

### 1. Hooks Introduction

Hooks are functions that let you use state and other React features in functional components.

**Rules of Hooks:**
1. Only call hooks at the top level
2. Only call hooks from React functions
3. Hook names always start with "use"

```typescript
// ✅ Correct
const MyComponent = () => {
  const [state, setState] = useState(0);
  
  useEffect(() => {
    // Effect logic
  }, []);
  
  return <div>{state}</div>;
};

// ❌ Wrong - hooks in conditions
const WrongComponent = () => {
  if (someCondition) {
    const [state, setState] = useState(0); // Don't do this!
  }
  
  return <div>Content</div>;
};
```

### 2. useState Hook

Manages local component state.

```typescript
import { useState } from 'react';

// Basic usage
const [count, setCount] = useState<number>(0);
const [name, setName] = useState<string>('');
const [isVisible, setIsVisible] = useState<boolean>(false);

// Object state
interface User {
  id: number;
  name: string;
  email: string;
}

const [user, setUser] = useState<User>({
  id: 1,
  name: 'John',
  email: 'john@example.com'
});

// Update object state
const updateUser = () => {
  setUser(prev => ({
    ...prev,
    name: 'Jane'
  }));
};

// Array state
const [items, setItems] = useState<string[]>([]);

const addItem = (item: string) => {
  setItems(prev => [...prev, item]);
};
```

### 3. useEffect Hook

Handles side effects (API calls, subscriptions, manual DOM changes).

```typescript
import { useEffect, useState } from 'react';

const EffectExamples = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);
  
  // 1. Run on every render
  useEffect(() => {
    console.log('Runs on every render');
  });
  
  // 2. Run once on mount
  useEffect(() => {
    console.log('Runs once on mount');
    fetchData();
  }, []);
  
  // 3. Run when specific values change
  useEffect(() => {
    console.log('Count changed:', count);
    document.title = `Count: ${count}`;
  }, [count]);
  
  // 4. Cleanup function
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Timer tick');
    }, 1000);
    
    // Cleanup function
    return () => {
      clearInterval(timer);
    };
  }, []);
  
  const fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  
  return (
    <div>
      <h2>useEffect Examples</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
};
```

### 4. useRef Hook

Creates a mutable reference that persists across renders.

```typescript
import { useRef, useEffect } from 'react';

const RefExamples = () => {
  // DOM reference
  const inputRef = useRef<HTMLInputElement>(null);
  const divRef = useRef<HTMLDivElement>(null);
  
  // Persistent value (doesn't trigger re-render)
  const countRef = useRef<number>(0);
  
  useEffect(() => {
    // Focus input on mount
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  
  const focusInput = () => {
    inputRef.current?.focus();
  };
  
  const scrollToDiv = () => {
    divRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const incrementCount = () => {
    countRef.current += 1;
    console.log('Count (no re-render):', countRef.current);
  };
  
  return (
    <div>
      <input 
        ref={inputRef}
        placeholder="This will be focused"
      />
      <button onClick={focusInput}>Focus Input</button>
      <button onClick={incrementCount}>Increment Ref</button>
      
      <div style={{ height: '1000px' }}>Scroll down...</div>
      
      <div ref={divRef}>
        <h3>Target div</h3>
        <button onClick={scrollToDiv}>Scroll to me</button>
      </div>
    </div>
  );
};
```

### 5. useMemo Hook

Memoizes expensive calculations to avoid unnecessary re-computations.

```typescript
import { useMemo, useState } from 'react';

interface Item {
  id: number;
  name: string;
  price: number;
}

const MemoExample = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: 'Apple', price: 1.5 },
    { id: 2, name: 'Banana', price: 0.8 },
    { id: 3, name: 'Orange', price: 2.0 }
  ]);
  const [filter, setFilter] = useState('');
  
  // Expensive calculation - only runs when dependencies change
  const expensiveCalculation = useMemo(() => {
    console.log('Running expensive calculation...');
    
    const filtered = items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
    
    const total = filtered.reduce((sum, item) => sum + item.price, 0);
    
    return {
      filteredItems: filtered,
      total: total.toFixed(2)
    };
  }, [items, filter]); // Only recalculate when items or filter changes
  
  return (
    <div>
      <h2>useMemo Example</h2>
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter items..."
      />
      
      <div>
        <h3>Filtered Items:</h3>
        {expensiveCalculation.filteredItems.map(item => (
          <div key={item.id}>
            {item.name} - ${item.price}
          </div>
        ))}
        <p><strong>Total: ${expensiveCalculation.total}</strong></p>
      </div>
    </div>
  );
};
```

### 6. useContext Hook

Shares data across components without prop drilling.

```typescript
import { createContext, useContext, useState, ReactNode } from 'react';

// 1. Create context with TypeScript
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2. Context Provider
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom hook for using context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

// 4. Component using context
const ThemedButton = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className={`p-2 rounded ${
        theme === 'light' 
          ? 'bg-gray-200 text-black' 
          : 'bg-gray-800 text-white'
      }`}
    >
      Current theme: {theme}
    </button>
  );
};

// 5. App with provider
const App = () => {
  return (
    <ThemeProvider>
      <div className="p-4">
        <h1>Theme Example</h1>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
};
```

### 7. useReducer Hook

Manages complex state logic with actions and reducers.

```typescript
import { useReducer } from 'react';

// 1. Define state and action types
interface CounterState {
  count: number;
  history: number[];
}

type CounterAction = 
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' }
  | { type: 'SET_VALUE'; payload: number };

// 2. Reducer function
const counterReducer = (state: CounterState, action: CounterAction): CounterState => {
  switch (action.type) {
    case 'INCREMENT':
      return {
        count: state.count + 1,
        history: [...state.history, state.count + 1]
      };
    case 'DECREMENT':
      return {
        count: state.count - 1,
        history: [...state.history, state.count - 1]
      };
    case 'RESET':
      return {
        count: 0,
        history: [0]
      };
    case 'SET_VALUE':
      return {
        count: action.payload,
        history: [...state.history, action.payload]
      };
    default:
      return state;
  }
};

// 3. Component using useReducer
const ReducerExample = () => {
  const initialState: CounterState = {
    count: 0,
    history: [0]
  };
  
  const [state, dispatch] = useReducer(counterReducer, initialState);
  
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useReducer Example</h2>
      <div className="text-xl">Count: {state.count}</div>
      
      <div className="space-x-2">
        <button 
          onClick={() => dispatch({ type: 'INCREMENT' })}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          +
        </button>
        <button 
          onClick={() => dispatch({ type: 'DECREMENT' })}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          -
        </button>
        <button 
          onClick={() => dispatch({ type: 'RESET' })}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>
        <button 
          onClick={() => dispatch({ type: 'SET_VALUE', payload: 10 })}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Set to 10
        </button>
      </div>
      
      <div>
        <h3 className="font-semibold">History:</h3>
        <div className="flex space-x-1">
          {state.history.map((value, index) => (
            <span key={index} className="px-2 py-1 bg-gray-200 rounded text-sm">
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
```

---

## Key Takeaways

1. **Functional Components**: Modern, simple, work with hooks
2. **TSX**: TypeScript JSX with type safety
3. **Props**: Immutable data from parent to child
4. **State**: Mutable component data that triggers re-renders
5. **Lifecycle**: Handled with useEffect in functional components
6. **useState**: Manages local state
7. **useEffect**: Handles side effects and lifecycle
8. **useRef**: References DOM elements or persistent values
9. **useMemo**: Optimizes expensive calculations
10. **useContext**: Shares data across component tree
11. **useReducer**: Manages complex state with actions

---

## Next Steps

After mastering these concepts, you'll be ready for:
- Advanced hooks (useCallback, useLayoutEffect)
- Custom hooks
- React Router for navigation
- State management libraries
- Performance optimization techniques
