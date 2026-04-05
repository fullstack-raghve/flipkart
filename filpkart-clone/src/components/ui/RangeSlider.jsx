import { useCallback, useRef } from 'react';

/**
 * Dual-thumb price range slider using two overlapping native <input type="range"> elements.
 * No external library required.
 *
 * Props:
 *   min, max       — absolute bounds
 *   value          — [currentMin, currentMax]
 *   onChange       — ([min, max]) => void
 *   step           — default 10
 *   formatLabel    — (v: number) => string
 */
export function RangeSlider({ min, max, value, onChange, step = 10, formatLabel = String }) {
  const [minVal, maxVal] = value;
  const rangeRef = useRef(null);

  const handleMin = useCallback(
    (e) => {
      const v = Math.min(Number(e.target.value), maxVal - step);
      onChange([v, maxVal]);
    },
    [maxVal, step, onChange]
  );

  const handleMax = useCallback(
    (e) => {
      const v = Math.max(Number(e.target.value), minVal + step);
      onChange([minVal, v]);
    },
    [minVal, step, onChange]
  );

  // Fill track between thumbs
  const leftPct = ((minVal - min) / (max - min)) * 100;
  const rightPct = ((maxVal - min) / (max - min)) * 100;
  const trackStyle = {
    background: `linear-gradient(to right, #e0e0e0 ${leftPct}%, #2874f0 ${leftPct}%, #2874f0 ${rightPct}%, #e0e0e0 ${rightPct}%)`,
  };

  return (
    <div className="px-1 pt-2 pb-1">
      {/* Current value labels */}
      <div className="flex justify-between mb-3">
        <span className="text-xs font-semibold text-flipkart-blue bg-blue-50 px-2 py-0.5 rounded">
          {formatLabel(minVal)}
        </span>
        <span className="text-xs text-flipkart-gray-dark">—</span>
        <span className="text-xs font-semibold text-flipkart-blue bg-blue-50 px-2 py-0.5 rounded">
          {formatLabel(maxVal)}
        </span>
      </div>

      {/* Slider track */}
      <div className="relative h-1 rounded-full" style={trackStyle} ref={rangeRef}>
        {/* Min thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minVal}
          onChange={handleMin}
          className="range-thumb absolute w-full h-full opacity-0 cursor-pointer"
          style={{ zIndex: minVal > max - step ? 5 : 3 }}
          aria-label="Minimum price"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={minVal}
          aria-valuetext={formatLabel(minVal)}
        />
        {/* Max thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxVal}
          onChange={handleMax}
          className="range-thumb absolute w-full h-full opacity-0 cursor-pointer"
          style={{ zIndex: 4 }}
          aria-label="Maximum price"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={maxVal}
          aria-valuetext={formatLabel(maxVal)}
        />

        {/* Visible thumb dots */}
        <div
          className="absolute w-4 h-4 rounded-full bg-white border-2 border-flipkart-blue shadow top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `calc(${leftPct}% - 8px)` }}
        />
        <div
          className="absolute w-4 h-4 rounded-full bg-white border-2 border-flipkart-blue shadow top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `calc(${rightPct}% - 8px)` }}
        />
      </div>

      {/* Min/Max labels */}
      <div className="flex justify-between mt-2">
        <span className="text-[10px] text-flipkart-gray-dark">{formatLabel(min)}</span>
        <span className="text-[10px] text-flipkart-gray-dark">{formatLabel(max)}</span>
      </div>
    </div>
  );
}
