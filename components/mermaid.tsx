'use client';

import { useEffect, useId, useState } from 'react';

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, '');
  const [svg, setSvg] = useState('');

  useEffect(() => {
    let cancelled = false;
    import('mermaid').then(async (mod) => {
      const mermaid = mod.default;
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        themeVariables: {
          darkMode: true,
          background: "#1c1815",
          primaryColor: "#2a221c",
          primaryTextColor: "#f3e9d2",
          primaryBorderColor: "#3a322b",
          lineColor: "#c9bbaa",
          secondaryColor: "#8a5a12",
          secondaryTextColor: "#f3e9d2",
          secondaryBorderColor: "#f2a93b",
          tertiaryColor: "#f2a93b",
          tertiaryTextColor: "#14110f",
          tertiaryBorderColor: "#8a5a12",
          textColor: "#f3e9d2",
          fontSize: "14px",
        },
      });
      const { svg } = await mermaid.render(`mermaid-${id}`, chart.trim());
      if (!cancelled) setSvg(svg);
    });
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '100%',
        overflowX: 'auto',
        margin: '1.5rem 0',
      }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}