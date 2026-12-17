// src/components/ui/MinecraftIcons.jsx
// Crisp 12x12 pixel-art SVG sprites rendered from compact ASCII grids.

const SPRITES = {
  chest: {
    palette: {
      O: '#1A1108', // outline
      W: '#8F5B28', // oak wood
      L: '#B77938', // wood highlight
      D: '#633B16', // wood shadow
      I: '#B8C2CC', // iron latch / rim
      G: '#FFAC1C', // gold clasp
    },
    grid: [
      '.OOOOOOOOOO.',
      'OLLLLLLLLLLO',
      'OWWWWWWWWWWO',
      'OIIIIIIIIIIO',
      'ODDDDGGDDDDO',
      'OODDDGGDDDOO',
      'OWWWWWWWWWWO',
      'OWWWDDDDWWWO',
      'OWWWDDDDWWWO',
      'ODDDDDDDDDDO',
      'ODDDDDDDDDDO',
      '.OOOOOOOOOO.',
    ],
  },
  chestOpen: {
    palette: {
      O: '#1A1108',
      W: '#8F5B28',
      L: '#B77938',
      D: '#633B16',
      I: '#B8C2CC',
      G: '#FFAC1C',
      V: '#2B1708', // interior void
      C: '#44DFFF', // treasure glow
    },
    grid: [
      '..OOOOOOOO..',
      '.OLLLLLLLLO.',
      '.OWWWWWWWWO.',
      '.OIIIIIIIIO.',
      'OOVVVVVVVVOO',
      'OVVVCCCCVVVO',
      'OIIIIIIIIIIO',
      'OWWWWGGWWWWO',
      'OWWWDDDDWWWO',
      'ODDDDDDDDDDO',
      'ODDDDDDDDDDO',
      '.OOOOOOOOOO.',
    ],
  },
  diamond: {
    palette: {
      O: '#072A36',
      C: '#44DFFF',
      H: '#BDF5FF',
      M: '#16B5D8',
      D: '#0B7A99',
    },
    grid: [
      '....OOOO....',
      '..OOHCCCOO..',
      '.OHHHCCCCMO.',
      'OHHCCCCCCMMO',
      'OHCCCHHCCMMO',
      'OHCCCCCCMMDO',
      'OCCCCCCMMDD.',
      '.OCCCCMMDD..',
      '..OCCMMDD...',
      '...OMMDD....',
      '....OOD.....',
      '.....O......',
    ],
  },
  emerald: {
    palette: {
      O: '#072B14',
      E: '#5CDB6F',
      H: '#B7FFBF',
      M: '#17B94B',
      D: '#0B752E',
    },
    grid: [
      '....OOOO....',
      '...OHEEEO...',
      '..OHHEEEMO..',
      '.OHHEEEEMMO.',
      '.OHEEHHEMMO.',
      '.OHEEEEEMDO.',
      '.OHEEEEMMDO.',
      '.OEEEEEMMDO.',
      '..OEEEMMDO..',
      '...OEMMDO...',
      '....OODO....',
      '.....OO.....',
    ],
  },
  book: {
    palette: {
      O: '#1E102B',
      P: '#A855F7',
      H: '#E9D5FF',
      G: '#FFAC1C',
      Y: '#FFE58F',
      W: '#F3EFE0',
      S: '#C4B59B',
    },
    grid: [
      '..OOOOOOOO..',
      '.OPPPPPPPGO.',
      'OPPHHHPPGYO.',
      'OPPPPPPPGWO.',
      'OPPHHPPPGWSO',
      'OPPPPPPPGWO.',
      'OPPPPPPPGWSO',
      'OPPPPPPPGWO.',
      'OPPPGGGGWWSO',
      '.OSSSSSSSWO.',
      '..OOOOOOOO..',
      '............',
    ],
  },
  redstone: {
    palette: {
      O: '#2D0707',
      R: '#FF4444',
      H: '#FFA8A8',
      D: '#A81212',
      M: '#DC2626',
    },
    grid: [
      '.....OO.....',
      '....OHRO....',
      '..OOHRRROO..',
      '.OHHRRRRMMO.',
      'OHRRRRHRMMDO',
      'ORRRRRRMMMDO',
      'ORRRHRRMMDO.',
      '.ORRMMMMDO..',
      '..OOMMMDO...',
      '...OMMDO....',
      '....OODO....',
      '.....OO.....',
    ],
  },
  crafting: {
    palette: {
      O: '#1D1209',
      T: '#C68B50', // top wood
      L: '#E0A86E',
      G: '#5E3A1E', // grid lines
      I: '#9AA5B1', // tool iron
      D: '#7A4F2B',
      W: '#8F5B28', // oak plank sides
    },
    grid: [
      '.OOOOOOOOOO.',
      'OLLGTTTGLLDO',
      'OLTGTTTGTTDO',
      'OGGGGGGGGGDO',
      'OTTGTTTGTTDO',
      'OTTGIIIGTTDO',
      'OGGGGGGGGGDO',
      'ODDDDDDDDDDO',
      'ODWWDWWWDWDO',
      'ODWWDWWWDWDO',
      'ODDDDDDDDDDO',
      '.OOOOOOOOOO.',
    ],
  },
  ender: {
    palette: {
      O: '#041C19',
      D: '#0B4F46',
      M: '#149E8C',
      B: '#3CF2D0',
      H: '#C4FFF4',
    },
    grid: [
      '....OOOO....',
      '..OODDDDOO..',
      '.ODMMMMMBDO.',
      '.ODMHHHBBDO.',
      'ODMMHBBBBMDO',
      'ODMMBBBBBMDO',
      'ODMMBBBBMMDO',
      '.ODMMMMMMDO.',
      '.ODDDDDDDDO.',
      '..OODDDDOO..',
      '....OOOO....',
      '............',
    ],
  },
  compass: {
    palette: {
      O: '#1B1D24',
      I: '#9BA5B4',
      H: '#DCE3EC',
      D: '#586270',
      B: '#2A2F3A',
      R: '#FF4444',
      W: '#F8FAFC',
    },
    grid: [
      '....OOOO....',
      '..OOHIIIOO..',
      '.OHIBBBBDIO.',
      '.OIBBBRBBIO.',
      'OHIBBRRBBIDO',
      'OIBBBRWBBBDO',
      'OIBBBWWBBBDO',
      '.OIBBBBBIDO.',
      '.OIBBBBDDIO.',
      '..OODDDDOO..',
      '....OOOO....',
      '............',
    ],
  },
  torch: {
    palette: {
      F: '#FFF7AE', // white-hot flame center
      Y: '#FFD147', // flame yellow
      A: '#FF7B1C', // flame orange
      C: '#4A2E14', // charred top
      W: '#8F5B28', // wood handle
      D: '#5A3615', // wood shadow
    },
    grid: [
      '.....YY.....',
      '....YFFY....',
      '....AFFA....',
      '....YAAY....',
      '.....CC.....',
      '.....WD.....',
      '.....WD.....',
      '.....WD.....',
      '.....WD.....',
      '.....WD.....',
      '.....DD.....',
      '............',
    ],
  },
  pickaxe: {
    palette: {
      O: '#0B232B',
      C: '#44DFFF',
      H: '#BDF5FF',
      M: '#169DBB',
      W: '#8F5B28',
      D: '#5A3615',
    },
    grid: [
      '...OOOOOO...',
      '..OHCCCCMO..',
      '.OHHCCCCMMO.',
      '.OHO..OOWO..',
      '.OO...OWDO..',
      '.....OWDO...',
      '....OWDO....',
      '...OWDO.....',
      '..OWDO......',
      '.OWDO.......',
      '.ODO........',
      '............',
    ],
  },
  oreDiamond: {
    palette: {
      O: '#14161B',
      S: '#252932',
      D: '#1B1E26',
      L: '#323744',
      C: '#44DFFF',
      H: '#BDF5FF',
    },
    grid: [
      'OOOOOOOOOOOO',
      'OLLLLSSSDSSO',
      'OLCHSSSSCCSO',
      'OLCCSSSDHCSO',
      'OSSSDDDSSSSO',
      'OSDDSSCHSSDO',
      'OSSCHSDCCSSO',
      'OLCCSDDSSSSO',
      'OSSDSSSSDSSO',
      'OSDDCHCSSDDO',
      'ODDDCCSDDDDO',
      'OOOOOOOOOOOO',
    ],
  },
  oreEmerald: {
    palette: {
      O: '#14161B',
      S: '#252932',
      D: '#1B1E26',
      L: '#323744',
      E: '#5CDB6F',
      H: '#B7FFBF',
    },
    grid: [
      'OOOOOOOOOOOO',
      'OLLLLSSSDSSO',
      'OLSHESSSSESO',
      'OLHEESSDESSO',
      'OSSSDDDSSSSO',
      'OSDESSHEESDO',
      'OSSEESDDESSO',
      'OLSSDDSSESDO',
      'OSSDEESSSSSO',
      'OSDDEHESSDDO',
      'ODDDSSSDDDDO',
      'OOOOOOOOOOOO',
    ],
  },
  oreGold: {
    palette: {
      O: '#14161B',
      S: '#252932',
      D: '#1B1E26',
      L: '#323744',
      G: '#FFAC1C',
      H: '#FFF0A8',
    },
    grid: [
      'OOOOOOOOOOOO',
      'OLLLLSSSDSSO',
      'OLGHSSSSGGSO',
      'OLGGSSSDHGSO',
      'OSSSDDDSSSSO',
      'OSDDSSGHSSDO',
      'OSSGHSDGGSSO',
      'OLGGSDDSSSSO',
      'OSSDSSSSDSSO',
      'OSDDGHGSSDDO',
      'ODDDGGSDDDDO',
      'OOOOOOOOOOOO',
    ],
  },
  oreRedstone: {
    palette: {
      O: '#14161B',
      S: '#252932',
      D: '#1B1E26',
      L: '#323744',
      R: '#FF4444',
      H: '#FFA8A8',
    },
    grid: [
      'OOOOOOOOOOOO',
      'OLLLLSSSDSSO',
      'OLRHSSSSRRSO',
      'OLRRSSSDHRSO',
      'OSSSDDDSSSSO',
      'OSDDSSRHSSDO',
      'OSSRHSDDRSSO',
      'OLRRSDDSSSSO',
      'OSSDSSSSDSSO',
      'OSDDRHRSSDDO',
      'ODDDRRSDDDDO',
      'OOOOOOOOOOOO',
    ],
  },
};

function PixelSprite({ name, size = 24, className = '' }) {
  const sprite = SPRITES[name] ?? SPRITES.diamond;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {sprite.grid.map((row, y) =>
        row.split('').map((cell, x) => {
          const fill = sprite.palette[cell];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        }),
      )}
    </svg>
  );
}

export function PixelChestIcon({ open = false, size = 24, className = '' }) {
  return <PixelSprite name={open ? 'chestOpen' : 'chest'} size={size} className={className} />;
}

export function PixelRelicIcon({ type = 'diamond', size = 24, className = '' }) {
  return <PixelSprite name={type} size={size} className={className} />;
}

export function PixelUtilityIcon({ type = 'crafting', size = 24, className = '' }) {
  return <PixelSprite name={type} size={size} className={className} />;
}

export function PixelTorchIcon({ size = 24, className = '' }) {
  return <PixelSprite name="torch" size={size} className={className} />;
}

export function PixelPickaxeIcon({ size = 24, className = '' }) {
  return <PixelSprite name="pickaxe" size={size} className={className} />;
}

export function PixelOreBlockIcon({ type = 'diamond', size = 24, className = '' }) {
  const map = {
    diamond:  'oreDiamond',
    emerald:  'oreEmerald',
    book:     'oreGold',
    redstone: 'oreRedstone',
  };
  return <PixelSprite name={map[type] ?? 'oreDiamond'} size={size} className={className} />;
}

/* Stepped pixel stalactite / stalagmite silhouette strip for cavern edges */
export function PixelCaveEdge({ position = 'top', accent = '#44DFFF', className = '' }) {
  const isBottom = position === 'bottom';
  const columns = [
    16, 22, 12, 8, 18, 24, 14, 6, 10, 20, 14, 8,
    15, 22, 11, 7, 17, 24, 13, 9, 19, 12, 8, 16,
  ];
  const colW = 10;

  return (
    <svg
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={`w-full block pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {columns.map((h, i) => {
        const x = i * colW;
        const y = isBottom ? 24 - h : 0;
        const tipY = isBottom ? y : h - 2;
        const innerH = Math.max(2, h - 3);
        const innerY = isBottom ? y + 3 : 0;

        return (
          <g key={i}>
            <rect x={x} y={y} width={colW} height={h} fill="#0b0c10" />
            <rect x={x} y={innerY} width={colW} height={innerH} fill="#181a21" />
            {i % 5 === 1 && (
              <rect x={x + 3} y={tipY} width={4} height={2} fill={accent} opacity={0.8} />
            )}
          </g>
        );
      })}
    </svg>
  );
}
