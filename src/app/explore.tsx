import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ThemedText type="subtitle">Comment jouer</ThemedText>
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold">Objectif</ThemedText>
          <ThemedText type="small">Traverse 3 niveaux, collecte les pièces, évite les ennemis et touche le drapeau.</ThemedText>
          <ThemedText type="smallBold" style={styles.mt}>Contrôles Game Boy</ThemedText>
          <ThemedText type="small">D-pad ◀ ▶ : bouger. ▲/▼/A/B : sauter.</ThemedText>
          <ThemedText type="small">START : niveau suivant / recommencer. SELECT : reset du niveau.</ThemedText>
          <ThemedText type="smallBold" style={styles.mt}>Clavier (web)</ThemedText>
          <ThemedText type="small">Flèches ou A/D pour bouger, Espace/W/↑ pour sauter, R pour recommencer.</ThemedText>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, padding: Spacing.four, gap: Spacing.three, paddingBottom: BottomTabInset + Spacing.three },
  card: { padding: Spacing.four, borderRadius: 12, gap: Spacing.one },
  mt: { marginTop: Spacing.two },
});
