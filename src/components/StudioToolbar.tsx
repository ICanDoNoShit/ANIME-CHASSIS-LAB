import React, { useState } from 'react';
import { Sun, Eye, Camera, Sparkles, Maximize2, Minimize2 } from 'lucide-react';
import { CameraPresetKey, ShadingMode } from '../three/toonMaterials';
import { useLanguage } from '../i18n/LanguageContext';

interface StudioToolbarProps {
  shadingMode: ShadingMode;
  onShadingModeChange: (mode: ShadingMode) => void;
  fov: number;
  onFovChange: (fov: number) => void;
  lightAzimuth: number;
  onLightAzimuthChange: (deg: number) => void;
  lightElevation: number;
  onLightElevationChange: (deg: number) => void;
  rimLight: boolean;
  onRimLightChange: (enabled: boolean) => void;
  onCameraPreset: (preset: CameraPresetKey) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

const CAMERA_PRESETS: { key: CameraPresetKey; labelRu: string; labelEn: string }[] = [
  { key: 'front', labelRu: 'Анфас', labelEn: 'Front' },
  { key: 'threeQuarter', labelRu: '3/4', labelEn: '3/4' },
  { key: 'profile', labelRu: 'Профиль', labelEn: 'Profile' },
  { key: 'back', labelRu: 'Спина', labelEn: 'Back' },
  { key: 'backThreeQuarter', labelRu: 'Спина 3/4', labelEn: 'Back 3/4' },
  { key: 'top', labelRu: 'Сверху', labelEn: 'Top' },
  { key: 'bottom', labelRu: 'Снизу', labelEn: 'Bottom' },
];

export const StudioToolbar: React.FC<StudioToolbarProps> = ({
  shadingMode,
  onShadingModeChange,
  fov,
  onFovChange,
  lightAzimuth,
  onLightAzimuthChange,
  lightElevation,
  onLightElevationChange,
  rimLight,
  onRimLightChange,
  onCameraPreset,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const { isEn } = useLanguage();
  const [activeAngle, setActiveAngle] = useState<CameraPresetKey>('front');
  const [mobileLightOpen, setMobileLightOpen] = useState<boolean>(false);

  return (
    <div className="studio-toolbar">
      <div className="toolbar-group">
        <Camera size={14} color="#60a5fa" />
        <span className="toolbar-label">{isEn ? 'Angle:' : 'Ракурс:'}</span>
        <div className="btn-group desktop-only-chips">
          {CAMERA_PRESETS.map((p) => (
            <button
              key={p.key}
              type="button"
              className="btn-chip"
              onClick={() => {
                setActiveAngle(p.key);
                onCameraPreset(p.key);
              }}
            >
              {isEn ? p.labelEn : p.labelRu}
            </button>
          ))}
        </div>
        <select
          className="mobile-toolbar-select"
          value={activeAngle}
          onChange={(e) => {
            const preset = e.target.value as CameraPresetKey;
            setActiveAngle(preset);
            onCameraPreset(preset);
          }}
          aria-label={isEn ? 'Camera angle' : 'Ракурс камеры'}
        >
          {CAMERA_PRESETS.map((p) => (
            <option key={p.key} value={p.key}>
              {isEn ? p.labelEn : p.labelRu}
            </option>
          ))}
        </select>
      </div>

      <div className="toolbar-group">
        <Sparkles size={14} color="#fbbf24" />
        <span className="toolbar-label">{isEn ? 'Shader:' : 'Шейдер:'}</span>
        <div className="btn-group desktop-only-chips">
          <button
            type="button"
            className={`btn-chip ${shadingMode === 'realistic' ? 'active' : ''}`}
            onClick={() => onShadingModeChange('realistic')}
          >
            {isEn ? 'Realistic' : 'Реализм'}
          </button>
          <button
            type="button"
            className={`btn-chip ${shadingMode === 'cel' ? 'active' : ''}`}
            onClick={() => onShadingModeChange('cel')}
          >
            {isEn ? 'Cel' : 'Цел'}
          </button>
          <button
            type="button"
            className={`btn-chip ${shadingMode === 'gypsum' ? 'active' : ''}`}
            onClick={() => onShadingModeChange('gypsum')}
          >
            {isEn ? 'Gypsum' : 'Гипс'}
          </button>
        </div>
        <select
          className="mobile-toolbar-select"
          value={shadingMode}
          onChange={(e) => onShadingModeChange(e.target.value as ShadingMode)}
          aria-label={isEn ? 'Shader mode' : 'Шейдер'}
        >
          <option value="realistic">{isEn ? 'Realistic' : 'Реализм'}</option>
          <option value="cel">{isEn ? 'Cel' : 'Цел'}</option>
          <option value="gypsum">{isEn ? 'Gypsum' : 'Гипс'}</option>
        </select>
      </div>

      <button
        type="button"
        className={`btn-action small mobile-light-toggle ${mobileLightOpen ? 'primary' : ''}`}
        onClick={() => setMobileLightOpen((o) => !o)}
        aria-expanded={mobileLightOpen}
      >
        <Sun size={13} color="#fbbf24" />
        <span>{isEn ? 'Light / FOV' : 'Свет / FOV'}</span>
      </button>

      {onToggleFullscreen && (
        <button
          type="button"
          className={`btn-action small ${isFullscreen ? 'primary' : ''}`}
          style={{ marginLeft: 'auto' }}
          onClick={onToggleFullscreen}
          title={
            isEn
              ? 'Expand 3D viewport to fullscreen (key F)'
              : 'Развернуть 3D-окно на весь экран (клавиша F)'
          }
        >
          {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          <span>
            {isFullscreen ? (isEn ? 'Exit Full' : 'Свернуть') : isEn ? 'Fullscreen' : 'На весь экран'}
            <span className="desktop-hint"> (F)</span>
          </span>
        </button>
      )}

      <div className={`toolbar-sliders-drawer ${mobileLightOpen ? 'open' : ''}`}>
        <div
          className="toolbar-group"
          title={
            isEn
              ? 'Camera perspective (FOV): 18° flat telephoto portrait, 75° dynamic action'
              : 'Перспектива камеры (FOV): 18° плоский портрет, 75° динамичный экшен'
          }
        >
          <Eye size={14} color="#34d399" />
          <span className="toolbar-label">{isEn ? `Action FOV (${fov}°):` : `Экшен FOV (${fov}°):`}</span>
          <input
            type="range"
            className="compact-range"
            min={18}
            max={85}
            value={fov}
            onChange={(e) => onFovChange(Number(e.target.value))}
          />
        </div>

        <div
          className="toolbar-group"
          title={isEn ? 'Rotate light source around the model' : 'Поворот источника света вокруг модели'}
        >
          <Sun size={14} color="#fbbf24" />
          <span className="toolbar-label">
            {isEn ? `Light (${lightAzimuth}° / ${lightElevation}°):` : `Свет (${lightAzimuth}° / ${lightElevation}°):`}
          </span>
          <input
            type="range"
            className="compact-range"
            min={0}
            max={360}
            value={lightAzimuth}
            onChange={(e) => onLightAzimuthChange(Number(e.target.value))}
            aria-label={isEn ? 'Light azimuth' : 'Азимут света'}
          />
          <input
            type="range"
            className="compact-range"
            min={-60}
            max={85}
            value={lightElevation}
            onChange={(e) => onLightElevationChange(Number(e.target.value))}
            aria-label={isEn ? 'Light elevation' : 'Высота света'}
          />
          <label className="toolbar-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={rimLight}
              onChange={(e) => onRimLightChange(e.target.checked)}
            />
            {isEn ? 'Rim Light' : 'Контровой'}
          </label>
        </div>
      </div>
    </div>
  );
};
