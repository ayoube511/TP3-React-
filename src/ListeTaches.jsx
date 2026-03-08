// src/ListeTaches.jsx
function ListeTaches() {
  const taches = [
    { id: 1, titre: "Apprendre React" },
    { id: 2, titre: "Créer une application" },
    { id: 3, titre: "Tester le code" }
  ]

  return (
    <ul style={{ listStyleType: 'none', padding: 0 }}>
      {taches.map((tache) => (
        <li key={tache.id} style={{ margin: '8px 0', fontSize: '1.1em' }}>
          ✅ {tache.titre}
        </li>
      ))}
    </ul>
  )
}

export default ListeTaches