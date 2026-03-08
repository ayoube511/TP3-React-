// src/LecteurAudio.jsx
import son from './audio.mp3'

function LecteurAudio() {
  return (
    <div style={{ margin: '20px 0', textAlign: 'center' }}>
      <audio controls src={son} style={{ width: '300px' }}>
        Votre navigateur ne supporte pas l'audio.
      </audio>
    </div>
  )
}

export default LecteurAudio