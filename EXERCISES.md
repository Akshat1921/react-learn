# Day 1 Practical Exercises

## 🎯 Hands-On Exercises for React TypeScript Fundamentals

Complete these exercises to reinforce your learning. Each exercise builds upon the previous concepts.

---

## Exercise 1: Basic Components & Props (30 minutes)

### Task
Create a `ProfileCard` component that displays user information.

### Requirements
```typescript
interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  bio: string;
  skills: string[];
  isActive: boolean;
}
```

**Create:**
1. A `ProfileCard` component that accepts a `User` prop
2. Display all user information with proper styling
3. Show a green dot if user is active, red if inactive
4. Display skills as badges
5. Handle missing avatar with a placeholder

### Starter Code
```typescript
// In src/components/ProfileCard.tsx
interface ProfileCardProps {
  user: User;
  onEdit?: (userId: number) => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user, onEdit }) => {
  // Your implementation here
};
```

### Expected Output
- Professional-looking card with user info
- Proper TypeScript typing
- Responsive design with Tailwind

---

## Exercise 2: useState Practice (45 minutes)

### Task
Create a `ShoppingCart` component with full cart functionality.

### Requirements
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}
```

**Features to implement:**
1. Display list of available products
2. Add products to cart
3. Update quantities in cart
4. Remove items from cart
5. Show total price
6. Clear entire cart

### State Structure
```typescript
const [cart, setCart] = useState<CartItem[]>([]);
const [products] = useState<Product[]>([
  { id: 1, name: "MacBook Pro", price: 2499, image: "💻" },
  { id: 2, name: "iPhone", price: 999, image: "📱" },
  { id: 3, name: "AirPods", price: 249, image: "🎧" }
]);
```

### Learning Goals
- Complex state updates
- Array manipulations
- Conditional rendering
- Event handling

---

## Exercise 3: useEffect Mastery (45 minutes)

### Task
Create a `WeatherWidget` component that fetches and displays weather data.

### Requirements
1. **Mock API simulation** (use setTimeout)
2. **Loading states** while fetching
3. **Error handling** for failed requests
4. **Auto-refresh** every 30 seconds
5. **Cleanup** on component unmount

### Implementation Structure
```typescript
interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  lastUpdated: Date;
}

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  
  // Multiple useEffect hooks for different concerns
  
  return (
    // Your JSX here
  );
};
```

### Learning Goals
- useEffect dependency arrays
- Cleanup functions
- Loading and error states
- Async operations in effects

---

## Exercise 4: useRef Applications (30 minutes)

### Task
Create a `FocusManager` component demonstrating different useRef use cases.

### Requirements
1. **Input focus control** - focus specific inputs with buttons
2. **Scroll management** - scroll to specific sections
3. **Previous value tracking** - track previous state without triggering re-renders
4. **Timer management** - start/stop timer without re-renders

### Implementation
```typescript
const FocusManager: React.FC = () => {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef<number>();
  const timerRef = useRef<number>();
  
  const [count, setCount] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  
  // Your implementation here
};
```

### Learning Goals
- DOM manipulation with refs
- Persisting values across renders
- Timer management
- Previous value tracking

---

## Exercise 5: useMemo Optimization (30 minutes)

### Task
Create a `DataAnalyzer` component that performs expensive calculations.

### Requirements
1. **Large dataset simulation** (1000+ items)
2. **Multiple filters** (category, price range, rating)
3. **Expensive calculations** (averages, totals, sorting)
4. **Performance optimization** with useMemo

### Data Structure
```typescript
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
}
```

### Calculations to Memoize
- Filtered products based on criteria
- Average price of filtered products
- Total number of reviews
- Products sorted by rating

### Learning Goals
- Performance optimization
- Dependency arrays in useMemo
- Expensive calculation patterns

---

## Exercise 6: useReducer for Complex State (60 minutes)

### Task
Create a `BlogManager` component using useReducer for state management.

### Requirements
```typescript
interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  tags: string[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface BlogState {
  posts: BlogPost[];
  filter: 'all' | 'published' | 'draft';
  selectedPost: BlogPost | null;
  isEditing: boolean;
}

type BlogAction = 
  | { type: 'ADD_POST'; payload: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_POST'; payload: { id: number; updates: Partial<BlogPost> } }
  | { type: 'DELETE_POST'; payload: number }
  | { type: 'TOGGLE_PUBLISHED'; payload: number }
  | { type: 'SET_FILTER'; payload: BlogState['filter'] }
  | { type: 'SELECT_POST'; payload: BlogPost | null }
  | { type: 'START_EDITING' }
  | { type: 'STOP_EDITING' };
```

### Features to Implement
1. Add new blog posts
2. Edit existing posts
3. Delete posts
4. Toggle publish status
5. Filter posts by status
6. Select and view individual posts

### Learning Goals
- Complex state management
- Action patterns
- Reducer composition
- State immutability

---

## Exercise 7: Context API Integration (45 minutes)

### Task
Create a `NotificationSystem` using Context API.

### Requirements
1. **Global notification state**
2. **Multiple notification types** (success, error, warning, info)
3. **Auto-dismiss** after timeout
4. **Manual dismiss** option
5. **Queue management** for multiple notifications

### Context Structure
```typescript
interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}
```

### Components to Create
1. `NotificationProvider` - Context provider
2. `NotificationList` - Displays notifications
3. `NotificationItem` - Individual notification
4. `useNotification` - Custom hook

### Learning Goals
- Context creation and usage
- Custom hooks
- Global state management
- Component composition

---

## Bonus Challenge: Complete Integration (90 minutes)

### Task
Combine all concepts into a `Dashboard` component.

### Requirements
1. **User profile** (Exercise 1)
2. **Shopping cart** (Exercise 2)
3. **Weather widget** (Exercise 3)
4. **Focus management** (Exercise 4)
5. **Data analytics** (Exercise 5)
6. **Blog management** (Exercise 6)
7. **Notifications** (Exercise 7)
8. **Theme switching** (existing context)

### Integration Goals
- All components work together
- Shared state where appropriate
- Consistent styling
- Responsive layout
- Performance optimized

---

## 🏆 Success Criteria

For each exercise, ensure:

### ✅ TypeScript
- [ ] All props have interfaces
- [ ] State is properly typed
- [ ] No `any` types used
- [ ] Event handlers are typed

### ✅ React Best Practices
- [ ] Components are pure functions
- [ ] useEffect has proper dependencies
- [ ] No infinite re-renders
- [ ] Proper cleanup in effects

### ✅ Code Quality
- [ ] Components are readable
- [ ] Logical separation of concerns
- [ ] Consistent naming conventions
- [ ] Proper error handling

### ✅ User Experience
- [ ] Loading states shown
- [ ] Error states handled
- [ ] Smooth interactions
- [ ] Responsive design

---

## 🎓 Learning Tips

1. **Start Small** - Get basic functionality working first
2. **Type Everything** - Use TypeScript from the beginning
3. **Console Debug** - Use console.log to understand data flow
4. **Break It** - Intentionally cause errors to learn debugging
5. **Refactor** - Improve code after getting it working
6. **Experiment** - Try different approaches to the same problem

---

## 📚 Additional Resources

### TypeScript
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### React Hooks
- [React Hooks Documentation](https://react.dev/reference/react)
- [Rules of Hooks](https://react.dev/warnings/invalid-hook-call-warning)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind Components](https://tailwindui.com/components)

---

**Remember**: The goal is understanding, not just completion. Take your time and experiment!
