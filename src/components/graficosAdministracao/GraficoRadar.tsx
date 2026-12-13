"use client";

import { useState, useEffect, startTransition } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip } from "recharts";

type dadoGraficoRadar = { atitude: string; valor: number };

type designGrafico = {
  dados: dadoGraficoRadar[];
};

export function GraficoRadar({ dados }: designGrafico) {
  const [montado, setMontado] = useState(false);

  useEffect(() => {
    startTransition(() => {
      setMontado(true);
    });
  }, []);

  if (!montado) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          maxWidth: "250px",
          aspectRatio: 1,
        }}
        className="self-center"
      />
    );
  }

  return (
    <RadarChart
      style={{
        width: "100%",
        height: "100%",
        maxWidth: "250px",
        aspectRatio: 1,
      }}
      responsive
      data={dados}
      outerRadius="55%"
      className="self-center"
    >
      <PolarGrid gridType="polygon" stroke="var(--borda)" strokeDasharray="4 4" />

      <PolarAngleAxis
        dataKey="atitude"
        tick={{ fill: "var(--texto)", fontSize: 13, fontWeight: 600 }}
      />

      <PolarRadiusAxis
        angle={90}
        domain={[0, 5]}
        tickCount={5}
        tick={{ fill: "var(--texto-suave)", fontSize: 11 }}
        axisLine={false}
      />

      <Radar
        dataKey="valor"
        stroke="var(--primario)"
        strokeWidth={1.5}
        fill="var(--primario)"
        fillOpacity={0.35}
      />

      <Tooltip
        contentStyle={{
          backgroundColor: "var(--painel)",
          border: "none",
          borderRadius: 8,
        }}
        labelStyle={{ color: "var(--sobre-painel)", fontWeight: 600 }}
        itemStyle={{ color: "var(--sobre-painel)" }}
      />
    </RadarChart>
  );
}
