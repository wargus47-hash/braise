import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import { BoutonDiscret, BoutonPlein, Lien } from '../components/Bouton';
import {
  appliquerExport,
  choisirFichier,
  exporterDonnees,
  verifierExport,
} from '../transfert';
import { formaterDuree } from '../bodyMetrics';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Sortir ses données, ou en remettre.
 *
 * L'écran dit franchement pourquoi il existe : le stockage d'un navigateur
 * est fragile, et un fichier est le seul filet possible tant que rien ne
 * part sur un serveur.
 *
 * La reprise écrase tout, donc elle passe par une confirmation qui montre
 * d'abord ce que le fichier contient.
 */
export default function DonneesScreen({ onFermer, onDonneesRemplacees }) {
  const [message, setMessage] = useState(null);
  const [aConfirmer, setAConfirmer] = useState(null);

  const exporter = () => {
    const fait = exporterDonnees();
    setMessage(
      fait
        ? { ton: 'bon', texte: 'Fichier enregistré dans tes téléchargements.' }
        : { ton: 'mauvais', texte: "L'export n'est pas disponible ici." }
    );
  };

  const choisir = async () => {
    setMessage(null);
    const texte = await choisirFichier();
    if (texte === null) return;

    const verdict = verifierExport(texte);
    if (!verdict.valide) {
      setMessage({ ton: 'mauvais', texte: verdict.raison });
      return;
    }
    setAConfirmer(verdict);
  };

  const confirmer = () => {
    appliquerExport(aConfirmer.contenu);
    setAConfirmer(null);
    onDonneesRemplacees();
  };

  if (aConfirmer) {
    const { resume } = aConfirmer;
    return (
      <Ecran defilable>
        <Text style={styles.titre}>Remplacer tout ce qui est ici ?</Text>
        <Text style={styles.corps}>
          Ce fichier contient {resume.envies} envie{resume.envies > 1 ? 's' : ''}
          {resume.depuis
            ? `, avec un compteur de ${formaterDuree(resume.depuis)}`
            : ''}
          .
        </Text>
        <Text style={styles.corps}>
          Tes données actuelles seront effacées et remplacées par celles-là. On
          ne peut pas revenir en arrière.
        </Text>

        <BoutonPlein onPress={confirmer} teinte={colors.ambre} style={styles.action}>
          Remplacer
        </BoutonPlein>
        <BoutonDiscret onPress={() => setAConfirmer(null)}>Annuler</BoutonDiscret>
      </Ecran>
    );
  }

  return (
    <Ecran defilable>
      <Text style={styles.titre}>Tes données</Text>
      <Text style={styles.corps}>
        Tout ce que tu enregistres reste sur cet appareil. Rien ne part sur
        internet, et personne d'autre que toi n'y a accès.
      </Text>
      <Text style={styles.corps}>
        C'est bien pour ta tranquillité, et fragile : si ton navigateur vide
        ses données, ton compteur repart de zéro. Le fichier ci-dessous est le
        seul moyen de garder une copie.
      </Text>

      <BoutonPlein onPress={exporter} teinte={colors.sauge} style={styles.action}>
        Enregistrer une copie
      </BoutonPlein>

      <View style={styles.separateur} />

      <Text style={styles.section}>Reprendre une copie</Text>
      <Text style={styles.corpsPetit}>
        Sur un nouveau téléphone, ou après avoir perdu tes données. Attention :
        ça remplace tout ce qui est enregistré ici.
      </Text>
      <BoutonDiscret onPress={choisir} teinte={colors.ambre}>
        Choisir un fichier
      </BoutonDiscret>

      {message ? (
        <Text
          style={[
            styles.message,
            { color: message.ton === 'bon' ? colors.sauge : colors.braise },
          ]}
        >
          {message.texte}
        </Text>
      ) : null}

      <View style={styles.separateur} />

      <Text style={styles.corpsPetit}>
        Le fichier est du texte lisible : tu peux l'ouvrir pour voir exactement
        ce qu'il contient avant de l'envoyer à qui que ce soit.
      </Text>

      <Lien onPress={onFermer} style={styles.retour}>
        Revenir
      </Lien>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  titre: {
    ...type.question,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  corps: {
    ...type.murmure,
    marginBottom: spacing.md,
  },
  corpsPetit: {
    ...type.corps,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  section: {
    ...type.etiquette,
    marginBottom: spacing.xs,
  },
  separateur: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.charbonBord,
    marginVertical: spacing.lg,
  },
  action: {
    marginBottom: spacing.sm,
  },
  message: {
    ...type.corps,
    fontSize: 13,
    marginTop: spacing.sm,
  },
  retour: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
});
