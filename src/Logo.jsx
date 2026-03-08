// src/Logo.jsx
import logo from './logo.png'

function Logo() {
  return (
    <div style={{ textAlign: 'center', margin: '20px 0' }}>
      <img src={logo} alt="Logo" style={{ maxWidth: '200px' }} />
    </div>
  )
}

export default Logo