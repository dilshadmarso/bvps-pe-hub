import { useEffect, useMemo } from 'react';
import type { CSSProperties } from 'react';
import type { WeatherSnapshot } from '../../data/types';

type WeatherIntroProps = {
  weather: WeatherSnapshot;
  reducedMotion: boolean;
  onComplete: () => void;
};

type SceneType = 'sunny' | 'cloudy' | 'rain' | 'storm' | 'haze';

type RainStyle = CSSProperties & {
  '--x': string;
  '--delay': string;
  '--duration': string;
  '--length': string;
  '--opacity': string;
  '--drift': string;
  '--width': string;
};

type SplashStyle = CSSProperties & {
  '--x': string;
  '--delay': string;
  '--duration': string;
  '--scale': string;
  '--opacity': string;
};

const SCENE_IMAGES: Record<SceneType, string> = {
  sunny: '/visuals/weather/sunny.webp',
  cloudy: '/visuals/weather/cloudy.webp',
  rain: '/visuals/weather/rain.webp',
  storm: '/visuals/weather/storm.webp',
  haze: '/visuals/weather/haze.webp',
};

function getWeatherScene(condition: string): { type: SceneType; label: string } {
  const value = condition.toLowerCase();

  if (value.includes('thunder') || value.includes('storm') || value.includes('lightning')) {
    return { type: 'storm', label: 'THUNDERSTORM' };
  }

  if (value.includes('rain') || value.includes('shower') || value.includes('drizzle')) {
    return { type: 'rain', label: 'RAIN' };
  }

  if (value.includes('haze') || value.includes('mist') || value.includes('fog')) {
    return { type: 'haze', label: 'HAZE' };
  }

  if (value.includes('cloud') || value.includes('overcast')) {
    return { type: 'cloudy', label: 'CLOUDY' };
  }

  return { type: 'sunny', label: 'SUNNY' };
}

function seeded(index: number, salt: number) {
  const x = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function WeatherIntro({ weather, reducedMotion, onComplete }: WeatherIntroProps) {
  const scene = useMemo(() => getWeatherScene(String(weather.condition || 'sunny')), [weather.condition]);

  const rainDrops = useMemo(
    () =>
      Array.from({ length: scene.type === 'storm' ? 130 : 105 }, (_, index) => {
        const depth = index % 3;
        const x = seeded(index, 1) * 100;
        const delay = -(seeded(index, 2) * 2.6);
        const baseDuration =
          scene.type === 'storm'
            ? depth === 0
              ? 0.84
              : depth === 1
              ? 0.66
              : 0.50
            : depth === 0
            ? 1.02
            : depth === 1
            ? 0.78
            : 0.58;
        const duration = baseDuration + seeded(index, 3) * 0.26;
        const length =
          depth === 0
            ? 24 + seeded(index, 4) * 26
            : depth === 1
            ? 38 + seeded(index, 4) * 36
            : 54 + seeded(index, 4) * 64;
        const opacity =
          depth === 0
            ? 0.18 + seeded(index, 5) * 0.12
            : depth === 1
            ? 0.30 + seeded(index, 5) * 0.18
            : 0.44 + seeded(index, 5) * 0.30;
        const drift = (scene.type === 'storm' ? 16 : 12) + seeded(index, 6) * (scene.type === 'storm' ? 18 : 14);
        const width = depth === 0 ? 0.9 : depth === 1 ? 1.15 : 1.45;

        const style: RainStyle = {
          '--x': `${x.toFixed(2)}%`,
          '--delay': `${delay.toFixed(2)}s`,
          '--duration': `${duration.toFixed(2)}s`,
          '--length': `${length.toFixed(1)}px`,
          '--opacity': opacity.toFixed(2),
          '--drift': `${drift.toFixed(1)}px`,
          '--width': `${width}px`,
        };

        return { index, depth, style };
      }),
    [scene.type]
  );

  const splashes = useMemo(
    () =>
      Array.from({ length: scene.type === 'storm' ? 28 : 22 }, (_, index) => {
        const x = 3 + seeded(index, 11) * 94;
        const delay = -(seeded(index, 12) * 2.4);
        const duration = 0.68 + seeded(index, 13) * 0.42;
        const scale = 0.58 + seeded(index, 14) * 1.00;
        const opacity = 0.22 + seeded(index, 15) * 0.34;

        const style: SplashStyle = {
          '--x': `${x.toFixed(2)}%`,
          '--delay': `${delay.toFixed(2)}s`,
          '--duration': `${duration.toFixed(2)}s`,
          '--scale': scale.toFixed(2),
          '--opacity': opacity.toFixed(2),
        };

        return { index, style };
      }),
    [scene.type]
  );

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => onComplete(), 5000);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  if (reducedMotion) return null;

  const showRain = scene.type === 'rain' || scene.type === 'storm';
  const imageStyle = { ['--weather-image' as string]: `url('${SCENE_IMAGES[scene.type]}')` } as CSSProperties;

  return (
    <div className={`weather-intro weather-intro--${scene.type}`} aria-label={`${weather.condition} weather intro`}>
      <div className="weather-intro__backdrop" style={imageStyle}>
        <div className="weather-intro__image-layer" />
        <div className="weather-intro__depth-blur" />
        <div className="weather-intro__sky-tint" />
        <div className="weather-intro__atmosphere" />
        <div className="weather-intro__sun-glow" />
        <div className="weather-intro__light-rays" />
        <div className="weather-intro__cloud weather-intro__cloud--far" />
        <div className="weather-intro__cloud weather-intro__cloud--mid" />
        <div className="weather-intro__cloud weather-intro__cloud--near" />
        <div className="weather-intro__haze weather-intro__haze--far" />
        <div className="weather-intro__haze weather-intro__haze--near" />
        <div className="weather-intro__glimmer" />

        {showRain && (
          <>
            <div className="weather-intro__rain-field weather-intro__rain-field--back" aria-hidden="true">
              {rainDrops.filter((item) => item.depth !== 2).map(({ index, depth, style }) => (
                <i key={`back-${index}`} className={`weather-intro__drop weather-intro__drop--${depth}`} style={style} />
              ))}
            </div>

            <div className="weather-intro__rain-field weather-intro__rain-field--front" aria-hidden="true">
              {rainDrops.map(({ index, depth, style }) => (
                <i key={`front-${index}`} className={`weather-intro__drop weather-intro__drop--${depth}`} style={style} />
              ))}
            </div>

            <div className="weather-intro__splash-field" aria-hidden="true">
              {splashes.map(({ index, style }) => (
                <i key={index} className="weather-intro__splash" style={style} />
              ))}
            </div>
          </>
        )}

        <div className="weather-intro__reflection" />
        <div className="weather-intro__mist weather-intro__mist--far" />
        <div className="weather-intro__mist weather-intro__mist--near" />
        <div className="weather-intro__lightning" />
        <div className="weather-intro__storm-flash" />
        <div className="weather-intro__vignette" />
        <div className="weather-intro__grain" />
      </div>

      <div className="weather-intro__content">
        <div className="weather-intro__top">
          <img className="weather-intro__logo" src="/branding/bvps-logo.png" alt="Bukit View Primary School" />

          <div className="weather-intro__brand">
            <span className="weather-intro__eyebrow">BUKIT VIEW PRIMARY SCHOOL</span>
            <strong>
              PE
              <span>HUB</span>
            </strong>
            <p>Towards Excellence</p>
          </div>
        </div>

        <div className="weather-intro__bottom">
          <div className="weather-intro__weather">
            <div className="weather-intro__temperature">
              {weather.temperature}
              <sup>°</sup>
            </div>

            <div className="weather-intro__condition">
              <span className="weather-intro__condition-line" />
              {scene.label} · VISUAL PREVIEW
            </div>
          </div>

          <div className="weather-intro__loader">
            <span />
          </div>
        </div>

        <button className="weather-intro__skip" type="button" onClick={onComplete}>
          Skip
        </button>
      </div>
    </div>
  );
}
