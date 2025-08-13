import { ComponentsDemo } from './components/ComponentsDemo'
import { HooksDemo } from './components/HooksDemo'
import { TodoApp } from './components/TodoApp'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              React TypeScript Learning Lab
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Day 1: Components & Hooks Fundamentals
            </p>
          </header>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                1. React Components Demo
              </h2>
              <ComponentsDemo />
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                2. React Hooks Demo
              </h2>
              <HooksDemo />
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                3. Mini Project: Todo App
              </h2>
              <TodoApp />
            </section>
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
