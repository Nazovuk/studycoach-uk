export function QuestionVisual({
  subtopicName,
  questionIndex
}: {
  subtopicName: string;
  questionIndex: number;
}) {
  const key = subtopicName.toLowerCase();

  if (key.includes("trigonometry")) {
    return <TrigDiagram questionIndex={questionIndex} />;
  }

  if (key.includes("pythagoras")) {
    return <PythagorasDiagram questionIndex={questionIndex} />;
  }

  if (key.includes("angle") || key.includes("polygon") || key.includes("parallel")) {
    return <AnglesDiagram questionIndex={questionIndex} />;
  }

  if (key.includes("scatter")) {
    return <ScatterDiagram questionIndex={questionIndex} />;
  }

  if (key.includes("histogram")) {
    return <HistogramDiagram questionIndex={questionIndex} />;
  }

  if (key.includes("circle")) {
    return <CircleDiagram questionIndex={questionIndex} />;
  }

  return null;
}

function HistogramDiagram({ questionIndex }: { questionIndex: number }) {
  const widths = [42, 58, 34, 76, 50];
  const densities = [54, 92, 38, 116, 70].map((height, index) => height + ((questionIndex + index * 11) % 18));
  let x = 58;
  const bars = widths.map((width, index) => {
    const bar = { x, width, height: densities[index] };
    x += width;
    return bar;
  });

  return (
    <div className="overflow-hidden rounded-md border bg-white p-4">
      <svg viewBox="0 0 380 250" className="h-64 w-full" role="img" aria-label="Histogram with unequal class widths">
        <line x1="50" y1="205" x2="335" y2="205" stroke="#0f172a" strokeWidth="2" />
        <line x1="50" y1="35" x2="50" y2="205" stroke="#0f172a" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((tick) => (
          <g key={tick}>
            <line x1="45" y1={205 - tick * 38} x2="50" y2={205 - tick * 38} stroke="#0f172a" />
            <text x="24" y={210 - tick * 38} fontSize="11" fill="#64748b">{tick * 2}</text>
          </g>
        ))}
        {bars.map((bar, index) => (
          <rect
            key={index}
            x={bar.x}
            y={205 - bar.height}
            width={bar.width}
            height={bar.height}
            fill={index % 2 === 0 ? "#99f6e4" : "#bae6fd"}
            stroke="#0f172a"
            strokeWidth="2"
          />
        ))}
        <text x="138" y="236" fontSize="13" fill="#64748b">class interval</text>
        <text x="6" y="32" fontSize="13" fill="#64748b">frequency density</text>
        <text x="82" y="222" fontSize="11" fill="#64748b">unequal widths</text>
      </svg>
    </div>
  );
}

function ScatterDiagram({ questionIndex }: { questionIndex: number }) {
  const negative = questionIndex % 6 === 1;
  const points = Array.from({ length: 9 }, (_, index) => {
    const x = 45 + index * 28;
    const trend = negative ? 170 - index * 12 : 65 + index * 12;
    const wobble = ((index * 17 + questionIndex * 5) % 19) - 9;
    return { x, y: trend + wobble };
  });

  return (
    <div className="overflow-hidden rounded-md border bg-white p-4">
      <svg viewBox="0 0 360 240" className="h-60 w-full" role="img" aria-label="Scatter graph">
        <line x1="45" y1="195" x2="320" y2="195" stroke="#0f172a" strokeWidth="2" />
        <line x1="45" y1="30" x2="45" y2="195" stroke="#0f172a" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((tick) => (
          <g key={tick}>
            <line x1={45 + tick * 55} y1="195" x2={45 + tick * 55} y2="200" stroke="#0f172a" />
            <line x1="40" y1={195 - tick * 35} x2="45" y2={195 - tick * 35} stroke="#0f172a" />
          </g>
        ))}
        {points.map((point, index) => (
          <circle key={index} cx={point.x} cy={point.y} r="4" fill="#0f766e" />
        ))}
        <line
          x1="52"
          y1={negative ? "170" : "72"}
          x2="302"
          y2={negative ? "58" : "178"}
          stroke="#2563eb"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <text x="145" y="225" fontSize="13" fill="#64748b">variable x</text>
        <text x="8" y="28" fontSize="13" fill="#64748b">variable y</text>
      </svg>
    </div>
  );
}

function TrigDiagram({ questionIndex }: { questionIndex: number }) {
  const diagrams = [
    { angle: 62, side: "4.2 m", unknown: "ladder length x", unknownOnHypotenuse: true },
    { angle: 7.6, side: "9 m", unknown: "1.2 m rise", unknownOnHypotenuse: false },
    { angle: 38, side: "12 m", unknown: "vertical drop x", unknownOnHypotenuse: false },
    { angle: 54, side: "18 m", unknown: "height x", unknownOnHypotenuse: false },
    { angle: 35, side: "9.5 m", unknown: "span x", unknownOnHypotenuse: false }
  ];
  const diagram = diagrams[questionIndex % diagrams.length];

  return (
    <div className="overflow-hidden rounded-md border bg-white p-4">
      <svg viewBox="0 0 360 220" className="h-56 w-full" role="img" aria-label="Right angled triangle diagram">
        <path d="M60 170 L300 170 L300 45 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        <path d="M278 170 L278 148 L300 148" fill="none" stroke="#0f172a" strokeWidth="2" />
        <path d="M60 170 A45 45 0 0 1 95 142" fill="none" stroke="#0f766e" strokeWidth="3" />
        <text x="82" y="156" fontSize="18" fill="#0f766e">{diagram.angle}°</text>
        <text x="168" y="194" fontSize="18" fill="#0f172a">{diagram.side}</text>
        {diagram.unknownOnHypotenuse ? (
          <text x="170" y="98" fontSize="18" fill="#0f172a">x</text>
        ) : (
          <text x="310" y="112" fontSize="18" fill="#0f172a">x</text>
        )}
        <text x="150" y="35" fontSize="14" fill="#64748b">{diagram.unknown}</text>
      </svg>
    </div>
  );
}

function PythagorasDiagram({ questionIndex }: { questionIndex: number }) {
  const a = [6, 8, 9, 12, 15][questionIndex % 5];
  const b = [8, 15, 12, 16, 20][questionIndex % 5];

  return (
    <div className="overflow-hidden rounded-md border bg-white p-4">
      <svg viewBox="0 0 360 220" className="h-56 w-full" role="img" aria-label="Pythagoras triangle diagram">
        <path d="M70 170 L285 170 L70 55 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        <path d="M70 170 L92 170 L92 148" fill="none" stroke="#0f172a" strokeWidth="2" />
        <text x="165" y="194" fontSize="18" fill="#0f172a">{b} cm</text>
        <text x="28" y="118" fontSize="18" fill="#0f172a">{a} cm</text>
        <text x="180" y="103" fontSize="18" fill="#0f766e">x</text>
      </svg>
    </div>
  );
}

function AnglesDiagram({ questionIndex }: { questionIndex: number }) {
  const family = questionIndex % 10;
  const n = Math.floor(questionIndex / 10);

  if (family === 0) {
    const known = 35 + ((n * 7) % 110);

    return (
      <div className="overflow-hidden rounded-md border bg-white p-4">
        <svg viewBox="0 0 360 220" className="h-56 w-full" role="img" aria-label="Adjacent angles on a straight line">
          <line x1="60" y1="150" x2="300" y2="150" stroke="#0f172a" strokeWidth="3" />
          <line x1="180" y1="150" x2="250" y2="74" stroke="#0f172a" strokeWidth="3" />
          <path d="M130 150 A50 50 0 0 1 146 113" fill="none" stroke="#0f766e" strokeWidth="3" />
          <path d="M214 150 A34 34 0 0 0 203 125" fill="none" stroke="#2563eb" strokeWidth="3" />
          <text x="112" y="128" fontSize="18" fill="#0f766e">{known}°</text>
          <text x="220" y="128" fontSize="18" fill="#2563eb">x</text>
          <text x="112" y="190" fontSize="14" fill="#64748b">angles on a straight line</text>
        </svg>
      </div>
    );
  }

  if (family === 2) {
    const a = 35 + ((n * 4) % 45);
    const b = 45 + ((n * 3) % 55);
    return (
      <div className="overflow-hidden rounded-md border bg-white p-4">
        <svg viewBox="0 0 360 220" className="h-56 w-full" role="img" aria-label="Triangle angle sum diagram">
          <path d="M75 170 L285 170 L180 45 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
          <text x="92" y="154" fontSize="18" fill="#0f766e">{a}°</text>
          <text x="248" y="154" fontSize="18" fill="#0f766e">{b}°</text>
          <text x="174" y="78" fontSize="18" fill="#2563eb">x</text>
          <text x="112" y="198" fontSize="14" fill="#64748b">angles in a triangle</text>
        </svg>
      </div>
    );
  }

  if (family === 7 || family === 8) {
    const known = family === 7 ? 42 + ((n * 6) % 95) : 50 + ((n * 7) % 80);
    const label = family === 7 ? "corresponding angles are equal" : "co-interior angles add to 180 degrees";

    return (
      <div className="overflow-hidden rounded-md border bg-white p-4">
        <svg viewBox="0 0 360 220" className="h-56 w-full" role="img" aria-label="Parallel lines angle diagram">
          <line x1="45" y1="80" x2="315" y2="80" stroke="#0f172a" strokeWidth="3" />
          <line x1="45" y1="155" x2="315" y2="155" stroke="#0f172a" strokeWidth="3" />
          <line x1="120" y1="35" x2="250" y2="195" stroke="#0f172a" strokeWidth="3" />
          <text x="132" y="70" fontSize="18" fill="#0f766e">{known}°</text>
          <text x="220" y="145" fontSize="18" fill="#2563eb">x</text>
          <text x="60" y="205" fontSize="14" fill="#64748b">{label}</text>
        </svg>
      </div>
    );
  }

  if (family === 1 || family === 3 || family === 4 || family === 5 || family === 6 || family === 9) {
    return null;
  }
}

function CircleDiagram({ questionIndex }: { questionIndex: number }) {
  const radius = [4, 5, 6, 7, 8][questionIndex % 5];

  return (
    <div className="overflow-hidden rounded-md border bg-white p-4">
      <svg viewBox="0 0 360 220" className="h-56 w-full" role="img" aria-label="Circle diagram">
        <circle cx="180" cy="110" r="75" fill="#f8fafc" stroke="#0f172a" strokeWidth="3" />
        <line x1="180" y1="110" x2="255" y2="110" stroke="#0f766e" strokeWidth="3" />
        <line x1="105" y1="110" x2="255" y2="110" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 5" />
        <text x="202" y="100" fontSize="18" fill="#0f766e">{radius} cm</text>
        <text x="150" y="204" fontSize="14" fill="#64748b">Find circumference or area as requested.</text>
      </svg>
    </div>
  );
}
