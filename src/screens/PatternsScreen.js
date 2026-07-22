import { StyleSheet, Text, View } from 'react-native';
import Ecran from '../components/Ecran';
import Orb from '../components/Orb';
import { BoutonPlein } from '../components/Bouton';
import { MINIMUM_ANALYSE, analyserEnvies } from '../patterns';
import { alpha, colors, spacing, type } from '../theme';

/**
 * La cartographie des envies.
 *
 * L'écran ne montre jamais un motif tiré de deux observations. Tant qu'il
 * n'y a pas assez de matière, il le dit et il attend. Et chaque constat
 * porte son effectif, pour qu'on puisse juger de ce qu'il vaut.
 */
export default function PatternsScreen({ envies, onFermer }) {
  const analyse = analyserEnvies(envies);

  if (!analyse.assezDeDonnees) {
    return (
      <Ecran defilable>
        <View style={styles.entete}>
          <Orb color={colors.cendre} size={84} breath={8000} amplitude={0.4} />
        </View>

        <Text style={styles.titre}>Pas encore assez pour dire quelque chose.</Text>
        <Text style={styles.corps}>
          Il faut {MINIMUM_ANALYSE} envies enregistrées pour commencer à voir des
          habitudes. Tu en as {analyse.total}, il en manque {analyse.manquantes}.
        </Text>
        <Text style={styles.corps}>
          On pourrait déjà tracer des courbes avec ce qu'on a, mais elles
          diraient n'importe quoi. Une tendance tirée de deux fois, ce n'est
          pas une tendance.
        </Text>

        <BoutonPlein onPress={onFermer} teinte={colors.sauge} style={styles.action}>
          Revenir
        </BoutonPlein>
      </Ecran>
    );
  }

  return (
    <Ecran defilable>
      <Text style={styles.titreHaut}>Ce qu'on voit</Text>
      <Text style={styles.sous}>
        À partir de tes {analyse.total} envies enregistrées. Rien n'est deviné,
        tout vient de ce que tu as noté.
      </Text>

      {analyse.constats.length > 0 ? (
        <View style={styles.constats}>
          {analyse.constats.map((constat) => (
            <View
              key={constat.id}
              style={[styles.constat, { borderLeftColor: alpha(constat.teinte, 0.6) }]}
            >
              <Text style={styles.constatTitre}>{constat.titre}</Text>
              <Text style={styles.constatDetail}>{constat.detail}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.corps}>
          Tes envies sont réparties trop également pour qu'on en tire quoi que
          ce soit. Ce n'est pas un problème : ça veut juste dire qu'aucun
          moment ne domine chez toi.
        </Text>
      )}

      <View style={styles.separateur} />

      <Text style={styles.section}>Quand elles arrivent</Text>
      <Barres
        lignes={analyse.repartitionMoment.map((m) => ({
          cle: m.id,
          nom: m.nom.replace(/^(le |la |l')/, ''),
          effectif: m.effectif,
          teinte: colors.ambre,
        }))}
        total={analyse.total}
      />

      <View style={styles.separateur} />

      <Text style={styles.section}>Quels jours</Text>
      <Barres
        lignes={analyse.repartitionJour.map((j) => ({
          cle: String(j.id),
          nom: j.nom,
          effectif: j.effectif,
          teinte: colors.sauge,
        }))}
        total={analyse.total}
      />

      <View style={styles.separateur} />

      <Text style={styles.section}>Ce qu'il y a derrière</Text>
      <Barres
        lignes={analyse.repartitionCause.map((c) => ({
          cle: c.id,
          nom: c.nom,
          effectif: c.effectif,
          teinte: c.teinte,
        }))}
        total={analyse.total}
      />

      {analyse.efficacite.length > 0 ? (
        <>
          <View style={styles.separateur} />
          <Text style={styles.section}>Ce qui marche le mieux chez toi</Text>
          <Text style={styles.sectionAide}>
            De combien de crans l'envie baisse en moyenne, selon la cause
            choisie. Seules les causes mesurées au moins trois fois figurent
            ici.
          </Text>

          {analyse.efficacite.map((e) => (
            <View key={e.id} style={styles.ligneEfficacite}>
              <Text style={styles.efficaciteNom}>{e.nom}</Text>
              <Text style={[styles.efficaciteChiffre, { color: e.teinte }]}>
                {e.baisse > 0 ? '−' : ''}
                {Math.abs(e.baisse).toFixed(1)}
              </Text>
              <Text style={styles.efficaciteEffectif}>sur {e.effectif}</Text>
            </View>
          ))}
        </>
      ) : null}

      <Text style={styles.mention}>
        Ces observations valent ce que valent tes notes. Elles décrivent ce que
        tu as enregistré, pas ce que tu vis.
      </Text>

      <BoutonPlein onPress={onFermer} teinte={colors.sauge} style={styles.action}>
        Revenir
      </BoutonPlein>
    </Ecran>
  );
}

/** Des barres simples, avec l'effectif écrit à côté. Jamais de pourcentage
 *  seul : cinquante pour cent de quatre, ça ne veut rien dire. */
function Barres({ lignes, total }) {
  const maximum = Math.max(1, ...lignes.map((l) => l.effectif));

  return (
    <View>
      {lignes.map((ligne) => (
        <View key={ligne.cle} style={styles.ligne}>
          <Text style={styles.ligneNom}>{ligne.nom}</Text>
          <View style={styles.rail}>
            <View
              style={[
                styles.jus,
                {
                  width: `${(ligne.effectif / maximum) * 100}%`,
                  backgroundColor: ligne.teinte,
                  opacity: ligne.effectif === 0 ? 0 : 1,
                },
              ]}
            />
          </View>
          <Text style={styles.ligneEffectif}>{ligne.effectif}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  entete: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  titre: {
    ...type.question,
    fontSize: 26,
    lineHeight: 35,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  titreHaut: {
    ...type.question,
    marginTop: spacing.lg,
  },
  sous: {
    ...type.corps,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  corps: {
    ...type.murmure,
    marginBottom: spacing.md,
  },
  constats: {
    gap: spacing.md,
  },
  constat: {
    borderLeftWidth: 2,
    paddingLeft: spacing.md,
  },
  constatTitre: {
    ...type.consigne,
    fontSize: 20,
    lineHeight: 28,
  },
  constatDetail: {
    ...type.corps,
    fontSize: 12,
    color: alpha(colors.cendre, 0.75),
    marginTop: 2,
  },
  separateur: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.charbonBord,
    marginVertical: spacing.lg,
  },
  section: {
    ...type.etiquette,
    marginBottom: spacing.sm,
  },
  sectionAide: {
    ...type.corps,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: spacing.sm,
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs + 2,
  },
  ligneNom: {
    ...type.corps,
    fontSize: 13,
    width: 96,
  },
  rail: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: alpha(colors.cendre, 0.14),
    overflow: 'hidden',
  },
  jus: {
    height: '100%',
    borderRadius: 3,
  },
  ligneEffectif: {
    ...type.chiffre,
    color: colors.cendre,
    width: 26,
    textAlign: 'right',
  },
  ligneEfficacite: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingVertical: spacing.xs + 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.charbonBord,
  },
  efficaciteNom: {
    ...type.corps,
    fontSize: 15,
    color: colors.ivoire,
    flex: 1,
  },
  efficaciteChiffre: {
    fontFamily: type.question.fontFamily,
    fontSize: 22,
    marginRight: spacing.sm,
  },
  efficaciteEffectif: {
    ...type.corps,
    fontSize: 12,
    color: alpha(colors.cendre, 0.7),
    width: 48,
    textAlign: 'right',
  },
  mention: {
    ...type.corps,
    fontSize: 12,
    lineHeight: 18,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  action: {
    marginBottom: spacing.lg,
  },
});
