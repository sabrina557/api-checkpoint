// Fonction utilitaire pour mesurer les Web Vitals (performances)
// - `onPerfEntry` : callback facultatif qui recevra les métriques
// Exemple d'utilisation : `reportWebVitals(console.log)`
const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    // Import dynamique du module `web-vitals` uniquement si nécessaire
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      // Appel des collecteurs de métriques en leur passant la callback
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
