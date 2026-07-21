import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { alpha, colors } from '../theme';

const NATIVE = Platform.OS !== 'web';

/**
 * La braise.
 *
 * Le seul élément animé de l'app : un orbe qui respire en continu et glisse
 * d'une couleur à l'autre selon l'état émotionnel. Il ne s'arrête jamais et
 * ne clignote jamais — il respire, c'est tout.
 *
 * @param color   couleur cible (une des six de la palette)
 * @param size    diamètre du cœur de l'orbe
 * @param breath  durée d'un cycle inspiration + expiration, en ms.
 *                Court = agité, long = apaisé.
 * @param amplitude ampleur du souffle (0 = immobile, 1 = ample)
 */
export default function Orb({
  color = colors.braise,
  size = 180,
  breath = 5200,
  amplitude = 1,
}) {
  const souffle = useRef(new Animated.Value(0)).current;
  const fondu = useRef(new Animated.Value(1)).current;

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

  useEffect(() => {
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
  }, [breath, souffle]);

  const teinte = fondu.interpolate({
    inputRange: [0, 1],
    outputRange: [teintes.de, teintes.vers],
  });

  const echelle = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1 + 0.09 * amplitude],
  });
  const echelleHalo = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1 + 0.22 * amplitude],
  });
  const opaciteHalo = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [0.16, 0.38],
  });
  const opaciteAureole = souffle.interpolate({
    inputRange: [0, 1],
    outputRange: [0.08, 0.2],
  });

  const cercle = (diametre) => ({
    width: diametre,
    height: diametre,
    borderRadius: diametre / 2,
  });

  return (
    <View style={[styles.scene, cercle(size * 2)]}>
      {/* L'aureole la plus large — la chaleur qui déborde */}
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
      {/* Le point le plus chaud, décalé — une braise n'est jamais uniforme */}
      <Animated.View
        style={[
          styles.couche,
          cercle(size * 0.42),
          {
            backgroundColor: alpha(colors.ivoire, 0.22),
            top: size * 0.42,
            left: size * 0.5,
            transform: [{ scale: echelle }],
          },
        ]}
      />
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
});
