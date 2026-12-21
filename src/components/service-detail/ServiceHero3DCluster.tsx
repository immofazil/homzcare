import React from "react";
import type { ServiceVisualConfig } from "./service-config";

export function ServiceHero3DCluster({ config }: { config: ServiceVisualConfig }) {
  const { accent, cluster } = config;

  return (
    <div
      className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[520px] mx-auto py-8 px-4 select-none"
      style={{ perspective: "1400px" }}
    >
      {/* Subtle Ground Ambient Reflection / Contact Shadow on the Floor */}
      <div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-14 bg-black/60 blur-2xl rounded-full pointer-events-none"
        aria-hidden="true"
      />

      {/* 3D Staged Container with Top-Left Light Angle */}
      <div
        className="relative transform-gpu transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(7deg) rotateY(-12deg) rotateZ(2deg)",
        }}
      >
        {/* =========================================================================
            1) BASE HUB / CONTROLLER DOCK (Bottom Foundation Plate)
            Matte dark anodized plate with brushed metallic bevel and contact shadows
            ========================================================================= */}
        <div
          className="absolute -bottom-8 -right-4 sm:-right-8 w-64 sm:w-72 h-36 sm:h-40 rounded-2xl bg-[#0B1526] border border-white/10 z-10 overflow-hidden"
          style={{
            boxShadow: `
              0 30px 60px -15px rgba(0,0,0,0.9),
              0 12px 24px -8px rgba(0,0,0,0.7),
              inset 0 1px 1px rgba(255,255,255,0.25),
              inset 0 -2px 4px rgba(0,0,0,0.8)
            `,
          }}
        >
          {/* Top-edge 1px brushed metallic light catch */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {/* Hub Surface Details */}
          <div className="p-4 sm:p-5 flex flex-col justify-between h-full">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300">
                  HOMZCARE DOCK
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                {cluster.firmwareTag}
              </span>
            </div>

            {/* Recessed Port Indicators */}
            <div className="space-y-1.5 pt-2">
              <div className="text-[11px] font-bold text-white tracking-tight flex items-center justify-between">
                <span>{cluster.hubSpec}</span>
                <span className="text-[10px] font-mono font-normal text-emerald-400">ONLINE</span>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400">
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">PoE+ 48V</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">GIGABIT</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">ENC-256</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            2) 3D OPTICAL LENS / SENSOR APERTURE MODULE (Top-Right Staged)
            Multi-tier cylindrical physical lens with anti-reflective glass pupil
            ========================================================================= */}
        <div
          className="absolute -top-6 -right-2 sm:-right-4 w-36 h-36 sm:w-44 sm:h-44 rounded-full z-30 flex items-center justify-center"
          style={{
            background: "radial-gradient(circle at 35% 35%, #22324D 0%, #0D1726 65%, #050B14 100%)",
            boxShadow: `
              -12px 18px 36px -6px rgba(0,0,0,0.85),
              inset 0 2px 3px rgba(255,255,255,0.45),
              inset 0 -4px 8px rgba(0,0,0,0.9),
              0 0 0 2px rgba(255,255,255,0.12)
            `,
          }}
        >
          {/* Outer Knurled Rim Layer */}
          <div
            className="w-[84%] h-[84%] rounded-full flex items-center justify-center"
            style={{
              background: "conic-gradient(from 180deg at 50% 50%, #172437 0deg, #0A121E 90deg, #22334D 180deg, #0A121E 270deg, #172437 360deg)",
              boxShadow: "inset 0 1px 2px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.8)",
            }}
          >
            {/* Deep Multi-Coated Anti-Reflective Optical Glass Element */}
            <div
              className="relative w-[76%] h-[76%] rounded-full overflow-hidden flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 40% 40%, ${accent}33 0%, #030812 70%)`,
                boxShadow: "inset 0 3px 6px rgba(0,0,0,0.9), inset 0 -1px 3px rgba(255,255,255,0.2)",
              }}
            >
              {/* Internal Glass Sheen / Aperture Reflection */}
              <div
                className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-white/20 blur-md pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-violet-500/15 blur-sm pointer-events-none"
                aria-hidden="true"
              />

              {/* Central Optical Pupil & Sensor Label */}
              <div className="relative z-10 text-center">
                <div
                  className="w-4 h-4 rounded-full mx-auto mb-1 border"
                  style={{
                    backgroundColor: "#02060D",
                    borderColor: `${accent}88`,
                    boxShadow: `0 0 10px ${accent}66`,
                  }}
                />
                <span className="block text-[8px] font-mono font-bold tracking-widest text-slate-300 uppercase leading-none">
                  {cluster.lensBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            3) CENTER PIECE: 3D SMART CONTROLLER PHONE PREVIEW (Tilted Surface)
            Floating smartphone chassis with beveled titanium rim and live UI
            ========================================================================= */}
        <div
          className="relative w-64 sm:w-72 rounded-[2.2rem] bg-[#0F172A] border-2 border-white/20 z-20 overflow-hidden"
          style={{
            boxShadow: `
              0 25px 60px -10px rgba(0,0,0,0.9),
              0 15px 25px -5px rgba(0,0,0,0.7),
              inset 0 1px 2px rgba(255,255,255,0.5),
              inset 0 -2px 4px rgba(0,0,0,0.8)
            `,
          }}
        >
          {/* Glass Top-Left Directional Sheen */}
          <div
            className="absolute -top-12 -left-12 w-48 h-80 bg-gradient-to-br from-white/12 via-white/5 to-transparent rotate-12 pointer-events-none z-30"
            aria-hidden="true"
          />

          {/* Smartphone Inner Bezel */}
          <div className="p-3.5 bg-gradient-to-b from-[#070D18] to-[#0D1524]">
            {/* Top Speaker Ear-Pill & Status Bar */}
            <div className="flex items-center justify-between px-2 pt-1 pb-3 text-[10px] font-mono text-slate-400">
              <span className="font-bold text-white">12:45</span>
              <div className="w-14 h-3 bg-black rounded-full border border-white/10" aria-hidden="true" />
              <div className="text-slate-300">
                <span className="text-[9px]">98%</span>
              </div>
            </div>

            {/* In-App Service Status Card */}
            <div className="rounded-xl bg-[#131E33] border border-white/10 p-3.5 mb-3 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  {config.slug.replace("-", " ")}
                </span>
                <span
                  className="inline-flex items-center text-[9px] font-bold px-1.5 py-0.5 rounded font-mono uppercase"
                  style={{
                    backgroundColor: `${accent}22`,
                    color: accent,
                    border: `1px solid ${accent}44`,
                  }}
                >
                  VERIFIED
                </span>
              </div>

              <h4 className="text-sm font-bold font-heading text-white tracking-tight leading-tight">
                {cluster.phoneHeader}
              </h4>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                {cluster.phoneStatus}
              </p>

              {/* Realistic Control Telemetry Bar */}
              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="block text-[9px] font-mono uppercase text-slate-500">
                    {cluster.controlLabel}
                  </span>
                  <span className="text-[11px] font-bold font-heading text-white">
                    {cluster.controlValue}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Matrix (Tactile 3D Buttons) */}
            <div className="grid grid-cols-2 gap-2 text-center">
              <div
                className="py-2 px-2.5 rounded-lg bg-[#18263E] border border-white/10 flex flex-col items-center justify-center"
                style={{
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.15), 0 2px 4px rgba(0,0,0,0.4)",
                }}
              >
                <span className="text-[9px] font-mono text-slate-400 uppercase">LATENCY</span>
                <span className="text-xs font-bold font-mono text-emerald-400">12ms Local</span>
              </div>
              <div
                className="py-2 px-2.5 rounded-lg bg-[#18263E] border border-white/10 flex flex-col items-center justify-center"
                style={{
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.15), 0 2px 4px rgba(0,0,0,0.4)",
                }}
              >
                <span className="text-[9px] font-mono text-slate-400 uppercase">UPTIME</span>
                <span className="text-xs font-bold font-mono text-white">99.98%</span>
              </div>
            </div>

            {/* Dubai Operational Badge */}
            <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-center gap-3">
              <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">
                LICENSED IN DUBAI
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">
                24/7 ACTIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceHero3DCluster;
