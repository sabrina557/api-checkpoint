import React from "react";
import UserList from "./UserList";

// Composant racine de l'application
// Il se contente de rendre le composant `UserList`.
// On garde `App` simple ici : toute la logique d'affichage
// des utilisateurs est déléguée au composant `UserList`.
function App() {
  return (
    <div>
      <UserList />
    </div>
  );
}

// Export par défaut pour être utilisé dans `src/index.js`
export default App;
