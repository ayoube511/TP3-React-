// src/Accueil.jsx
import ListeTaches from "./ListeTaches"
import Logo from "./Logo"
import LecteurAudio from "./LecteurAudio"
function Accueil() {
  return (
    <div style={{ padding : '20px'}}>
      <h2>Page d’accueil</h2>
      <Logo/>
      <LecteurAudio/>
      <ListeTaches />
    </div>
  )
}

export default Accueil