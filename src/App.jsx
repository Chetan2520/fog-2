import React, { useState, useEffect } from 'react';

const App = () => {
  const [wavePosition, setWavePosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [currentColorScheme, setCurrentColorScheme] = useState(0);
  
  const rows = 15;
  const cols = 20;
  const waveWidth = 6;

  const colorSchemes = [
    [
      { r: 0, g: 0, b: 0 },
      { r: 34, g: 120, b: 50 },
      { r: 0, g: 150, b: 0 },
      { r: 50, g: 205, b: 50 },
      { r: 0, g: 255, b: 0 }
    ],
    [
      { r: 0, g: 0, b: 0 },
      { r: 0, g: 80, b: 80 },
      { r: 0, g: 128, b: 128 },
      { r: 64, g: 224, b: 208 },
      { r: 0, g: 255, b: 255 }
    ],
    [
      { r: 0, g: 0, b: 0 },
      { r: 25, g: 25, b: 112 },
      { r: 0, g: 100, b: 200 },
      { r: 30, g: 144, b: 255 },
      { r: 0, g: 191, b: 255 }
    ],
    [
      { r: 0, g: 0, b: 0 },
      { r: 75, g: 0, b: 130 },
      { r: 138, g: 43, b: 226 },
      { r: 186, g: 85, b: 211 },
      { r: 221, g: 160, b: 221 }
    ],
    [
      { r: 0, g: 0, b: 0 },
      { r: 139, g: 69, b: 116 },
      { r: 219, g: 112, b: 147 },
      { r: 255, g: 105, b: 180 },
      { r: 255, g: 192, b: 203 }
    ]
  ];

  const getCellColor = (row, col) => {
    const waveStart = Math.floor(wavePosition);
    const waveEnd = waveStart + waveWidth;
    
    if (col >= waveStart && col < waveEnd) {
      const colors = colorSchemes[currentColorScheme];
      
      const positionInWave = col - waveStart;
      const fractionalPosition = wavePosition - Math.floor(wavePosition);
      
      let colorIndex;
      let blendFactor = 0;
      
      if (direction === 1) {
        const adjustedPosition = positionInWave + fractionalPosition;
        colorIndex = Math.floor(adjustedPosition * (colors.length - 1) / (waveWidth - 1));
        blendFactor = (adjustedPosition * (colors.length - 1) / (waveWidth - 1)) - colorIndex;
      } else {
        const adjustedPosition = (waveWidth - 1 - positionInWave) + fractionalPosition;
        colorIndex = Math.floor(adjustedPosition * (colors.length - 1) / (waveWidth - 1));
        blendFactor = (adjustedPosition * (colors.length - 1) / (waveWidth - 1)) - colorIndex;
      }
      
      colorIndex = Math.max(0, Math.min(colors.length - 2, colorIndex));
      
      const color1 = colors[colorIndex];
      const color2 = colors[colorIndex + 1];
      
      const finalColor = {
        r: Math.round(color1.r + (color2.r - color1.r) * blendFactor),
        g: Math.round(color1.g + (color2.g - color1.g) * blendFactor),
        b: Math.round(color1.b + (color2.b - color1.b) * blendFactor)
      };
      
      return `rgb(${finalColor.r}, ${finalColor.g}, ${finalColor.b})`;
    }
    
    return 'rgb(0, 0, 0)';
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setWavePosition(prev => {
        const newPos = prev + direction * 0.5;
        
        if (newPos >= cols - waveWidth + 2) {
          setDirection(-1);
          return cols - waveWidth + 1;
        } else if (newPos <= -2) {
          setDirection(1);
          return -1;
        }
        
        return newPos;
      });
      
    }, 50);

    return () => clearInterval(interval);
  }, [direction, cols, waveWidth]);

  useEffect(() => {
    const colorInterval = setInterval(() => {
      setCurrentColorScheme(prev => (prev + 1) % colorSchemes.length);
    }, 9000);

    return () => clearInterval(colorInterval);
  }, [colorSchemes.length]);

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
      <div 
        className="grid gap-1"
        style={{ 
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`
        }}
      >
        {Array.from({ length: rows * cols }, (_, index) => {
          const row = Math.floor(index / cols);
          const col = index % cols;
          
          return (
            <div
              key={index}
              className="lg:w-8 lg:h-8 w-4 h-4 transition-colors duration-[200ms] ease-in-out"
              style={{
                backgroundColor: getCellColor(row, col)
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default App;