import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { Lien, vibrer } from '../components/Bouton';
import { DUREE_PROTOCOLE, guidageA, jalons, protocolePour } from '../protocols';
import { SON_DISPONIBLE, signalerPhase } from '../signal';
import { alpha, colors, spacing, type } from '../theme';

/**
 * Les 90 secondes.
 *
 * Le minuteur se recalcule depuis l'heure de départ plutôt que de compter
 * les battements. Si le téléphone ralentit l'app en arrière-plan ou si
 * l'onglet passe en veille, le protocole reste à l'heure.
 */
export default function DechargeScreen({
  emotion,
  intensite,
  son = false,
  onBasculerSon,
  onTermine,
  onInterrompre,
}) {
  // L'écran reste allumé le temps du protocole, et seulement ce temps-là :
  // plusieurs pas demandent de fermer les yeux ou de lâcher le téléphone,
  // et une mise en veille au milieu casse la séquence.
  useKeepAwake();

  const [seconde, setSeconde] = useState(0);
  const reperes = useMemo(
    () => jalons(protocolePour(emotion, intensite)),
    [emotion, intensite]
  );

  const fini = useRef(false);
  const rappelTermine = useRef(onTermine);
  rappelTermine.current = onTermine;

  useEffect(() => {
    const debut = Date.now();
    const battement = setInterval(() => {
      const ecoule = (Date.now() - debut) / 1000;
      if (ecoule >= DUREE_PROTOCOLE) {
        setSeconde(DUREE_PROTOCOLE);
        if (!fini.current) {
          fini.current = true;
          clearInterval(battement);
          rappelTermine.current?.();
        }
        return;
      }
      setSeconde(ecoule);
    }, 200);

    return () => clearInterval(battement);
  }, [emotion.id]);

  // À la toute dernière seconde, plus aucun repère ne contient l'instant.
  // On reste alors sur le dernier pas plutôt que de revenir au premier.
  const trouve = reperes.findIndex((repere) => seconde < repere.fin);
  const index = trouve === -1 ? reperes.length - 1 : trouve;
  const etape = reperes[index];

  const guide = guidageA(etape, seconde - etape.debut);

  // Le texte se remplace par un fondu, jamais d'un coup.
  const fonduTexte = useRef(new Animated.Value(1)).current;
  const indexPrecedent = useRef(index);

  useEffect(() => {
    if (indexPrecedent.current === index) return;
    indexPrecedent.current = index;
    vibrer(Haptics.ImpactFeedbackStyle.Soft);

    fonduTexte.setValue(0);
    Animated.timing(fonduTexte, {
      toValue: 1,
      duration: 700,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [index, fonduTexte]);

  // Un signal à chaque changement de phase, pour pouvoir fermer les yeux.
  const cleGuide = guide ? `${index}-${guide.cle}` : null;
  const ouvreGuide = guide?.ouvre;
  const sonRef = useRef(son);
  sonRef.current = son;

  useEffect(() => {
    if (cleGuide === null) return;
    signalerPhase(ouvreGuide, sonRef.current);
  }, [cleGuide, ouvreGuide]);

  const restant = Math.max(0, Math.ceil(DUREE_PROTOCOLE - seconde));
  const avancement = `${Math.min(100, (seconde / DUREE_PROTOCOLE) * 100)}%`;

  return (
    <Ecran>
      <View style={styles.rail}>
        <View
          style={[styles.progression, { width: avancement, backgroundColor: etape.teinte }]}
        />
      </View>

      <View style={styles.scene}>
        <Orb
          color={etape.teinte}
          size={168}
          breath={etape.souffle}
          amplitude={etape.amplitude ?? 1}
          pilote={
            guide
              ? { ouvre: guide.ouvre, duree: guide.duree, cle: `${index}-${guide.cle}` }
              : null
          }
        >
          {guide ? (
            <>
              <Text style={styles.guideMot}>{guide.mot}</Text>
              <Text style={styles.guideCompte}>{guide.reste}</Text>
            </>
          ) : null}
        </Orb>

        {guide && guide.repetitions > 1 ? (
          <Text style={styles.repetitions}>
            {guide.numero} sur {guide.repetitions}
          </Text>
        ) : null}
      </View>

      <Animated.View style={[styles.texte, { opacity: fonduTexte }]}>
        <Text style={styles.consigne}>{etape.titre}</Text>
        <Text style={styles.detail}>{etape.corps}</Text>
      </Animated.View>

      <View style={styles.pied}>
        <Text style={styles.restant}>{restant} s</Text>

        {SON_DISPONIBLE ? (
          <Lien
            onPress={onBasculerSon}
            teinte={son ? colors.sauge : colors.cendre}
            style={styles.son}
          >
            {son ? 'Couper le son' : 'Activer le son pour fermer les yeux'}
          </Lien>
        ) : null}

        <Lien onPress={onInterrompre} style={styles.interrompre}>
          Arrêter
        </Lien>
      </View>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  rail: {
    height: 2,
    backgroundColor: alpha(colors.cendre, 0.14),
    borderRadius: 1,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  progression: {
    height: '100%',
  },
  scene: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 220,
  },
  guideMot: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 21,
    lineHeight: 27,
    color: colors.charbon,
    textAlign: 'center',
  },
  guideCompte: {
    fontFamily: type.chiffre.fontFamily,
    fontSize: 30,
    lineHeight: 38,
    color: colors.charbon,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  repetitions: {
    ...type.etiquette,
    position: 'absolute',
    bottom: 0,
  },
  texte: {
    minHeight: 180,
    justifyContent: 'flex-start',
  },
  consigne: {
    ...type.consigne,
  },
  detail: {
    ...type.murmure,
    marginTop: spacing.sm,
  },
  pied: {
    alignItems: 'center',
    paddingBottom: spacing.lg,
  },
  restant: {
    ...type.etiquette,
    letterSpacing: 2,
    marginBottom: spacing.sm,
  },
  son: {
    marginBottom: spacing.sm,
  },
  interrompre: {
    opacity: 0.7,
  },
});
