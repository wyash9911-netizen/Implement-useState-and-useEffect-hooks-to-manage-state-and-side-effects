import Counter from './components/Counter'
import UserForm from './components/UserForm'
import Timer from './components/Timer'
import WindowTracker from './components/WindowTracker'
import './App.css'

function App() {
  return (
    <div className="app">
      <header>
        <h1>React Hooks Demo</h1>
        <p>useState &amp; useEffect in action</p>
      </header>
      <main className="demo-grid">
        <Counter />
        <UserForm />
        <Timer />
        <WindowTracker />
      </main>
    </div>
  )
}

export default App

