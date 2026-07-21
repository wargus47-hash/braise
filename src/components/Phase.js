import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { vibrer } from './Bouton';
import { MAX_WIDTH, alpha, colors, spacing, type } from '../theme';

/**
 * La chronologie du sevrage, étape par étape.
 *
 * Elle affiche l'étape en cours, mais on peut faire glisser pour voir celles
 * d'avant et celles d'après. Un premier test l'a montré : les points en haut
 * à droite ressemblent à un carrousel, donc les gens essaient de glisser.
 * Ne rien faire aurait été une promesse non tenue. Et voir la suite est
 * utile en soi : savoir que le pire dure trois jours change la façon de le
 * traverser.
 *
 * Les points sont aussi cliquables, pour ceux qui sont sur un ordinateur et
 * n'ont pas de doigt à faire glisser.
 */
export default function Phase({ phases, indexActuel }) {
  const { width: fenetre } = useWindowDimensions();

  // La largeur d'une carte est celle de la colonne de contenu. On la calcule
  // tout de suite à partir de la fenêtre, pour que les cartes soient déjà à
  // la bonne taille au premier rendu, puis la mesure réelle vient l'affiner.
  // Attendre la mesure laissait le bloc vide, et un conteneur vide n'a pas
  // de taille à observer.
  const estimation = Math.min(fenetre, MAX_WIDTH) - spacing.md * 2;
  const [mesure, setMesure] = useState(0);
  const largeur = mesure > 0 ? mesure : Math.max(estimation, 200);

  const [visible, setVisible] = useState(indexActuel);
  const defilement = useRef(null);

  // On se place sur l'étape en cours plutôt que sur la première.
  useEffect(() => {
    defilement.current?.scrollTo({ x: indexActuel * largeur, animated: false });
    setVisible(indexActuel);
  }, [largeur, indexActuel]);

  const surDefilement = (evenement) => {
    const index = Math.round(evenement.nativeEvent.contentOffset.x / largeur);
    if (index !== visible && index >= 0 && index < phases.length) {
      setVisible(index);
    }
  };

  const allerA = (index) => {
    vibrer();
    defilement.current?.scrollTo({ x: index * largeur, animated: true });
    setVisible(index);
  };

  const phaseVisible = phases[visible] ?? phases[indexActuel];

  return (
    <View>
      <View style={styles.barre}>
        <Text style={[styles.etiquette, { color: phaseVisible.teinte }]}>
          {phaseVisible.etiquette}
        </Text>

        <View style={styles.points}>
          {phases.map((phase, index) => (
            <Pressable
              key={phase.id}
              onPress={() => allerA(index)}
              hitSlop={8}
              style={[
                styles.point,
                index === indexActuel && { backgroundColor: alpha(phase.teinte, 0.55) },
                index === visible && [styles.pointVu, { backgroundColor: phaseVisible.teinte }],
              ]}
            />
          ))}
        </View>
      </View>

      <View
        onLayout={(e) => {
          const mesuree = Math.round(e.nativeEvent.layout.width);
          if (mesuree > 0 && mesuree !== mesure) setMesure(mesuree);
        }}
      >
        <ScrollView
          ref={defilement}
          horizontal
          pagingEnabled
          snapToInterval={largeur}
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          onScroll={surDefilement}
          scrollEventThrottle={32}
        >
          {phases.map((phase, index) => (
            <Carte
              key={phase.id}
              phase={phase}
              largeur={largeur}
              statut={
                index === indexActuel ? 'actuelle' : index < indexActuel ? 'passee' : 'avenir'
              }
            />
          ))}
        </ScrollView>
      </View>

      <Text style={styles.aide}>
        Fais glisser pour voir les autres étapes.
      </Text>
    </View>
  );
}

function Carte({ phase, largeur, statut }) {
  const eteinte = statut !== 'actuelle';

  return (
    <View style={{ width: largeur }}>
      <View
        style={[
          styles.carte,
          {
            borderColor: alpha(phase.teinte, eteinte ? 0.18 : 0.35),
            opacity: eteinte ? 0.72 : 1,
          },
        ]}
      >
        {statut === 'actuelle' ? (
          <Text style={[styles.marqueur, { color: phase.teinte }]}>Tu es ici</Text>
        ) : (
          <Text style={styles.marqueur}>
            {statut === 'passee' ? 'Déjà passé' : 'Plus tard'}
          </Text>
        )}

        <Text style={styles.titre}>{phase.titre}</Text>
        <Text style={styles.corps}>{phase.corps}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barre: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  etiquette: {
    ...type.etiquette,
    flexShrink: 1,
    paddingRight: spacing.sm,
  },
  points: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  point: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: alpha(colors.cendre, 0.25),
  },
  pointVu: {
    width: 16,
  },
  carte: {
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.md,
    backgroundColor: colors.charbonClair,
    minHeight: 200,
  },
  marqueur: {
    ...type.etiquette,
    fontSize: 10,
    color: alpha(colors.cendre, 0.7),
    marginBottom: spacing.xs,
  },
  titre: {
    fontFamily: type.consigne.fontFamily,
    fontSize: 20,
    lineHeight: 28,
    color: colors.ivoire,
    marginBottom: spacing.xs,
  },
  corps: {
    ...type.corps,
    fontSize: 14,
    lineHeight: 21,
  },
  aide: {
    ...type.corps,
    fontSize: 12,
    lineHeight: 18,
    color: alpha(colors.cendre, 0.7),
    marginTop: spacing.xs,
  },
});
