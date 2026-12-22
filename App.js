import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
// Import par sous-chemin, et non depuis la racine du paquet : sinon Metro
// embarque les dix-huit graisses de chaque famille alors qu'on en utilise cinq.
import { Fraunces_300Light } from '@expo-google-fonts/fraunces/300Light';
import { Fraunces_400Regular } from '@expo-google-fonts/fraunces/400Regular';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';

import DepartScreen from './src/screens/DepartScreen';
import AccueilScreen from './src/screens/AccueilScreen';
import CaptureScreen from './src/screens/CaptureScreen';
import EmotionScreen from './src/screens/EmotionScreen';
import DechargeScreen from './src/screens/DechargeScreen';
import ApresScreen from './src/screens/ApresScreen';
import RechuteScreen from './src/screens/RechuteScreen';
import UneSeuleScreen from './src/screens/UneSeuleScreen';
import MotivationScreen from './src/screens/MotivationScreen';
import PatternsScreen from './src/screens/PatternsScreen';
import DonneesScreen from './src/screens/DonneesScreen';
import CroyancesScreen from './src/screens/CroyancesScreen';
import SituationScreen from './src/screens/SituationScreen';

import {
  annulerDerniereRechute,
  chargerEtat,
  cloturerEnvie,
  declarerRechute,
  definirDateArret,
  enregistrerCroyances,
  enregistrerEnvie,
  enregistrerMotivation,
  enregistrerReglages,
  marquerRevisionProposee,
} from './src/storage';
import { MOTIVATION_VIDE } from './src/motivation';
import { croyanceDuJour, marquerLue } from './src/croyances';
import { colors } from './src/theme';

/**
 * Braise, phase 1.
 *
 * Le parcours est linéaire : accueil → capture → émotion → décharge →
 * après, accueil. Pas de navigateur, juste une étape courante. Quand la
 * Phase 2 amènera des écrans qui se croisent, ce sera le moment d'en poser
 * un vrai.
 */
export default function App() {
  const [policesPretes, erreurPolices] = useFonts({
    Fraunces_300Light,
    Fraunces_400Regular,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  const [etat, setEtat] = useState({
    profil: null,
    envies: [],
    rechutes: [],
    reglages: { son: false },
    motivation: MOTIVATION_VIDE,
    croyances: { jour: null, index: -1, lues: [] },
  });
  const [charge, setCharge] = useState(false);
  const [etape, setEtape] = useState('depart');

  // Ce qui n'a de sens que le temps d'une envie, et qu'on ne persiste pas tel quel.
  // `passage` s'incrémente à chaque tour de décharge : il sert de clé de
  // remontage à l'écran de décharge, dont le minuteur doit repartir de zéro
  // même quand on enchaîne sur la même émotion.
  const [enCours, setEnCours] = useState({
    avant: null,
    emotion: null,
    envieId: null,
    passage: 0,
  });

  useEffect(() => {
    let vivant = true;
    chargerEtat().then((stocke) => {
      if (!vivant) return;
      // La vérité du jour tourne une fois par jour. On l'avance au chargement
      // et on persiste seulement si le jour a changé.
      const selection = croyanceDuJour(stocke.croyances);
      if (selection.change) enregistrerCroyances(selection.etat);
      setEtat({ ...stocke, croyances: selection.etat });
      setEtape(stocke.profil ? 'accueil' : 'depart');
      setCharge(true);
    });
    return () => {
      vivant = false;
    };
  }, []);

  const demarrer = useCallback(async (date) => {
    const profil = await definirDateArret(date);
    setEtat((precedent) => ({ ...precedent, profil }));
    // L'entretien de motivation vient juste après la date, et il est
    // entièrement facultatif.
    setEtape('motivation');
  }, []);

  const [revisionEnCours, setRevisionEnCours] = useState(false);
  const [croyanceAOuvrir, setCroyanceAOuvrir] = useState(null);

  const enregistrerLaMotivation = useCallback(async (motivation) => {
    await enregistrerMotivation(motivation);
    setEtat((precedent) => ({ ...precedent, motivation }));
    setRevisionEnCours(false);
    setEtape('accueil');
  }, []);

  const reporterLaMotivation = useCallback(async () => {
    // Refuser la révision compte comme une réponse : on ne la repropose pas.
    setEtat((precedent) => {
      if (!revisionEnCours) return precedent;
      const motivation = { ...precedent.motivation, revisionProposee: true };
      marquerRevisionProposee(precedent.motivation);
      return { ...precedent, motivation };
    });
    setRevisionEnCours(false);
    setEtape('accueil');
  }, [revisionEnCours]);

  const ouvrirLaMotivation = useCallback((revision = false) => {
    setRevisionEnCours(revision);
    setEtape('motivation');
  }, []);

  const ecarterLaRevision = useCallback(async () => {
    const suivante = await marquerRevisionProposee(etat.motivation);
    setEtat((precedent) => ({ ...precedent, motivation: suivante }));
  }, [etat.motivation]);

  const choisirEmotion = useCallback(
    async (emotion) => {
      const { envie, envies } = await enregistrerEnvie({
        emotion: emotion.id,
        avant: enCours.avant,
      });
      setEtat((precedent) => ({ ...precedent, envies }));
      setEnCours((precedent) => ({
        ...precedent,
        emotion,
        envieId: envie.id,
        passage: precedent.passage + 1,
      }));
      setEtape('decharge');
    },
    [enCours.avant]
  );

  const refermerEnvie = useCallback(
    async (apres, dechargeTerminee) => {
      if (!enCours.envieId) return;
      const envies = await cloturerEnvie(enCours.envieId, { apres, dechargeTerminee });
      setEtat((precedent) => ({ ...precedent, envies }));
    },
    [enCours.envieId]
  );

  /**
   * Second tour de décharge. L'envie en cours est refermée sur l'intensité
   * relevée, et une nouvelle repart de cette valeur : le journal garde donc
   * la trace des deux passages plutôt que d'écraser le premier.
   */
  const repartirPourUnTour = useCallback(
    async (intensiteRelevee, emotionSuivante) => {
      if (enCours.envieId) {
        const envies = await cloturerEnvie(enCours.envieId, {
          apres: intensiteRelevee,
          dechargeTerminee: true,
        });
        setEtat((precedent) => ({ ...precedent, envies }));
      }

      setEnCours((precedent) => ({
        ...precedent,
        avant: intensiteRelevee,
        envieId: null,
        passage: precedent.passage + 1,
      }));

      if (emotionSuivante === null) {
        setEtape('emotion');
        return;
      }

      const { envie, envies } = await enregistrerEnvie({
        emotion: enCours.emotion.id,
        avant: intensiteRelevee,
      });
      setEtat((precedent) => ({ ...precedent, envies }));
      setEnCours((precedent) => ({ ...precedent, envieId: envie.id }));
      setEtape('decharge');
    },
    [enCours.envieId, enCours.emotion]
  );

  /**
   * Une séance faite avant que l'envie arrive, proposée par la météo. Elle
   * n'a pas d'intensité de départ, donc elle est marquée `preventif` : elle
   * ne compte ni dans les envies traversées ni dans la baisse moyenne, qui
   * n'auraient aucun sens ici.
   */
  const lancerLePreventif = useCallback(async (emotion) => {
    const { envie, envies } = await enregistrerEnvie({
      emotion: emotion.id,
      avant: null,
      preventif: true,
    });
    setEtat((precedent) => ({ ...precedent, envies }));
    setEnCours((precedent) => ({
      avant: null,
      emotion,
      envieId: envie.id,
      preventif: true,
      passage: precedent.passage + 1,
    }));
    setEtape('decharge');
  }, []);

  const confirmerRechute = useCallback(async () => {
    const { profil, rechutes } = await declarerRechute();
    setEtat((precedent) => ({ ...precedent, profil, rechutes }));
    setEnCours({ avant: null, emotion: null, envieId: null, passage: 0 });
    setEtape('accueil');
  }, []);

  const revenirSurLaRechute = useCallback(async () => {
    const restaure = await annulerDerniereRechute();
    if (!restaure) return;
    setEtat((precedent) => ({
      ...precedent,
      profil: restaure.profil,
      rechutes: restaure.rechutes,
    }));
  }, []);

  const basculerSon = useCallback(async () => {
    setEtat((precedent) => {
      const reglages = { ...precedent.reglages, son: !precedent.reglages?.son };
      enregistrerReglages(reglages);
      return { ...precedent, reglages };
    });
  }, []);

  const lireCroyance = useCallback((id) => {
    setEtat((precedent) => {
      const croyances = marquerLue(precedent.croyances, id);
      if (croyances === precedent.croyances) return precedent;
      enregistrerCroyances(croyances);
      return { ...precedent, croyances };
    });
  }, []);

  // Si les polices ne se chargent pas, on affiche quand même. Attendre
  // indéfiniment donnerait un écran noir, et une app de crise qui ne s'ouvre
  // pas est pire qu'une app à la mauvaise typographie.
  if ((!policesPretes && !erreurPolices) || !charge) {
    return <View style={styles.attente} />;
  }

  return (
    <View style={styles.racine}>
      <StatusBar style="light" />
      {rendre()}
    </View>
  );

  function rendre() {
    if (!etat.profil || etape === 'depart') {
      return <DepartScreen onValider={demarrer} />;
    }

    switch (etape) {
      case 'motivation':
        return (
          <MotivationScreen
            motivation={etat.motivation}
            revision={revisionEnCours}
            onTerminer={enregistrerLaMotivation}
            onPasser={reporterLaMotivation}
          />
        );

      case 'capture':
        return (
          <CaptureScreen
            motivation={etat.motivation}
            onChoisir={(niveau) => {
              setEnCours({
                avant: niveau,
                emotion: null,
                envieId: null,
                passage: 0,
              });
              setEtape('emotion');
            }}
            onAbandonner={() => setEtape('accueil')}
          />
        );

      case 'emotion':
        return (
          <EmotionScreen onChoisir={choisirEmotion} onRetour={() => setEtape('capture')} />
        );

      case 'decharge':
        return (
          <DechargeScreen
            key={enCours.passage}
            emotion={enCours.emotion}
            intensite={enCours.avant}
            son={etat.reglages?.son ?? false}
            onBasculerSon={basculerSon}
            onTermine={() => setEtape('apres')}
            onInterrompre={async () => {
              await refermerEnvie(null, false);
              setEtape('accueil');
            }}
          />
        );

      case 'apres':
        return (
          <ApresScreen
            key={enCours.passage}
            emotion={enCours.emotion}
            avant={enCours.avant}
            preventif={enCours.preventif ?? false}
            onFermer={async (apres) => {
              await refermerEnvie(apres, true);
              setEtape('accueil');
            }}
            onReprendre={(apres) => repartirPourUnTour(apres, enCours.emotion)}
            onChangerEmotion={(apres) => repartirPourUnTour(apres, null)}
            onDeclarerRechute={async (apres) => {
              await refermerEnvie(apres, true);
              setEtape('rechute');
            }}
            onDeminer={async (id, apres) => {
              // On referme d'abord l'envie, comme « Revenir », sinon elle ne
              // compterait pas comme traversée. Puis on ouvre la croyance.
              await refermerEnvie(apres, true);
              setCroyanceAOuvrir(id);
              setEtape('croyances');
            }}
          />
        );

      case 'donnees':
        return (
          <DonneesScreen
            onFermer={() => setEtape('accueil')}
            onDonneesRemplacees={async () => {
              // On relit tout plutôt que de bricoler l'état en mémoire :
              // le fichier vient de tout remplacer.
              const stocke = await chargerEtat();
              setEtat(stocke);
              setEnCours({ avant: null, emotion: null, envieId: null, passage: 0 });
              setEtape(stocke.profil ? 'accueil' : 'depart');
            }}
          />
        );

      case 'patterns':
        return (
          <PatternsScreen envies={etat.envies} onFermer={() => setEtape('accueil')} />
        );

      case 'croyances':
        return (
          <CroyancesScreen
            croyances={etat.croyances}
            aOuvrir={croyanceAOuvrir}
            onLue={lireCroyance}
            onFermer={() => setEtape('accueil')}
          />
        );

      case 'situation':
        return <SituationScreen onPret={() => setEtape('accueil')} />;

      case 'une-seule':
        return (
          <UneSeuleScreen
            profil={etat.profil}
            onFermer={() => setEtape('accueil')}
            onCapturer={() => {
              setEnCours({ avant: null, emotion: null, envieId: null, passage: 0 });
              setEtape('capture');
            }}
            onDeclarerRechute={() => setEtape('rechute')}
          />
        );

      case 'rechute':
        return (
          <RechuteScreen
            onConfirmer={confirmerRechute}
            onAnnuler={() => setEtape('accueil')}
          />
        );

      case 'accueil':
      default:
        return (
          <AccueilScreen
            profil={etat.profil}
            envies={etat.envies}
            rechutes={etat.rechutes}
            onCapturer={() => {
              setEnCours({ avant: null, emotion: null, envieId: null, passage: 0 });
              setEtape('capture');
            }}
            motivation={etat.motivation}
            onUneSeule={() => setEtape('une-seule')}
            onDeclarerRechute={() => setEtape('rechute')}
            onAnnulerRechute={revenirSurLaRechute}
            onRevoirMotivation={() => ouvrirLaMotivation(true)}
            onEcrireMotivation={() => ouvrirLaMotivation(false)}
            onEcarterRevision={ecarterLaRevision}
            onVoirPatterns={() => setEtape('patterns')}
            onProtocolePreventif={lancerLePreventif}
            onVoirDonnees={() => setEtape('donnees')}
            croyances={etat.croyances}
            onVoirCroyances={(id) => {
              setCroyanceAOuvrir(id ?? null);
              setEtape('croyances');
            }}
            onVoirSituation={() => setEtape('situation')}
          />
        );
    }
  }
}

const styles = StyleSheet.create({
  racine: {
    flex: 1,
    backgroundColor: colors.charbon,
  },
  attente: {
    flex: 1,
    backgroundColor: colors.charbon,
  },
});
