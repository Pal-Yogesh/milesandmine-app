import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { StarrySky } from '@/components/ui/starry-sky';
import { LogoTileColor } from '@/constants/theme';
import { useColors } from '@/providers/theme-context';

const FLIGHT_DELAY_MS = 500;
const FLIGHT_MS = 1900;
const BEAT_SCALE = 1.035;

/** Measured on the logo artwork. */
const PLANE_RATIO = 214 / 188;
const CITY_RATIO = 300 / 360;

/** Where along the flight the dots of each trail sit. They stop before the moon. */
const TRAIL = [0.1, 0.18, 0.26, 0.34, 0.42, 0.5] as const;
const DOT_SIZE = 5;

type Point = { x: number; y: number };
type Path = { from: Point; bend: Point; to: Point };

function along(from: number, bend: number, to: number, t: number) {
  'worklet';
  return (1 - t) * (1 - t) * from + 2 * (1 - t) * t * bend + t * t * to;
}

type MeetingSceneProps = { width: number; height: number; topInset: number };

/** A paper plane leaves each of two distant homes. They meet on the moon and form the logo's heart. */
export function MeetingScene({ width, height, topInset }: MeetingSceneProps) {
  const colors = useColors();
  const isMotionReduced = useReducedMotion();
  const flight = useSharedValue(isMotionReduced ? 1 : 0);
  const beat = useSharedValue(0);

  useEffect(() => {
    if (isMotionReduced) return;
    flight.set(
      withDelay(
        FLIGHT_DELAY_MS,
        withTiming(1, { duration: FLIGHT_MS, easing: Easing.inOut(Easing.cubic) }),
      ),
    );
    const heartbeat = withSequence(
      withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
      withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
    );
    beat.set(withDelay(FLIGHT_DELAY_MS + FLIGHT_MS, withRepeat(heartbeat, -1)));
  }, [isMotionReduced, flight, beat]);

  const halo = useAnimatedStyle(() => ({
    opacity: interpolate(flight.get(), [0, 1], [0.3, 0.6]) + beat.get() * 0.25,
    transform: [{ scale: 1 + beat.get() * 0.06 }],
  }));
  const moonBeat = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + beat.get() * (BEAT_SCALE - 1) }],
  }));

  const home = Math.min(width * 0.27, height * 0.3, 190);
  const homeBottom = height * 0.12;
  const homeEdge = width * 0.05;
  const skyHeight = height - homeBottom - home * 0.75 - topInset;
  const moon = Math.min(width * 0.52, skyHeight, 300);
  const center = { x: width / 2, y: topInset + skyHeight / 2 };
  const planeWidth = moon * 0.42;
  const roof = height - homeBottom - home * 0.7;

  const leftPath: Path = {
    from: { x: homeEdge + home / 2, y: roof },
    bend: { x: width * 0.12, y: center.y },
    to: { x: center.x - planeWidth / 2, y: center.y },
  };
  const rightPath: Path = {
    from: { x: width - homeEdge - home / 2, y: roof },
    bend: { x: width * 0.88, y: center.y },
    to: { x: center.x + planeWidth / 2, y: center.y },
  };

  const haloSize = moon * 2;

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.scene}>
      <Image
        source={require('@/assets/images/welcome/horizon.png')}
        resizeMode="stretch"
        style={[styles.ground, { width, height, tintColor: colors.hero }]}
      />
      <StarrySky hasLights={false} />

      <Animated.Image
        source={require('@/assets/images/welcome/halo.png')}
        style={[
          styles.placed,
          {
            left: center.x - haloSize / 2,
            top: center.y - haloSize / 2,
            width: haloSize,
            height: haloSize,
            tintColor: colors.glow,
          },
          halo,
        ]}
      />
      <Animated.View
        style={[
          styles.placed,
          {
            left: center.x - moon / 2,
            top: center.y - moon / 2,
            width: moon,
            height: moon,
            borderRadius: moon / 2,
            backgroundColor: LogoTileColor,
          },
          moonBeat,
        ]}
      />

      <Image
        source={require('@/assets/images/welcome/hills-far.png')}
        resizeMode="stretch"
        style={[styles.ground, { width, height: height * 0.3, tintColor: colors.surface }]}
      />
      <Image
        source={require('@/assets/images/welcome/home-city.png')}
        style={[
          styles.placed,
          { left: homeEdge, bottom: homeBottom, width: home, height: home / CITY_RATIO },
        ]}
      />
      <Image
        source={require('@/assets/images/welcome/home-cottage.png')}
        style={[
          styles.placed,
          { right: homeEdge, bottom: homeBottom, width: home, height: home },
        ]}
      />
      {/* The near hills have the page colour, so the scene runs into the text below. */}
      <Image
        source={require('@/assets/images/welcome/hills-near.png')}
        resizeMode="stretch"
        style={[styles.ground, { width, height: height * 0.17, tintColor: colors.background }]}
      />

      {[leftPath, rightPath].map((path) =>
        TRAIL.map((at) => (
          <TrailDot key={`${path.from.x}-${at}`} at={at} path={path} flight={flight} />
        )),
      )}
      <Plane side="left" path={leftPath} width={planeWidth} flight={flight} />
      <Plane side="right" path={rightPath} width={planeWidth} flight={flight} />
    </View>
  );
}

type PlaneProps = {
  side: 'left' | 'right';
  path: Path;
  width: number;
  flight: SharedValue<number>;
};

function Plane({ side, path, width, flight }: PlaneProps) {
  const height = width / PLANE_RATIO;
  const tilt = side === 'left' ? -28 : 28;

  const move = useAnimatedStyle(() => {
    const t = flight.get();
    return {
      opacity: interpolate(t, [0, 0.08], [0, 1], 'clamp'),
      transform: [
        { translateX: along(path.from.x, path.bend.x, path.to.x, t) - width / 2 },
        { translateY: along(path.from.y, path.bend.y, path.to.y, t) - height / 2 },
        { rotate: `${interpolate(t, [0, 1], [tilt, 0])}deg` },
        { scale: interpolate(t, [0, 1], [0.3, 1]) },
      ],
    };
  });

  return (
    <Animated.Image
      source={
        side === 'left'
          ? require('@/assets/images/welcome/plane-left.png')
          : require('@/assets/images/welcome/plane-right.png')
      }
      style={[styles.origin, { width, height }, move]}
    />
  );
}

/** Lights up once the plane has passed. */
function TrailDot({ at, path, flight }: { at: number; path: Path; flight: SharedValue<number> }) {
  const { glow } = useColors();
  const light = useAnimatedStyle(() => ({
    opacity: interpolate(flight.get(), [at, at + 0.15], [0, 0.75], 'clamp'),
  }));

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          left: along(path.from.x, path.bend.x, path.to.x, at) - DOT_SIZE / 2,
          top: along(path.from.y, path.bend.y, path.to.y, at) - DOT_SIZE / 2,
          backgroundColor: glow,
        },
        light,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  scene: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  ground: { position: 'absolute', left: 0, bottom: 0 },
  placed: { position: 'absolute' },
  origin: { position: 'absolute', left: 0, top: 0 },
  dot: { position: 'absolute', width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE / 2 },
});
