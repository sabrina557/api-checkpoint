import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css'; // Styles Bootstrap global

// Point d'entrée de l'application React
// On attache l'arbre React à l'élément DOM ayant l'id `root`.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* `App` est le composant racine */}
    <App />
  </React.StrictMode>
);

// Mesure des performances de l'application (optionnel)
// Vous pouvez passer `reportWebVitals(console.log)` pour afficher
// les métriques dans la console, ou envoyer ces métriques vers
// un service d'analytics.
reportWebVitals();
