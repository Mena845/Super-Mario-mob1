import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { Block, Coin, Enemy, GameStatus, Level, Pickup, Pipe, Player } from '@/game/types';

type Props = {
  level: Level;
  player: Player;
  coins: Coin[];
  enemies: Enemy[];
  blocks: Block[];
  pipes: Pipe[];
  pickups: Pickup[];
  status: GameStatus;
  score: number;
  scale: number;
  cameraX: number;
  viewWidth: number;
  viewHeight: number;
};

function statusText(status: GameStatus) {
  if (status === 'win') return 'COURSE CLEAR!';
  if (status === 'lose') return 'GAME OVER';
  if (status === 'all') return 'YOU WIN!';
  return '';
}

function statusSub(status: GameStatus) {
  if (status === 'win') return 'START = NEXT LEVEL';
  if (status === 'lose') return 'START = RETRY';
  if (status === 'all') return 'START = REPLAY';
  return '';
}

export function GameScreen({ level, player, coins, enemies, blocks, pipes, pickups, status, score, scale, cameraX, viewWidth, viewHeight }: Props) {
  const s = (n: number) => n * scale;
  const sx = (n: number) => (n - cameraX) * scale;
  const worldW = Math.max(level.width, viewWidth);
  const theme = level.theme;

  const sky = theme === 'underground' ? '#0f0f1a' : theme === 'castle' ? '#2a1a2a' : '#5c94fc';
  const groundColor = theme === 'underground' ? '#3a6ea5' : theme === 'castle' ? '#6a6a6a' : '#c86a2a';
  const groundTop = theme === 'underground' ? '#4f8fc8' : theme === 'castle' ? '#8a8a8a' : '#5bb64a';
  const brickColor = theme === 'underground' ? '#2f5f8f' : theme === 'castle' ? '#7a6a6a' : '#b85a2b';
  const brickLine = theme === 'underground' ? '#1f3f63' : theme === 'castle' ? '#4a3e3e' : '#8a3f1a';

  const hills: { x: number; w: number; h: number; color: string }[] = [];
  for (let x = -40; x < worldW + 200; x += 260) {
    if (theme === 'overworld') {
      hills.push({ x, w: 180, h: 90, color: '#4fa64a' });
      hills.push({ x: x + 140, w: 110, h: 55, color: '#66b85f' });
    } else if (theme === 'castle') {
      hills.push({ x, w: 120, h: 70, color: '#3a2f3a' });
    }
  }
  const clouds: { x: number; y: number; w: number }[] = [];
  if (theme === 'overworld') {
    for (let x = 20; x < worldW + 200; x += 220) {
      clouds.push({ x, y: 36, w: 70 });
      clouds.push({ x: x + 110, y: 70, w: 48 });
    }
  }

  return (
    <View style={[styles.world, { width: viewWidth * scale, height: viewHeight * scale, backgroundColor: sky }]}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: sky }]} />

      {clouds.map((c, i) => (
        <View key={`c${i}`} style={{ position: 'absolute', left: sx(c.x), top: s(c.y) }}>
          <View style={[styles.cloud, { width: s(c.w), height: s(18) }]} />
          <View style={[styles.cloudPuff, { width: s(c.w * 0.45), height: s(16), left: s(8), top: -s(8) }]} />
          <View style={[styles.cloudPuff, { width: s(c.w * 0.35), height: s(14), left: s(c.w * 0.45), top: -s(6) }]} />
        </View>
      ))}

      {hills.map((h, i) => (
        <View key={`h${i}`} style={[styles.hill, { left: sx(h.x), top: s(380 - h.h), width: s(h.w), height: s(h.h), backgroundColor: h.color }]}>
          {theme === 'overworld' && (
            <>
              <View style={[styles.hillEye, { left: s(h.w * 0.35), top: s(h.h * 0.35) }]} />
              <View style={[styles.hillEye, { left: s(h.w * 0.58), top: s(h.h * 0.35) }]} />
            </>
          )}
        </View>
      ))}

      {theme === 'underground' && (
        <View style={[styles.ceiling, { height: s(28) }]}>
          {Array.from({ length: Math.ceil(worldW / 32) }).map((_, i) => (
            <View key={i} style={[styles.ceilingBrick, { width: s(32), height: s(28), borderColor: '#1a2a3a' }]} />
          ))}
        </View>
      )}

      {theme === 'castle' && Array.from({ length: Math.ceil(worldW / 160) }).map((_, i) => (
        <View key={`tw${i}`} style={[styles.tower, { left: sx(i * 160 + 40), top: s(160), width: s(50), height: s(220) }]}>
          <View style={[styles.towerTop, { height: s(16) }]} />
        </View>
      ))}

      {level.platforms.map((plat, i) => {
        const isGround = plat.h >= 30;
        return (
          <View
            key={`p${i}`}
            style={[
              styles.platform,
              { left: sx(plat.x), top: s(plat.y), width: s(plat.w), height: s(plat.h), backgroundColor: isGround ? groundColor : brickColor, borderColor: brickLine },
            ]}>
            {isGround ? (
              <View style={{ flex: 1 }}>
                <View style={{ height: Math.max(4, s(6)), backgroundColor: groundTop, borderBottomWidth: 2, borderBottomColor: brickLine }} />
              </View>
            ) : (
              <View style={{ flex: 1 }}>
                <View style={[styles.brickRow, { borderBottomWidth: Math.max(1, s(2)), borderBottomColor: brickLine }]}>
                  <View style={[styles.brickSeg, { borderRightWidth: Math.max(1, s(2)), borderRightColor: brickLine }]} />
                  <View style={styles.brickSeg} />
                </View>
                <View style={styles.brickRow}>
                  <View style={[styles.brickSegHalf, { borderRightWidth: Math.max(1, s(2)), borderRightColor: brickLine }]} />
                  <View style={[styles.brickSeg, { borderRightWidth: Math.max(1, s(2)), borderRightColor: brickLine }]} />
                  <View style={styles.brickSegHalf} />
                </View>
              </View>
            )}
          </View>
        );
      })}

      {blocks.map((b) => (
        <View
          key={`bl${b.id}`}
          style={[
            styles.block,
            b.used ? styles.blockUsed : b.kind === 'question' ? styles.blockQuestion : styles.blockBrick,
            { left: sx(b.x), top: s(b.y), width: s(b.w), height: s(b.h), borderColor: brickLine },
          ]}>
          {!b.used && (
            <ThemedText style={[styles.blockText, { fontSize: Math.max(10, s(16)), lineHeight: Math.max(12, s(18)) }]}>
              {b.kind === 'question' ? '?' : ''}
            </ThemedText>
          )}
          {b.used && <View style={styles.usedInner} />}
          {!b.used && b.kind === 'brick' && <View style={styles.brickDot} />}
        </View>
      ))}

      {pipes.map((p, i) => (
        <View key={`pipe${i}`} style={[styles.pipe, { left: sx(p.x), top: s(p.y), width: s(p.w), height: s(p.h) }]}>
          <View style={[styles.pipeLip, { height: Math.max(10, s(16)) }]} />
          <View style={styles.pipeBody}>
            <View style={[styles.pipeShine, { width: s(8) }]} />
          </View>
        </View>
      ))}

      {pickups.map(
        (pu) =>
          pu.alive && (
            <View key={`pu${pu.id}`} style={[styles.pickup, { left: sx(pu.x), top: s(pu.y), width: s(pu.w), height: s(pu.h) }]}>
              {pu.kind === 'mushroom' ? (
                <View style={styles.mushroom}>
                  <View style={styles.mushroomCap}>
                    <View style={[styles.mushDot, { left: s(4), top: s(3) }]} />
                    <View style={[styles.mushDot, { right: s(4), top: s(5) }]} />
                  </View>
                  <View style={styles.mushroomStem}>
                    <View style={styles.mushEye} />
                    <View style={styles.mushEye} />
                  </View>
                </View>
              ) : (
                <View style={styles.popCoin}>
                  <ThemedText style={[styles.coinText, { fontSize: Math.max(8, s(10)), lineHeight: Math.max(10, s(12)) }]}>$</ThemedText>
                </View>
              )}
            </View>
          )
      )}

      <View style={[styles.flagPole, { left: sx(level.flag.x + 8), top: s(level.flag.y), width: s(4), height: s(level.flag.h) }]} />
      <View style={[styles.flagBall, { left: sx(level.flag.x + 5), top: s(level.flag.y - 8), width: s(10), height: s(10) }]} />
      <View style={[styles.flag, { left: sx(level.flag.x - 14), top: s(level.flag.y + 6), width: s(22), height: s(16) }]} />
      <View style={[styles.flagBase, { left: sx(level.flag.x - 2), top: s(level.flag.y + level.flag.h - 4), width: s(24), height: s(8) }]} />

      {coins.map(
        (c) =>
          !c.taken && (
            <View key={c.id} style={[styles.coin, { left: sx(c.x), top: s(c.y), width: s(c.w), height: s(c.h) }]}>
              <ThemedText style={[styles.coinText, { fontSize: Math.max(8, s(10)), lineHeight: Math.max(10, s(12)) }]}>o</ThemedText>
            </View>
          )
      )}

      {enemies.map(
        (e, i) =>
          e.alive && (
            <View key={i} style={[styles.enemy, { left: sx(e.x), top: s(e.y), width: s(e.w), height: s(e.h) }]}>
              <View style={[styles.enemyBrow, { left: s(5), top: s(7), width: s(8), height: s(3) }]} />
              <View style={[styles.enemyBrow, { right: s(5), top: s(7), width: s(8), height: s(3), transform: [{ scaleX: -1 }] }]} />
              <View style={[styles.enemyEye, { left: s(8), top: s(10), width: s(4), height: s(7) }]} />
              <View style={[styles.enemyEye, { right: s(8), top: s(10), width: s(4), height: s(7) }]} />
              <View style={[styles.enemyFoot, { left: s(1), bottom: -s(2), width: s(12), height: s(6) }]} />
              <View style={[styles.enemyFoot, { right: s(1), bottom: -s(2), width: s(12), height: s(6) }]} />
            </View>
          )
      )}

      <View style={[styles.player, { left: sx(player.x), top: s(player.y), width: s(player.w), height: s(player.h) }]}>
        <View style={[styles.hat, { height: s(10) }]}>
          <View style={[styles.hatLogo, { left: s(8), top: s(2), width: s(8), height: s(6) }]}>
            <ThemedText style={[styles.hatLogoText, { fontSize: Math.max(5, s(6)), lineHeight: Math.max(6, s(7)) }]}>M</ThemedText>
          </View>
        </View>
        <View style={[styles.capBrim, { top: s(8), width: s(12), height: s(4), right: -s(2) }]} />
        <View style={[styles.face, { height: s(9) }]}>
          <View style={[styles.eye, { right: s(4), top: s(2), width: s(3), height: s(4) }]} />
          <View style={[styles.nose, { right: -s(1), top: s(3), width: s(5), height: s(4) }]} />
          <View style={[styles.moustache, { right: s(0), bottom: s(1), width: s(10), height: s(3) }]} />
          <View style={[styles.ear, { left: s(2), top: s(3), width: s(3), height: s(4) }]} />
        </View>
        <View style={styles.body}>
          <View style={[styles.shirt, { height: s(5) }]} />
          <View style={[styles.overall, { top: s(3), left: s(5), width: s(16), height: s(player.big ? 20 : 12) }]}>
            <View style={[styles.strap, { left: s(2), top: -s(3), width: s(3), height: s(6) }]} />
            <View style={[styles.strap, { right: s(2), top: -s(3), width: s(3), height: s(6) }]} />
            <View style={[styles.button, { left: s(3), top: s(2), width: s(2), height: s(2) }]} />
            <View style={[styles.button, { right: s(3), top: s(2), width: s(2), height: s(2) }]} />
          </View>
        </View>
        <View style={styles.legs}>
          <View style={[styles.leg, { width: s(9) }]} />
          <View style={[styles.leg, { width: s(9) }]} />
        </View>
        <View style={styles.shoes}>
          <View style={[styles.shoe, { width: s(13), height: s(5) }]} />
          <View style={[styles.shoe, { width: s(13), height: s(5) }]} />
        </View>
      </View>

      <View style={styles.hud}>
        <ThemedText style={styles.hudText}>MARIO</ThemedText>
        <ThemedText style={styles.hudText}>{String(score).padStart(6, '0')}</ThemedText>
        <ThemedText style={styles.hudText}>WORLD</ThemedText>
        <ThemedText style={styles.hudText}>{level.name}</ThemedText>
      </View>

      {status !== 'play' && (
        <View style={styles.overlay}>
          <ThemedText style={styles.overlayText}>{statusText(status)}</ThemedText>
          <ThemedText style={styles.overlaySub}>SCORE {String(score).padStart(6, '0')}</ThemedText>
          <ThemedText style={styles.overlaySub}>{statusSub(status)}</ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  world: { overflow: 'hidden', position: 'relative' },
  cloud: { backgroundColor: '#fff', borderRadius: 10 },
  cloudPuff: { position: 'absolute', backgroundColor: '#fff', borderRadius: 10 },
  hill: { position: 'absolute', borderTopLeftRadius: 120, borderTopRightRadius: 120 },
  hillEye: { position: 'absolute', width: 8, height: 12, backgroundColor: '#2f7d2f', borderRadius: 6 },
  ceiling: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', backgroundColor: '#1a2a44' },
  ceilingBrick: { backgroundColor: '#2a3f5f', borderWidth: 1 },
  tower: { position: 'absolute', backgroundColor: '#4a3a4a', borderWidth: 2, borderColor: '#2f2230' },
  towerTop: { backgroundColor: '#5a4a5a', borderBottomWidth: 2, borderBottomColor: '#2f2230' },
  platform: { position: 'absolute', overflow: 'hidden', borderWidth: 1 },
  brickRow: { flex: 1, flexDirection: 'row' },
  brickSeg: { flex: 1, backgroundColor: 'transparent' },
  brickSegHalf: { flex: 0.5, backgroundColor: 'transparent' },
  block: { position: 'absolute', borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  blockQuestion: { backgroundColor: '#f4b41a' },
  blockBrick: { backgroundColor: '#b85a2b' },
  blockUsed: { backgroundColor: '#9a7a52' },
  blockText: { color: '#7a3a00', fontWeight: '900' },
  usedInner: { width: '60%', height: '60%', backgroundColor: '#7a5a3a', borderRadius: 2 },
  brickDot: { position: 'absolute', width: 3, height: 3, backgroundColor: '#7a3a1a', top: 3, left: 3 },
  pipe: { position: 'absolute' },
  pipeLip: { backgroundColor: '#43c952', borderWidth: 2, borderColor: '#1f7f2a', borderRadius: 2 },
  pipeBody: { flex: 1, backgroundColor: '#2faa3a', borderLeftWidth: 2, borderRightWidth: 2, borderBottomWidth: 2, borderColor: '#1f7f2a', marginHorizontal: 3 },
  pipeShine: { position: 'absolute', left: 6, top: 4, bottom: 4, backgroundColor: '#6adf75', opacity: 0.6, borderRadius: 2 },
  pickup: { position: 'absolute' },
  mushroom: { flex: 1 },
  mushroomCap: { flex: 1, backgroundColor: '#e52521', borderTopLeftRadius: 14, borderTopRightRadius: 14, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
  mushDot: { position: 'absolute', width: 6, height: 6, backgroundColor: '#fff', borderRadius: 3 },
  mushroomStem: { height: 10, backgroundColor: '#f5deb3', marginHorizontal: 4, borderBottomLeftRadius: 3, borderBottomRightRadius: 3, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  mushEye: { width: 2, height: 4, backgroundColor: '#222' },
  popCoin: { flex: 1, backgroundColor: '#f6c84c', borderWidth: 2, borderColor: '#d18b1f', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  flagPole: { position: 'absolute', backgroundColor: '#e8e8e8' },
  flagBall: { position: 'absolute', backgroundColor: '#7cff7c', borderRadius: 5 },
  flag: { position: 'absolute', backgroundColor: '#58d858', borderTopLeftRadius: 2, borderBottomLeftRadius: 2 },
  flagBase: { position: 'absolute', backgroundColor: '#7a5a3a', borderRadius: 2 },
  coin: { position: 'absolute', backgroundColor: '#f6c84c', borderWidth: 2, borderColor: '#d18b1f', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  coinText: { color: '#a85a00', fontWeight: '900' },
  enemy: { position: 'absolute', backgroundColor: '#b85a2a', borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomLeftRadius: 6, borderBottomRightRadius: 6 },
  enemyBrow: { position: 'absolute', backgroundColor: '#1f1f1f', borderRadius: 2 },
  enemyEye: { position: 'absolute', backgroundColor: '#fff', borderRadius: 2 },
  enemyFoot: { position: 'absolute', backgroundColor: '#1f1f1f', borderRadius: 4 },
  player: { position: 'absolute' },
  hat: { backgroundColor: '#e52521', borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomLeftRadius: 2, borderBottomRightRadius: 2 },
  hatLogo: { position: 'absolute', backgroundColor: '#fff', borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  hatLogoText: { color: '#e52521', fontWeight: '900' },
  capBrim: { position: 'absolute', backgroundColor: '#c61d1a', borderRadius: 2 },
  face: { backgroundColor: '#f5c89a' },
  eye: { position: 'absolute', backgroundColor: '#1f1f1f', borderRadius: 2 },
  nose: { position: 'absolute', backgroundColor: '#e8ad72', borderRadius: 3 },
  moustache: { position: 'absolute', backgroundColor: '#5a2d0c', borderRadius: 2 },
  ear: { position: 'absolute', backgroundColor: '#eebf8e', borderRadius: 2 },
  body: { flex: 1, backgroundColor: '#2f57d6', position: 'relative' },
  shirt: { backgroundColor: '#e52521' },
  overall: { position: 'absolute', backgroundColor: '#2f57d6', borderRadius: 2 },
  strap: { position: 'absolute', backgroundColor: '#2f57d6' },
  button: { position: 'absolute', backgroundColor: '#ffd35a', borderRadius: 2 },
  legs: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 2, height: 6 },
  leg: { height: 6, backgroundColor: '#2f57d6', borderRadius: 1 },
  shoes: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -1 },
  shoe: { backgroundColor: '#6b3a1e', borderRadius: 3 },
  hud: { position: 'absolute', top: 6, left: 8, right: 8, zIndex: 30, flexDirection: 'row', justifyContent: 'space-between' },
  hudText: { color: '#fff', fontSize: 8, fontWeight: '900', letterSpacing: 0.5, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 0 },
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', gap: 6, zIndex: 40 },
  overlayText: { color: '#fff', fontSize: 20, fontWeight: '900', letterSpacing: 1, textAlign: 'center' },
  overlaySub: { color: '#ffe28a', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
});
