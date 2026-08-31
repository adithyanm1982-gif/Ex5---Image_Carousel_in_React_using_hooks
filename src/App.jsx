import Carousel from './components/Carousel.jsx'
import { slides } from './data/slides.js'
import './App.css'

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <span className="page-kicker">Field Notes</span>
        <h1 className="page-title">Six frames from the road</h1>
      </header>
      <Carousel slides={slides} />
    </div>
  )
}

export default App
