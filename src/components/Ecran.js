import { Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { MAX_WIDTH, colors, spacing } from '../theme';

/**
 * Le cadre commun à tous les écrans : fond charbon, colonne centrée,
 * marges respirantes. Rien d'autre.
 */
export default function Ecran({ children, defilable = false, style }) {
  const contenu = (
    <View style={[styles.colonne, defilable ? null : styles.colonnePleine, style]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.fond}>
      <StatusBar barStyle="light-content" backgroundColor={colors.charbon} />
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fond: {
    flex: 1,
    backgroundColor: colors.charbon,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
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
