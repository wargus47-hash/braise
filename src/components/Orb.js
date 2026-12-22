import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { alpha, colors } from '../theme';

const NATIVE = Platform.OS !== 'web';

/**
 * La braise.
 *
 * Le seul élément animé de l'app : un orbe qui respire en continu et glisse
 * d'une couleur à l'autre selon l'état émotionnel. Il ne s'arrête jamais et
 * ne clignote jamais. Il respire, c'est tout.
 *
 * @param color   couleur cible (une des six de la palette)
 * @param size    diamètre du cœur de l'orbe
 * @param breath  durée d'un cycle inspiration + expiration, en ms.
 *                Court = agité, long = apaisé.
 * @param amplitude ampleur du souffle (0 = immobile, 1 = ample)
 * @param pilote  quand un pas donne un rythme à suivre, la braise arrête de
 *                respirer toute seule et obéit : { ouvre, duree, cle }.
 *                Son mouvement devient aussi beaucoup plus ample, sinon
 *                personne ne comprend qu'il faut le suivre.
 * @param children affiché au centre de la braise (le mot et le décompte)
 */
export default function Orb({
  color = colors.braise,
  size = 180,
  breath = 5200,
  amplitude = 1,
  pilote = null,
  children = null,
}) {
  const souffle = useRef(new Animated.Value(0)).current;
  const fondu = useRef(new Animated.Value(1)).current;
  const derive = useRef(new Animated.Value(0)).current;
  const aUnTexte = Boolean(children);

  // Deux couleurs cohabitent le temps de la transition : celle qu'on quitte
  // et celle vers laquelle on va.
  const [teintes, setTeintes] = useState({ de: color, vers: color });

  useEffect(() => {
    setTeintes((precedentes) => {
      if (precedentes.vers === color) return precedentes;
      return { de: precedentes.vers, vers: color };
    });
  }, [color]);

  useEffect(() => {
    if (teintes.de === teintes.vers) return;
    fondu.setValue(0);
    Animated.timing(fondu, {
      toValue: 1,
      duration: 1400,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [teintes, fondu]);

  // Respiration libre, uniquement quand aucun pas ne donne le rythme.
  useEffect(() => {
    if (pilote) return undefined;

    souffle.setValue(0);
    const cycle = Animated.loop(
      Animated.sequence([
        Animated.timing(souffle, {
          toValue: 1,
          duration: breath * 0.45,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: NATIVE,
        }),
        Animated.timing(souffle, {
          toValue: 0,
          duration: breath * 0.55,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: NATIVE,
        }),
      ])
    );
    cycle.start();
    return () => cycle.stop();
  }, [breath, souffle, pilote]);

  // Rythme imposé : la braise s'ouvre ou se referme sur la durée exacte de
  // la phase, en linéaire, pour qu'on puisse vraiment caler sa respiration
  // dessus plutôt que de deviner.
  const clePilote = pilote?.cle;
  useEffect(() => {
    if (!pilote) return undefined;

    const animation = Animated.timing(souffle, {
      toValue: pilote.ouvre ? 1 : 0,
      duration: Math.max(400, pilote.duree * 1000),
      easing: Easing.linear,
      useNativeDriver: NATIVE,
    });
    animation.start();
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clePilote, souffle]);

  // Le point le plus chaud erre lentement, comme sur un vrai charbon. On ne
  // l'anime pas pendant un exercice : la braise porte alors un texte, et le
  // point est masqué. La boucle revient à son début sans à-coup, parce que
  // l'interpolation vaut la même chose à 0 et à 1.
  useEffect(() => {
    if (aUnTexte) return undefined;
    derive.setValue(0);
    const boucle = Animated.loop(
      Animated.timing(derive, {
        toValue: 1,
        duration: 16000,
        easing: Easing.linear,
        useNativeDriver: NATIVE,
      })
    );
    boucle.start();
    return () => boucle.stop();
  }, [aUnTexte, derive]);

  const teinte = fondu.interpolate({
    inputRange: [0, 1],
    outputRange: [teintes.de, teintes.vers],
  });

  // Quand la braise sert de guide, son mouvement doit être impossible à
  // rater. Le reste du temps, il reste discret.
  const ampleur = pilote ? 0.34 : 0.09 * amplitude;
  const ampleurHalo = pilote ? 0.6 : 0.22 * amplitude;

  const echelle = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [pilote ? 0.82 : 1, 1 + ampleur],
  });
  const echelleHalo = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [pilote ? 0.82 : 1, 1 + ampleurHalo],
  });
  const opaciteHalo = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [0.16, 0.38],
  });
  const opaciteAureole = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [0.08, 0.2],
  });

  // L'errance du point chaud, une boucle douce autour de sa position.
  const amplitudeDerive = size * 0.045;
  const deriveX = derive.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: [0, amplitudeDerive, 0, -amplitudeDerive, 0],
  });
  const deriveY = derive.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: [-amplitudeDerive, 0, amplitudeDerive, 0, -amplitudeDerive],
  });

  const cercle = (diametre) => ({
    width: diametre,
    height: diametre,
    borderRadius: diametre / 2,
  });

  return (
    <View style={[styles.scene, cercle(size * 2)]}>
      {/* L'auréole la plus large, la chaleur qui déborde */}
      <Animated.View
        style={[
          styles.couche,
          cercle(size * 1.95),
          {
            backgroundColor: teinte,
            opacity: opaciteAureole,
            transform: [{ scale: echelleHalo }],
          },
        ]}
      />
      {/* Le halo intermédiaire */}
      <Animated.View
        style={[
          styles.couche,
          cercle(size * 1.4),
          {
            backgroundColor: teinte,
            opacity: opaciteHalo,
            transform: [{ scale: echelleHalo }],
          },
        ]}
      />
      {/* Le cœur */}
      <Animated.View
        style={[
          styles.couche,
          cercle(size),
          {
            backgroundColor: teinte,
            opacity: 0.92,
            transform: [{ scale: echelle }],
            boxShadow: `0px 0px 40px ${alpha(teintes.vers, 0.55)}`,
          },
        ]}
      />
      {/* Le point le plus chaud, décalé : une braise n'est jamais uniforme.
          On l'efface quand la braise porte un texte, pour ne pas gêner la
          lecture. */}
      {children ? null : (
        <Animated.View
          style={[
            styles.couche,
            cercle(size * 0.42),
            {
              backgroundColor: alpha(colors.ivoire, 0.22),
              top: size * 0.42,
              left: size * 0.5,
              transform: [{ scale: echelle }, { translateX: deriveX }, { translateY: deriveY }],
            },
          ]}
        />
      )}

      {/* Le mot à faire et le décompte, immobiles au centre : c'est la
          braise qui bouge autour, pas le texte. */}
      {children ? (
        <View style={[styles.centre, { maxWidth: size * 0.92 }]}>{children}</View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  couche: {
    position: 'absolute',
  },
  centre: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
