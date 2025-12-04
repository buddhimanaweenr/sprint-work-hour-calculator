import Calculator from './components/Calculator'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="app-header">
        <h1>Sprint Work Hours Calculator</h1>
        <p className="subtitle">Calculate available work hours for your sprint planning</p>
      </div>
      <Calculator />
    </div>
  )
}

export default App
