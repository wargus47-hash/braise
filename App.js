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

import {
  annulerDerniereRechute,
  chargerEtat,
  cloturerEnvie,
  declarerRechute,
  definirDateArret,
  enregistrerEnvie,
  enregistrerReglages,
} from './src/storage';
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
  const [policesPretes] = useFonts({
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
      setEtat(stocke);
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
    setEtape('accueil');
  }, []);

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

  if (!policesPretes || !charge) {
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
      case 'capture':
        return (
          <CaptureScreen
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
          />
        );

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
            onUneSeule={() => setEtape('une-seule')}
            onDeclarerRechute={() => setEtape('rechute')}
            onAnnulerRechute={revenirSurLaRechute}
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
