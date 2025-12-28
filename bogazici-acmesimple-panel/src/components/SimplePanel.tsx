import React from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from '../types'; // Fixed path
import { css, cx } from '@emotion/css';
import { useStyles2 } from '@grafana/ui';

interface Props extends PanelProps<SimpleOptions> {}

// --- AI / MATH FUNCTION ---
function calculateTrendAI(values: number[]) {
  if (values.length < 2) return { trend: 'Not enough data', prediction: 0, slope: 0 };

  const n = values.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

  values.forEach((y, x) => {
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  });

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  const nextValue = slope * n + intercept;

  return {
    slope: slope,
    prediction: nextValue.toFixed(2),
    trend: slope > 0 ? 'Trending UP 📈' : 'Trending DOWN 📉'
  };
}

export const SimplePanel: React.FC<Props> = ({ options, data, width, height }) => {
  const theme = useStyles2(getStyles);

  const numbers = data.series
    .map((series) => series.fields.find((field) => field.type === 'number'))
    .flatMap((field) => field?.values.toArray() || [])
    .filter((v) => typeof v === 'number');

  const aiResult = numbers.length > 0 ? calculateTrendAI(numbers) : { trend: 'No Data', prediction: '0', slope: 0 };
  
  const currentValue = numbers.length > 0 ? numbers[numbers.length - 1] : 10;
  const radius = Math.min(Math.abs(currentValue) * 2, height / 4); 

  return (
    <div
      className={cx(
        theme.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
          position: relative;
        `
      )}
    >
      <svg
        className={theme.svg}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`-${width / 2} -${height / 2} ${width} ${height}`}
      >
        <g>
          <circle
            style={{ 
                fill: options.circleColor, // 1. Uses your Manual Color setting
                stroke: aiResult.slope > 0 ? '#56ff56' : '#ff5656', // 2. AI controls the BORDER (Neon Green/Red)
                strokeWidth: 6, // 3. Thick border so you can clearly see the AI prediction
                cursor: 'pointer',
                transition: 'all 0.5s ease'
            }}
            r={radius}
            onClick={() => {
                alert(`AI Report:\nCurrent Value: ${currentValue}\nPrediction: ${aiResult.prediction}\nTrend: ${aiResult.trend}`);
            }}
          />
        </g>
      </svg>

      <div className={theme.textBox}>
        <div style={{ fontSize: '12px' }}>Current: {currentValue}</div>
        
        <div style={{ fontWeight: 'bold', fontSize: '14px', margin: '5px 0' }}>
           AI Prediction: {aiResult.prediction}
        </div>
        <div style={{ color: aiResult.slope > 0 ? '#56ff56' : '#ff5656' }}>
           {aiResult.trend}
        </div>

        <div style={{ fontWeight: 'bold', color: 'orange', marginTop: '10px', fontSize: '10px' }}>
            Developed by Alara Aşkın - Fall 2025
        </div>
      </div>
    </div>
  );
};

const getStyles = () => {
  return {
    wrapper: css`
      position: relative;
      background-color: #222;
      border-radius: 8px;
    `,
    svg: css`
      position: absolute;
      top: 0;
      left: 0;
    `,
    textBox: css`
      position: absolute;
      bottom: 0;
      left: 0;
      padding: 10px;
      color: white;
      font-family: sans-serif;
    `,
  };
};
