import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Controls } from '@/components/gameboy/Controls';
import { GameBoyShell } from '@/components/gameboy/GameBoyShell';
import { GameScreen } from '@/components/gameboy/GameScreen';
import { VIEW } from '@/game/constants';
import { useMarioGame } from '@/hooks/use-mario-game';

function getScale(width: number, height: number) {
  const topBar = Platform.OS === 'web' ? 90 : 0;
  const availW = Math.max(220, width - 48);
  const availH = Math.max(180, height - topBar - 360);
  return Math.max(0.42, Math.min(availW / VIEW.width, availH / VIEW.height));
}

export default function HomeScreen() {
  const win = useWindowDimensions();
  const game = useMarioGame();
  const scale = getScale(win.width, win.height);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <GameBoyShell
          levelLabel={`WORLD ${game.level.name}`}
          statusLabel={game.status === 'play' ? 'PLAY' : game.status.toUpperCase()}
          screen={
            <GameScreen
              level={game.level}
              player={game.player}
              coins={game.coins}
              enemies={game.enemies}
              blocks={game.blocks}
              pipes={game.pipes}
              pickups={game.pickups}
              status={game.status}
              score={game.score}
              scale={scale}
              cameraX={game.cameraX}
              viewWidth={game.view.width}
              viewHeight={game.view.height}
            />
          }
          controls={
            <Controls
              onLeftIn={() => game.actions.setLeft(true)}
              onLeftOut={() => game.actions.setLeft(false)}
              onRightIn={() => game.actions.setRight(true)}
              onRightOut={() => game.actions.setRight(false)}
              onJump={game.actions.jump}
              onSelect={game.actions.reset}
              onStart={game.actions.jump}
            />
          }
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#9a9892' },
  safeArea: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 8 },
});
      