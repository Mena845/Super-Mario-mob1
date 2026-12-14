import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type Props = {
  screen: React.ReactNode;
  controls: React.ReactNode;
  levelLabel: string;
  statusLabel: string;
};

export function GameBoyShell({ screen, controls, levelLabel, statusLabel }: Props) {
  return (
    <View style={styles.gameboy}>
      <View style={styles.brandRow}>
        <ThemedText style={styles.brandSmall}>NINTENDO</ThemedText>
      </View>

      <View style={styles.bezel}>
        <View style={styles.bezelTop}>
          <View style={styles.powerWrap}>
            <View style={styles.powerDot} />
            <ThemedText style={styles.powerText}>POWER</ThemedText>
          </View>
          <ThemedText style={styles.dotMatrix}>DOT MATRIX WITH STEREO SOUND</ThemedText>
        </View>

        <View style={styles.screenFrame}>{screen}</View>
        <View style={styles.screenMeta}>
          <ThemedText style={styles.metaText}>{levelLabel}</ThemedText>
          <ThemedText style={styles.metaText}>{statusLabel}</ThemedText>
        </View>
      </View>

      <View style={styles.logoRow}>
        <ThemedText style={styles.logoNintendo}>Nintendo </ThemedText>
        <ThemedText style={styles.logoGameboy}>GAME BOY</ThemedText>
        <ThemedText style={styles.logoTm}> TM</ThemedText>
      </View>

      {controls}

      <View style={styles.speaker}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View key={i} style={[styles.speakerSlot, { marginTop: i * 2 }]} />
        ))}
      </View>
    </View>
  );
}

const GB_BODY = '#d3d1c9';
const GB_BEZEL = '#565a72';

const styles = StyleSheet.create({
  gameboy: {
    backgroundColor: GB_BODY,
    borderRadius: 18,
    borderBottomRightRadius: 56,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    maxWidth: 460,
    width: '100%',
    borderWidth: 1,
    borderColor: '#b8b6ae',
  },
  brandRow: { alignSelf: 'stretch', marginBottom: 4, paddingLeft: 4 },
  brandSmall: { color: '#6a6a78', fontSize: 10, fontWeight: '700', letterSpacing: 2 },
  bezel: {
    backgroundColor: GB_BEZEL,
    borderRadius: 12,
    borderBottomRightRadius: 40,
    paddingTop: 8,
    paddingHorizontal: 18,
    paddingBottom: 10,
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  bezelTop: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch', marginBottom: 8, gap: 10 },
  powerWrap: { flexDirection: 'row', alignItems: 'center', gap: 6, width: 70 },
  powerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#c0392b' },
  powerText: { color: '#b8bccd', fontSize: 7, letterSpacing: 1, fontWeight: '700' },
  dotMatrix: { color: '#b8bccd', fontSize: 7, letterSpacing: 1, fontWeight: '700', flex: 1, textAlign: 'center', marginRight: 30 },
  screenFrame: { backgroundColor: '#7f8c3a', padding: 6, borderRadius: 4, borderWidth: 2, borderColor: '#4e5338' },
  screenMeta: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 8, paddingHorizontal: 2 },
  metaText: { color: '#c8ccda', fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  logoRow: { flexDirection: 'row', alignItems: 'flex-end', alignSelf: 'flex-start', marginTop: 10, marginBottom: 10, marginLeft: 6 },
  logoNintendo: { color: '#3a3f8f', fontSize: 14, fontWeight: '700' },
  logoGameboy: { color: '#3a3f8f', fontSize: 22, fontWeight: '800', fontStyle: 'italic', letterSpacing: -0.5 },
  logoTm: { color: '#3a3f8f', fontSize: 8, fontWeight: '700', marginBottom: 4 },
  speaker: { position: 'absolute', right: 22, bottom: 20, flexDirection: 'row', gap: 6, transform: [{ rotate: '-25deg' }] },
  speakerSlot: { width: 6, height: 56, borderRadius: 3, backgroundColor: '#b5b2a8', borderWidth: 1, borderColor: '#a8a59b' },
});
