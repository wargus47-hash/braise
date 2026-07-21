const base = require('./app.json');

/**
 * GitHub Pages sert le site depuis un sous-dossier (/braise), pas depuis la
 * racine du domaine. Il faut donc que l'export web sache sous quel chemin il
 * sera servi, sinon toutes les ressources sont cherchées au mauvais endroit.
 *
 * On passe par une config dynamique plutôt que par app.json pour que le
 * serveur de développement local, lui, reste servi à la racine.
 */
module.exports = () => {
  const baseUrl = process.env.EXPO_PUBLIC_BASE_URL;

  return {
    ...base.expo,
    experiments: {
      ...base.expo.experiments,
      ...(baseUrl ? { baseUrl } : {}),
    },
  };
};
