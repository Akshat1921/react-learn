# React TypeScript Learning Lab - Day 1

A comprehensive learning project for mastering React TypeScript fundamentals with Vite and Tailwind CSS.

## 🚀 Project Overview

This project contains practical examples and interactive demos for:

### 1. React Components
- **Functional Components** with TypeScript
- **TSX syntax** and best practices
- **Props vs State** management
- **Component Lifecycle** with hooks

### 2. React Hooks
- **useState** - Local state management
- **useEffect** - Side effects and lifecycle
- **useRef** - DOM references and persistent values
- **useMemo** - Performance optimization
- **useContext** - Global state sharing
- **useReducer** - Complex state management

### 3. Mini Projects
- **Todo Application** - Combining all concepts
- **Theme Context** - Global state management
- **Interactive Demos** - Live code examples

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Modern ES6+** features

## 📦 Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:5173
   ```

## 📚 Learning Structure

### Components Demo Section
- **UserCard Component** - Props and TypeScript interfaces
- **Counter Component** - State management
- **Event Handling** - Click events and form inputs
- **Conditional Rendering** - Dynamic UI updates

### Hooks Demo Section
- **useState Examples** - Simple and complex state
- **useEffect Examples** - Timers, data fetching, cleanup
- **useRef Examples** - DOM manipulation and persistent values
- **useMemo Examples** - Performance optimization
- **useContext Examples** - Theme switching
- **useReducer Examples** - Complex state with actions

### Todo App Project
- **Form Handling** - Adding new todos
- **List Rendering** - Displaying todos
- **State Management** - useReducer for complex logic
- **Event Handling** - Edit, delete, toggle completion
- **Filtering** - Show all, active, or completed todos

## 🎯 Learning Objectives

By the end of this project, you will understand:

1. **TypeScript Integration**
   - Interface definitions
   - Type-safe props and state
   - Generic types with hooks

2. **Component Architecture**
   - Functional components
   - Props passing and validation
   - Component composition

3. **State Management**
   - Local state with useState
   - Complex state with useReducer
   - Global state with Context API

4. **Side Effects**
   - useEffect patterns
   - Cleanup functions
   - Dependency arrays

5. **Performance**
   - useMemo for expensive calculations
   - useRef for avoiding re-renders

6. **Modern React Patterns**
   - Custom hooks
   - Context providers
   - Event handling

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📖 Code Examples

### Basic Component with Props
```typescript
interface GreetingProps {
  name: string;
  age?: number;
}

const Greeting: React.FC<GreetingProps> = ({ name, age }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age && <p>You are {age} years old</p>}
    </div>
  );
};
```

### useState Hook
```typescript
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<{name: string}>({name: ''});
```

### useEffect Hook
```typescript
useEffect(() => {
  // Side effect
  return () => {
    // Cleanup
  };
}, [dependency]); // Dependency array
```

### useReducer Hook
```typescript
const [state, dispatch] = useReducer(reducer, initialState);

dispatch({ type: 'INCREMENT' });
```

## 🌟 Interactive Features

### Theme Switching
- Light/Dark mode toggle
- Global state with Context API
- Tailwind CSS transitions

### Todo Management
- Add, edit, delete todos
- Mark as completed
- Filter by status
- Real-time statistics

### Live Demonstrations
- Interactive code examples
- Console logging for learning
- Visual state changes

## 🎨 Styling Approach

This project uses **Tailwind CSS** for styling:

- **Utility-first** approach
- **Responsive** design
- **Dark mode** support
- **Component-based** styling

### Key Tailwind Classes Used
- Layout: `flex`, `grid`, `space-y-4`
- Colors: `bg-blue-500`, `text-white`
- Spacing: `p-4`, `m-2`, `space-x-2`
- Typography: `text-lg`, `font-semibold`
- Responsive: `md:grid-cols-2`, `lg:grid-cols-3`

## 🔍 What's Next?

After mastering these fundamentals, continue with:

1. **Custom Hooks** - Reusable logic
2. **React Router** - Navigation and routing
3. **State Management Libraries** - Redux, Zustand
4. **API Integration** - Fetch, Axios
5. **Testing** - Jest, React Testing Library
6. **Performance** - React.memo, useMemo, useCallback

## 📝 Notes for Learning

- Open browser **Developer Tools** to see console logs
- Try **modifying the code** to experiment
- **Break things** and fix them - it's the best way to learn!
- Focus on **understanding concepts** over memorizing syntax

**Happy Learning! 🎉**

Remember: The best way to learn React is by building projects and experimenting with the code. Don't just read - code along!

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
