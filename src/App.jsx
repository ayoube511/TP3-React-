// src/App.jsx
import { Routes, Route, Link } from 'react-router-dom'
import Accueil from './Accueil'
import Apropos from './Apropos'
import Connexion from './Connexion'
import './App.css'

function App() {
  return (
    <div className="App">
      <nav style={{ padding: '20px', background: '#f0f0f0' }}>
        <Link to="/">Accueil</Link> |{' '}
        <Link to="/apropos">À propos</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
      </Routes>
      <Connexion/>

      <h1 className="titre">Mon Application React</h1>
    </div>

    
    
  )
}

export default App