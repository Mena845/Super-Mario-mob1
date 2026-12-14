import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type Props = {
  onLeftIn: () => void;
  onLeftOut: () => void;
  onRightIn: () => void;
  onRightOut: () => void;
  onJump: () => void;
  onSelect: () => void;
  onStart: () => void;
};

export function Controls({ onLeftIn, onLeftOut, onRightIn, onRightOut, onJump, onSelect, onStart }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.controlsRow}>
        <View style={styles.dpad}>
          <View style={styles.dpadRow}>
            <View style={styles.dpadEmpty} />
            <Pressable onPress={onJump} style={({ pressed }) => [styles.dpadPad, styles.dpadBtn, pressed && styles.pressedDark]}>
              <ThemedText style={styles.dpadArrow}>▲</ThemedText>
            </Pressable>
            <View style={styles.dpadEmpty} />
          </View>
          <View style={styles.dpadRow}>
            <Pressable onPressIn={onLeftIn} onPressOut={onLeftOut} style={({ pressed }) => [styles.dpadPad, styles.dpadBtn, pressed && styles.pressedDark]}>
              <ThemedText style={styles.dpadArrow}>◀</ThemedText>
            </Pressable>
            <View style={styles.dpadCenter}>
              <View style={styles.dpadCenterDot} />
            </View>
            <Pressable onPressIn={onRightIn} onPressOut={onRightOut} style={({ pressed }) => [styles.dpadPad, styles.dpadBtn, pressed && styles.pressedDark]}>
              <ThemedText style={styles.dpadArrow}>▶</ThemedText>
            </Pressable>
          </View>
          <View style={styles.dpadRow}>
            <View style={styles.dpadEmpty} />
            <Pressable onPress={onJump} style={({ pressed }) => [styles.dpadPad, styles.dpadBtn, pressed && styles.pressedDark]}>
              <ThemedText style={styles.dpadArrow}>▼</ThemedText>
            </Pressable>
            <View style={styles.dpadEmpty} />
          </View>
        </View>

        <View style={styles.abArea}>
          <View style={styles.abButtons}>
            <View style={styles.abBtnWrap}>
              <Pressable onPress={onJump} style={({ pressed }) => [styles.roundBtn, pressed && styles.pressedBtn]} />
              <ThemedText style={styles.roundBtnLabel}>B</ThemedText>
            </View>
            <View style={[styles.abBtnWrap, styles.abBtnA]}>
              <Pressable onPress={onJump} style={({ pressed }) => [styles.roundBtn, pressed && styles.pressedBtn]} />
              <ThemedText style={styles.roundBtnLabel}>A</ThemedText>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.startRow}>
        <Pressable onPress={onSelect} style={({ pressed }) => [styles.pillWrap, pressed && styles.pressedPill]}>
          <View style={styles.pill} />
          <ThemedText style={styles.pillLabel}>SELECT</ThemedText>
        </Pressable>
        <Pressable onPress={onStart} style={({ pressed }) => [styles.pillWrap, pressed && styles.pressedPill]}>
          <View style={styles.pill} />
          <ThemedText style={styles.pillLabel}>START</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const GB_DARK = '#2f2f2f';
const GB_ACCENT = '#8b1d4a';

const styles = StyleSheet.create({
  wrap: { alignSelf: 'stretch' },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'stretch', paddingHorizontal: 6, marginTop: 6, marginBottom: 14 },
  dpad: { width: 132, height: 132 },
  dpadRow: { flexDirection: 'row' },
  dpadEmpty: { width: 44, height: 44 },
  dpadPad: { width: 44, height: 44, backgroundColor: GB_DARK, alignItems: 'center', justifyContent: 'center' },
  dpadBtn: { borderRadius: 4 },
  dpadCenter: { width: 44, height: 44, backgroundColor: GB_DARK, alignItems: 'center', justifyContent: 'center' },
  dpadCenterDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#3a3a3a' },
  dpadArrow: { color: '#6a6a6a', fontSize: 14, fontWeight: '700' },
  pressedDark: { backgroundColor: '#1a1a1a' },
  abArea: { alignItems: 'center', justifyContent: 'center', paddingRight: 6 },
  abButtons: { flexDirection: 'row', alignItems: 'flex-end', gap: 16, transform: [{ rotate: '-25deg' }] },
  abBtnWrap: { alignItems: 'center', gap: 8 },
  abBtnA: { marginBottom: 18 },
  roundBtn: { width: 54, height: 54, borderRadius: 27, backgroundColor: GB_ACCENT, shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 3, shadowOffset: { width: 1, height: 2 }, elevation: 4 },
  roundBtnLabel: { color: '#5a4a78', fontSize: 13, fontWeight: '800' },
  pressedBtn: { opacity: 0.8, transform: [{ scale: 0.96 }] },
  startRow: { flexDirection: 'row', gap: 18, marginBottom: 10, justifyContent: 'center' },
  pillWrap: { alignItems: 'center', gap: 6, transform: [{ rotate: '-25deg' }] },
  pill: { width: 44, height: 12, borderRadius: 6, backgroundColor: '#7a7285' },
  pillLabel: { color: '#3a3f8f', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  pressedPill: { opacity: 0.7 },
});
