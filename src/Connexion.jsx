// src/Connexion.jsx
import { useState } from 'react'

function Connexion() {
  const [connecte, setConnecte] = useState(false)

  return (
    <div style={{ margin: '20px', padding: '15px', border: '1px solid #ccc' }}>
      {connecte ? (
        <h3 style={{ color: 'green' }}>Connecté ✅</h3>
      ) : (
        <h3 style={{ color: 'red' }}>Déconnecté ❌</h3>
      )}
      <button 
        onClick={() => setConnecte(!connecte)}
        style={{ padding: '10px 20px' }}
      >
        {connecte ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  )
}

export default Connexion