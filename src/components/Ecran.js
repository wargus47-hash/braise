import { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { MAX_WIDTH, colors, spacing } from '../theme';

const NATIVE = Platform.OS !== 'web';

/**
 * Le cadre commun à tous les écrans : fond charbon, colonne centrée,
 * marges respirantes.
 *
 * Chaque écran arrive en fondu, avec une montée de quelques pixels. Avant,
 * les écrans se remplaçaient d'un coup sec, ce qui cassait le calme :
 * l'app ressemblait à un diaporama. Maintenant le contenu se pose, comme on
 * respire. C'est subtil et volontaire : rien ne glisse, rien ne rebondit,
 * ça apparaît doucement et ça s'arrête.
 */
export default function Ecran({ children, defilable = false, style }) {
  const apparition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(apparition, {
      toValue: 1,
      duration: 440,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: NATIVE,
    }).start();
  }, [apparition]);

  const monte = apparition.interpolate({
    inputRange: [0, 1],
    outputRange: [12, 0],
  });

  const contenu = (
    <View style={[styles.colonne, defilable ? null : styles.colonnePleine, style]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.fond}>
      <StatusBar barStyle="light-content" backgroundColor={colors.charbon} />
      <Animated.View
        style={[styles.anime, { opacity: apparition, transform: [{ translateY: monte }] }]}
      >
        {defilable ? (
          <ScrollView
            style={styles.defilement}
            contentContainerStyle={styles.contenuDefilant}
            showsVerticalScrollIndicator={false}
          >
            {contenu}
          </ScrollView>
        ) : (
          <View style={styles.centre}>{contenu}</View>
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fond: {
    flex: 1,
    backgroundColor: colors.charbon,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  anime: {
    flex: 1,
  },
  centre: {
    flex: 1,
    alignItems: 'center',
  },
  defilement: {
    flex: 1,
  },
  contenuDefilant: {
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  colonne: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    paddingHorizontal: spacing.md,
  },
  colonnePleine: {
    flex: 1,
  },
});
