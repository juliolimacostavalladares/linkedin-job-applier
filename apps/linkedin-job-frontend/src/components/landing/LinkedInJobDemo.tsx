// @ts-nocheck
"use client";

import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { 
  Briefcase, Search, Compass, FileText, CheckCircle2, 
  AlertCircle, BarChart3, Clock, Settings, HelpCircle, 
  Send, Layers, Bot, Sparkles, ShieldCheck, ArrowRight
} from 'lucide-react';

export const LinkedInJobDemo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // === SPRING CONFIGURATIONS (Google Physics Easing) ===
  const springCfg = { damping: 14, mass: 0.8, stiffness: 100 }; // elastic micro-interactions
  const smoothCfg = { damping: 18, mass: 1.0, stiffness: 80 };  // smooth transitions
  const bounceCfg = { damping: 12, mass: 0.9, stiffness: 90 };  // lively card drops

  // === TIMELINE SEGMENTS (Total: 600 frames / 20s) ===
  const t1 = spring({ frame: frame - 125, fps, config: smoothCfg });
  const t2 = spring({ frame: frame - 250, fps, config: smoothCfg });
  const t3 = spring({ frame: frame - 370, fps, config: smoothCfg });
  const t4 = spring({ frame: frame - 490, fps, config: smoothCfg });

  // Scene Visibility & Slide Animations
  const op0 = 1 - t1;
  const op1 = t1 - t2;
  const op2 = t2 - t3;
  const op3 = t3 - t4;
  const op4 = t4;

  const y0 = interpolate(t1, [0, 1], [0, -30]);
  const y1 = interpolate(t1, [0, 1], [30, 0]) + interpolate(t2, [0, 1], [0, -30]);
  const y2 = interpolate(t2, [0, 1], [30, 0]) + interpolate(t3, [0, 1], [0, -30]);
  const y3 = interpolate(t3, [0, 1], [30, 0]) + interpolate(t4, [0, 1], [0, -30]);
  const y4 = interpolate(t4, [0, 1], [30, 0]);

  // Sidebar Indicator Positions
  const nav0 = 1 - t1;
  const nav1 = t1 - t2;
  const nav2 = t2 - t3;
  const nav3 = t3 - t4;
  const nav4 = t4;

  // === CINEMATIC 2D CAMERA CHOREOGRAPHY ===
  // Slow continuous drifts (X, Y) to ensure natural canvas weight
  const driftX = interpolate(frame, [0, 600], [0, -1.5], { extrapolateRight: 'clamp' });
  const driftY = interpolate(frame, [0, 600], [0, -0.8], { extrapolateRight: 'clamp' });

  // Dynamic 2D camera pans to focus on active sections (focal highlights)
  const panX = 
    interpolate(t1, [0, 1], [0, -1.0]) + // focus right (list)
    interpolate(t2, [0, 1], [0, -0.5]) + // focus match metrics
    interpolate(t3, [0, 1], [0, 0.5]) +   // focus auto apply inputs
    interpolate(t4, [0, 1], [0, 0.3]);    // focus metric charts

  const panY = 
    interpolate(t1, [0, 1], [0, 0.3]) +
    interpolate(t2, [0, 1], [0, -0.6]) +
    interpolate(t3, [0, 1], [0, 1.0]) +
    interpolate(t4, [0, 1], [0, -0.6]);

  // Global scale factor with pullback zooms on transitions
  const baseScale = 1.02 + interpolate(frame, [0, 600], [0, 0.02]);
  const transitionZoom = 
    interpolate(t1, [0, 0.5, 1], [0, -0.04, 0]) +
    interpolate(t2, [0, 0.5, 1], [0, -0.04, 0]) +
    interpolate(t3, [0, 0.5, 1], [0, -0.04, 0]) +
    interpolate(t4, [0, 0.5, 1], [0, -0.04, 0]);

  const scale = baseScale + transitionZoom;

  // === CURSOR TRACKING PATHS (Interação do Mouse) ===
  const cursorCoordinates = useMemo(() => {
    // Defines coordinates [X, Y, clicked, hoverStateTargetId]
    if (frame < 40) {
      // Moves from bottom right to KPI card 1
      const p = spring({ frame, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [800, 390]),
        y: interpolate(p, [0, 1], [650, 185]),
        click: false,
        hover: 'kpi-1'
      };
    } else if (frame < 55) {
      // Performs a click on KPI card 1
      return { x: 390, y: 185, click: frame >= 43 && frame <= 48, hover: 'kpi-1' };
    } else if (frame < 125) {
      // Moves to and hovers on Ghost Mode banner
      const p = spring({ frame: frame - 55, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [390, 520]),
        y: interpolate(p, [0, 1], [185, 340]),
        click: false,
        hover: 'ghost-mode'
      };
    } else if (frame < 155) {
      // Moves to sidebar "Radar"
      const p = spring({ frame: frame - 125, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [520, 120]),
        y: interpolate(p, [0, 1], [340, 140]),
        click: false,
        hover: 'menu-radar'
      };
    } else if (frame < 165) {
      // Clicks "Radar"
      return { x: 120, y: 140, click: frame >= 157 && frame <= 162, hover: 'menu-radar' };
    } else if (frame < 250) {
      // Drifts in the job search dashboard
      const p = spring({ frame: frame - 165, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [120, 480]),
        y: interpolate(p, [0, 1], [140, 220]),
        click: false,
        hover: 'job-item-1'
      };
    } else if (frame < 280) {
      // Moves to matching panel header
      const p = spring({ frame: frame - 250, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [480, 810]),
        y: interpolate(p, [0, 1], [220, 160]),
        click: false,
        hover: 'match-score'
      };
    } else if (frame < 370) {
      // Moves to Ollama AI indicator
      const p = spring({ frame: frame - 280, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [810, 530]),
        y: interpolate(p, [0, 1], [160, 310]),
        click: false,
        hover: 'ollama-indicator'
      };
    } else if (frame < 390) {
      // Moves to Input 1 (Nome)
      const p = spring({ frame: frame - 370, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [530, 450]),
        y: interpolate(p, [0, 1], [310, 290]),
        click: false,
        hover: 'input-name'
      };
    } else if (frame < 400) {
      // Clicks Input 1
      return { x: 450, y: 290, click: frame >= 392 && frame <= 396, hover: 'input-name' };
    } else if (frame < 420) {
      // Drifts while typing Input 1
      return { x: 450, y: 290, click: false, hover: 'input-name' };
    } else if (frame < 435) {
      // Moves to Input 2 (Salário)
      const p = spring({ frame: frame - 420, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [450, 450]),
        y: interpolate(p, [0, 1], [290, 375]),
        click: false,
        hover: 'input-salary'
      };
    } else if (frame < 442) {
      // Clicks Input 2
      return { x: 450, y: 375, click: frame >= 436 && frame <= 440, hover: 'input-salary' };
    } else if (frame < 460) {
      // Drifts while typing Input 2
      return { x: 450, y: 375, click: false, hover: 'input-salary' };
    } else if (frame < 475) {
      // Moves to "Enviar Candidatura" button
      const p = spring({ frame: frame - 460, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [450, 810]),
        y: interpolate(p, [0, 1], [375, 480]),
        click: false,
        hover: 'submit-button'
      };
    } else if (frame < 490) {
      // Clicks "Enviar Candidatura"
      return { x: 810, y: 480, click: frame >= 477 && frame <= 482, hover: 'submit-button' };
    } else if (frame < 520) {
      // Moves to Sidebar "Analytics"
      const p = spring({ frame: frame - 490, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [810, 120]),
        y: interpolate(p, [0, 1], [480, 220]),
        click: false,
        hover: 'menu-analytics'
      };
    } else if (frame < 530) {
      // Clicks "Analytics"
      return { x: 120, y: 220, click: frame >= 522 && frame <= 527, hover: 'menu-analytics' };
    } else {
      // Drifts on Analytics screen
      const p = spring({ frame: frame - 530, fps, config: smoothCfg });
      return {
        x: interpolate(p, [0, 1], [120, 520]),
        y: interpolate(p, [0, 1], [220, 260]),
        click: false,
        hover: 'analytics-charts'
      };
    }
  }, [frame, fps]);

  // Click Ripple Calculations
  const clickSpring = spring({ 
    frame: cursorCoordinates.click ? frame % 5 : 0, 
    fps, 
    config: { damping: 10, mass: 0.4, stiffness: 150 } 
  });
  const ripScale = interpolate(clickSpring, [0, 1], [0.3, 2.0]);
  const ripOpacity = interpolate(clickSpring, [0, 1], [0.9, 0]);

  // === MICRO-ANIMATIONS AND SCENE TRIGGERS ===
  // Radar Sweep rotation (Scene 2)
  const radarSweep = (frame * 6) % 360;

  // Staggered KPI Card entrances (Scene 1)
  const kpiStagger1 = spring({ frame, fps, config: bounceCfg });
  const kpiStagger2 = spring({ frame: frame - 8, fps, config: bounceCfg });
  const kpiStagger3 = spring({ frame: frame - 16, fps, config: bounceCfg });
  const kpiStagger4 = spring({ frame: frame - 24, fps, config: bounceCfg });

  // Staggered Discovered Job Card entrances (Scene 2)
  const jobStagger1 = spring({ frame: frame - 130, fps, config: springCfg });
  const jobStagger2 = spring({ frame: frame - 142, fps, config: springCfg });
  const jobStagger3 = spring({ frame: frame - 154, fps, config: springCfg });

  // AI checklist check entries - ALL successful checkmarks (Scene 3)
  const check1 = spring({ frame: frame - 260, fps, config: springCfg });
  const check2 = spring({ frame: frame - 275, fps, config: springCfg });
  const check3 = spring({ frame: frame - 290, fps, config: springCfg });
  const check4 = spring({ frame: frame - 305, fps, config: springCfg });

  // Auto apply field typing & upload progress (Scene 4)
  const typingProg1 = interpolate(frame, [385, 410], [0, 24], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const nameVal = "Julio Lima C. Valladares".substring(0, Math.floor(typingProg1));

  const typingProg2 = interpolate(frame, [430, 450], [0, 20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const salaryVal = "Compatível com a vaga".substring(0, Math.floor(typingProg2));

  const uploadProgress = interpolate(frame, [450, 470], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  
  const statusLogText = frame < 390 
    ? 'Preparando preenchimento ghost...' 
    : (frame < 430 ? 'Preenchendo Nome...' : (frame < 455 ? 'Respondendo Pretensão...' : (frame < 475 ? 'Fazendo upload do PDF...' : 'Enviando Candidatura...')));

  // Analytics charts animations (Scene 5)
  const chartHeight1 = interpolate(spring({ frame: frame - 510, fps, config: bounceCfg }), [0, 1], [0, 75]);
  const chartHeight2 = interpolate(spring({ frame: frame - 522, fps, config: bounceCfg }), [0, 1], [0, 95]);
  const chartHeight3 = interpolate(spring({ frame: frame - 534, fps, config: bounceCfg }), [0, 1], [0, 60]);
  const chartHeight4 = interpolate(spring({ frame: frame - 546, fps, config: bounceCfg }), [0, 1], [0, 85]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#030303', fontFamily: 'system-ui, -apple-system, sans-serif', color: '#f3f4f6', overflow: 'hidden' }}>
      
      {/* 2D PAN AND ZOOM DRIFT WRAPPER */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${driftX + panX}%, ${driftY + panY}%)`,
          transformOrigin: '50% 50%',
          display: 'flex',
          flexDirection: 'row',
          willChange: 'transform',
        }}
      >
        
        {/* SIDEBAR NAVIGATION PANEL */}
        <div style={{ width: 250, borderRight: '1px solid #18181b', backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', flexShrink: 0, zIndex: 10 }}>
          <div style={{ height: 64, display: 'flex', alignItems: 'center', padding: '0 24px', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#0a66c2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                in
              </div>
              <div>
                <span style={{ fontSize: 16, fontWeight: 'bold', color: 'white', display: 'block', lineHeight: 1 }}>JobExplorer</span>
                <span style={{ fontSize: 10, color: '#a1a1aa' }}>Anti-Bloqueio v1.0</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <SidebarItem icon={<Layers size={18} />} label="Geral" activeProgress={nav0} hovered={cursorCoordinates.hover === 'menu-geral'} />
            <SidebarItem icon={<Search size={18} />} label="Varredura Radar" activeProgress={nav1} hovered={cursorCoordinates.hover === 'menu-radar'} />
            <SidebarItem icon={<Bot size={18} />} label="Filtros de IA" activeProgress={nav2} hovered={cursorCoordinates.hover === 'menu-ia'} />
            <SidebarItem icon={<Send size={18} />} label="Ghost Auto-Apply" activeProgress={nav3} hovered={cursorCoordinates.hover === 'menu-apply'} />
            <SidebarItem icon={<BarChart3 size={18} />} label="Analytics" activeProgress={nav4} hovered={cursorCoordinates.hover === 'menu-analytics'} />
          </div>

          <div style={{ marginTop: 'auto', padding: 24, borderTop: '1px solid #18181b', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#27272a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 'bold', color: '#a1a1aa' }}>
              JL
            </div>
            <div>
              <span style={{ fontSize: 12, fontWeight: 'bold', color: 'white', display: 'block' }}>Julio Lima</span>
              <span style={{ fontSize: 10, color: '#22c55e', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#22c55e', display: 'inline-block' }} /> Conectado
              </span>
            </div>
          </div>
        </div>

        {/* MAIN INTERACTION CANVAS AREA */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', backgroundColor: '#050507' }}>
          
          {/* HEADER BAR */}
          <div style={{ height: 64, borderBottom: '1px solid #18181b', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', backgroundColor: '#09090b' }}>
            <span style={{ color: '#a1a1aa', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
              Status da Automação: <span style={{ color: '#22c55e', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#22c55e', display: 'inline-block' }} /> GHOST MODE ATIVO
              </span>
            </span>
            <div style={{ display: 'flex', gap: 12 }}>
              <button style={{ backgroundColor: '#18181b', border: '1px solid #27272a', color: '#a1a1aa', fontSize: 12, padding: '6px 12px', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Settings size={14} /> Ajustes
              </button>
            </div>
          </div>

          <div style={{ position: 'absolute', inset: 0, top: 64 }}>
            
            {/* SCENE 1: DASHBOARD */}
            <div style={{ position: 'absolute', inset: 32, opacity: op0, transform: `translateY(${y0}px)`, pointerEvents: op0 > 0.5 ? 'auto' : 'none', display: 'flex', flexDirection: 'column', gap: 24 }}>
              
              {/* Staggered KPI Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                <div style={{ transform: `scale(${kpiStagger1})`, opacity: kpiStagger1 }}>
                  <KPICard label="Vagas Mapeadas" value="1.248" change="+12% hoje" icon={<Search size={18} color="#0a66c2" />} hovered={cursorCoordinates.hover === 'kpi-1'} />
                </div>
                <div style={{ transform: `scale(${kpiStagger2})`, opacity: kpiStagger2 }}>
                  <KPICard label="Perfil Compatível" value="512" change="100% Match" icon={<Compass size={18} color="#22c55e" />} hovered={cursorCoordinates.hover === 'kpi-2'} />
                </div>
                <div style={{ transform: `scale(${kpiStagger3})`, opacity: kpiStagger3 }}>
                  <KPICard label="Candidaturas" value="342" change="Anti-Bloqueio Seguro" icon={<Send size={18} color="#22c55e" />} hovered={cursorCoordinates.hover === 'kpi-3'} />
                </div>
                <div style={{ transform: `scale(${kpiStagger4})`, opacity: kpiStagger4 }}>
                  <KPICard label="Horas Salvas" value="18.5h" change="Automação ativa" icon={<Clock size={18} color="#a855f7" />} hovered={cursorCoordinates.hover === 'kpi-4'} />
                </div>
              </div>

              {/* Lower Bento Block */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, flex: 1 }}>
                
                {/* Account Protection Card (Pain Point resolved details) */}
                <div style={{ 
                  border: '1px solid #18181b', 
                  borderRadius: 12, 
                  padding: 24, 
                  backgroundColor: '#09090b', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: 16,
                  transform: cursorCoordinates.hover === 'ghost-mode' ? 'scale(1.02)' : 'scale(1.0)',
                  boxShadow: cursorCoordinates.hover === 'ghost-mode' ? '0 0 20px rgba(34, 197, 94, 0.15)' : 'none'
                }}>
                  <h3 style={{ margin: 0, color: 'white', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ShieldCheck size={18} color="#22c55e" />
                    Tecnologia Anti-Bloqueio (Ghost Mode)
                  </h3>
                  <div style={{ border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: 8, padding: 16, backgroundColor: 'rgba(34,197,94,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 13, fontWeight: 'bold', color: 'white', display: 'block' }}>Simulador de Padrão Humano</span>
                      <span style={{ fontSize: 11, color: '#a1a1aa' }}>Executa rolagens, digitação tecla a tecla e delays aleatórios para contornar os algoritmos de detecção do LinkedIn.</span>
                    </div>
                    <span style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 'bold', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                      SEGURO
                    </span>
                  </div>
                  <p style={{ color: '#71717a', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                    Diferente de robôs tradicionais que enviam requisições de API suspeitas ou cliques ultra velozes, a nossa extensão local preenche os formulários diretamente no navegador exatamente como você faria, garantindo total conformidade e eliminando risco de restrição de conta.
                  </p>
                </div>

                {/* Session status right mini-card */}
                <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: 11, color: '#71717a', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>Taxa de Sucesso</span>
                    <span style={{ fontSize: 36, fontWeight: 'bold', color: 'white' }}>100%</span>
                  </div>
                  <div style={{ borderTop: '1px solid #18181b', paddingTop: 16 }}>
                    <span style={{ fontSize: 12, color: '#22c55e', fontWeight: 600, display: 'block' }}>★ Sem Bloqueios</span>
                    <span style={{ fontSize: 11, color: '#71717a' }}>Uso de cookies locais mantidos localmente na máquina, sem envio de credenciais para servidores de terceiros.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SCENE 2: JOBSEARCH RADAR */}
            <div style={{ position: 'absolute', inset: 32, opacity: op1, transform: `translateY(${y1}px)`, pointerEvents: op1 > 0.5 ? 'auto' : 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              
              {/* Left Side: Scanning radar sweep */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
                <div style={{ zIndex: 2 }}>
                  <span style={{ color: '#0a66c2', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>Varredura Inteligente</span>
                  <h3 style={{ color: 'white', margin: '4px 0 16px 0', fontSize: 20 }}>Mapeando Vagas Recentes</h3>
                  <p style={{ color: '#a1a1aa', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    A extensão analisa a timeline do LinkedIn em background, encontrando vagas que se alinham 100% com o seu perfil.
                  </p>
                </div>

                {/* Circular Radar Graphic */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, margin: '20px 0', position: 'relative', height: 180 }}>
                  <div style={{ width: 140, height: 140, borderRadius: 70, border: '1px solid #1a1a1e', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ width: 90, height: 90, borderRadius: 45, border: '1px solid #27272a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <div style={{ width: 40, height: 40, borderRadius: 20, border: '1px solid #3f3f46', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#0a66c2', boxShadow: '0 0 12px #0a66c2' }} />
                      </div>
                    </div>
                    {/* Rotating Radar Sweep Segment */}
                    <div style={{
                      position: 'absolute',
                      width: 70,
                      height: 70,
                      top: 0,
                      left: 70,
                      transform: `rotate(${radarSweep}deg)`,
                      transformOrigin: '0% 100%',
                      background: 'linear-gradient(45deg, rgba(10, 102, 194, 0.15) 0%, transparent 100%)',
                      borderRight: '1.5px solid rgba(10, 102, 194, 0.4)'
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#22c55e', zIndex: 2 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#22c55e', display: 'inline-block' }} />
                  Procurando por: Desenvolvedor React / TypeScript
                </div>
              </div>

              {/* Right Side: Discovered jobs stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'center' }}>
                <div style={{ transform: `scale(${jobStagger1})`, opacity: jobStagger1 }}>
                  <DiscoveredJobCard company="Vercel" title="Frontend Engineer (React)" match={100} salary="R$ 15k - R$ 20k" tags={['React', 'Next.js', 'TypeScript']} />
                </div>
                <div style={{ transform: `scale(${jobStagger2})`, opacity: jobStagger2 }}>
                  <DiscoveredJobCard company="Stripe" title="React Developer - Checkout" match={100} salary="R$ 16k - R$ 22k" tags={['React', 'TypeScript', 'CSS']} />
                </div>
                <div style={{ transform: `scale(${jobStagger3})`, opacity: jobStagger3 }}>
                  <DiscoveredJobCard company="Linear" title="Senior Frontend (Design Systems)" match={100} salary="R$ 18k - R$ 24k" tags={['TypeScript', 'React', 'Tailwind']} />
                </div>
              </div>
            </div>

            {/* SCENE 3: JOBMATCH AI (100% Success Match, No Missing skills) */}
            <div style={{ position: 'absolute', inset: 32, opacity: op2, transform: `translateY(${y2}px)`, pointerEvents: op2 > 0.5 ? 'auto' : 'none', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
              
              {/* Left Column: Job Description and AI Analysis */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <span style={{ color: '#a855f7', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>Ollama AI Engine</span>
                  <h3 style={{ color: 'white', margin: '4px 0 0 0', fontSize: 20 }}>Análise de Compatibilidade</h3>
                </div>

                <div style={{ backgroundColor: '#030303', border: '1px solid #18181b', borderRadius: 8, padding: 16 }}>
                  <span style={{ color: '#71717a', fontSize: 11, display: 'block', marginBottom: 6 }}>VAGA ENCONTRADA</span>
                  <h4 style={{ color: 'white', margin: '0 0 4px 0', fontSize: 15 }}>Senior React Developer</h4>
                  <span style={{ color: '#0a66c2', fontSize: 12, fontWeight: '600' }}>Vercel · Full-time · Remoto</span>
                  <p style={{ color: '#a1a1aa', fontSize: 12, lineHeight: 1.5, marginTop: 12, marginBottom: 0 }}>
                    \"Buscamos uma pessoa desenvolvedora experiente em React, TypeScript e Tailwind CSS para criar interfaces de alta performance e integrar com APIs modernas...\"
                  </p>
                </div>

                {/* AI Matching Checklist - 100% Success checkmarks */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <ChecklistItem label="React & TypeScript (100% Compatível)" checked={check1} />
                  <ChecklistItem label="Tailwind CSS & Design System (Compatível)" checked={check2} />
                  <ChecklistItem label="Experiência com APIs e integrações (Compatível)" checked={check3} />
                  <ChecklistItem label="Otimização ATS para Currículo (Aplicado com Sucesso)" checked={check4} />
                </div>
              </div>

              {/* Right Column: IA Matching Score Circular Gauge */}
              <div style={{ 
                border: '1px solid #18181b', 
                borderRadius: 12, 
                padding: 24, 
                backgroundColor: '#09090b', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: 20,
                transform: cursorCoordinates.hover === 'match-score' ? 'scale(1.02)' : 'scale(1.0)',
                boxShadow: cursorCoordinates.hover === 'match-score' ? '0 0 20px rgba(168, 85, 247, 0.15)' : 'none'
              }}>
                <div style={{ position: 'relative', width: 140, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {/* Decorative glowing border rings */}
                  <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '4px solid #18181b' }} />
                  <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '4px solid transparent', borderTopColor: '#a855f7', borderRightColor: '#a855f7', borderLeftColor: '#a855f7', transform: 'rotate(45deg)' }} />
                  
                  <div style={{ textAlign: 'center', zIndex: 2 }}>
                    <span style={{ fontSize: 36, fontWeight: 'bold', color: 'white', display: 'block', lineHeight: 1 }}>100%</span>
                    <span style={{ fontSize: 10, color: '#22c55e', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5 }}>Perfeito</span>
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: 15, display: 'block', marginBottom: 4 }}>Perfil Recomendado!</span>
                  <span style={{ color: '#a1a1aa', fontSize: 12 }}>Nossa IA analisou os requisitos e garante aderência total sem distorções no currículo.</span>
                </div>
              </div>
            </div>

            {/* SCENE 4: GHOST AUTO-APPLY FORM FILLING */}
            <div style={{ position: 'absolute', inset: 32, opacity: op3, transform: `translateY(${y3}px)`, pointerEvents: op3 > 0.5 ? 'auto' : 'none', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
              
              {/* Left Column: Simulated Form prefilled letter by letter */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <span style={{ color: '#22c55e', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>Autopreenchimento Ghost</span>
                  <h3 style={{ color: 'white', margin: '4px 0 0 0', fontSize: 18 }}>Candidatura Rápida LinkedIn</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {/* Name field */}
                  <div>
                    <label style={{ fontSize: 11, color: '#a1a1aa', display: 'block', marginBottom: 4 }}>Nome Completo</label>
                    <input 
                      type="text" 
                      readOnly 
                      value={nameVal} 
                      style={{ 
                        width: '100%', 
                        boxSizing: 'border-box', 
                        backgroundColor: '#030303', 
                        border: cursorCoordinates.hover === 'input-name' ? '1px solid #0a66c2' : '1px solid #27272a', 
                        padding: '8px 12px', 
                        borderRadius: 6, 
                        color: 'white', 
                        fontSize: 13, 
                        fontFamily: 'monospace',
                        boxShadow: cursorCoordinates.hover === 'input-name' ? '0 0 8px rgba(10,102,194,0.3)' : 'none'
                      }} 
                    />
                  </div>

                  {/* Salary answer */}
                  <div>
                    <label style={{ fontSize: 11, color: '#a1a1aa', display: 'block', marginBottom: 4 }}>Pretensão Salarial</label>
                    <input 
                      type="text" 
                      readOnly 
                      value={salaryVal} 
                      style={{ 
                        width: '100%', 
                        boxSizing: 'border-box', 
                        backgroundColor: '#030303', 
                        border: cursorCoordinates.hover === 'input-salary' ? '1px solid #0a66c2' : '1px solid #27272a', 
                        padding: '8px 12px', 
                        borderRadius: 6, 
                        color: 'white', 
                        fontSize: 13, 
                        fontFamily: 'monospace',
                        boxShadow: cursorCoordinates.hover === 'input-salary' ? '0 0 8px rgba(10,102,194,0.3)' : 'none'
                      }} 
                    />
                  </div>

                  {/* Resume upload indicator with smooth progress fill */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: '#030303', border: '1px solid #27272a', padding: 12, borderRadius: 6, marginTop: 4 }}>
                    <FileText size={18} color="#0a66c2" />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 12, color: 'white', display: 'block', fontWeight: 600 }}>Julio_Resume_Frontend.pdf</span>
                      <span style={{ fontSize: 10, color: '#71717a' }}>
                        {uploadProgress < 100 ? `Fazendo upload... ${Math.round(uploadProgress)}%` : 'PDF Carregado com Sucesso'}
                      </span>
                    </div>
                    {uploadProgress >= 100 && <CheckCircle2 size={16} color="#22c55e" />}
                  </div>
                </div>
              </div>

              {/* Right Column: Session logs and Confirm button */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <span style={{ color: '#22c55e', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' }}>Console da Extensão</span>
                  <h3 style={{ color: 'white', margin: '4px 0 0 0', fontSize: 18 }}>Atividade Recente</h3>
                </div>

                <div style={{ flex: 1, backgroundColor: '#030303', border: '1px solid #18181b', borderRadius: 8, padding: 16, fontFamily: 'monospace', fontSize: 11, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ color: '#22c55e' }}>[OK] Extensão Chrome ativa (Ghost Mode)</div>
                  <div style={{ color: '#22c55e' }}>[OK] Mapeamento de formulário concluído</div>
                  <div style={{ color: '#eab308' }}>[PROCESS] {statusLogText}</div>
                  {frame > 410 && <div style={{ color: '#22c55e' }}>[OK] Inputs preenchidos com delays humanos</div>}
                  {frame > 470 && <div style={{ color: '#22c55e' }}>[OK] Currículo otimizado anexado com sucesso</div>}
                  {frame > 480 && <div style={{ color: '#38bdf8', fontWeight: 'bold' }}>[SUCCESS] Candidatura enviada sem alertas!</div>}
                </div>

                {/* Application submission button */}
                <div>
                  <button style={{ 
                    width: '100%', 
                    backgroundColor: frame >= 480 ? '#22c55e' : '#0a66c2', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: 8, 
                    padding: '12px', 
                    fontWeight: 'bold', 
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    transform: cursorCoordinates.hover === 'submit-button' ? 'scale(1.03)' : 'scale(1.0)',
                    boxShadow: cursorCoordinates.hover === 'submit-button' ? '0 0 12px rgba(10,102,194,0.3)' : 'none'
                  }}>
                    {frame >= 480 ? (
                      <>Candidatura Enviada! <CheckCircle2 size={16} /></>
                    ) : (
                      <>Enviar Candidatura <ArrowRight size={16} /></>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* SCENE 5: ANALYTICS & RETORNOS */}
            <div style={{ position: 'absolute', inset: 32, opacity: op4, transform: `translateY(${y4}px)`, pointerEvents: op4 > 0.5 ? 'auto' : 'none', display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Funnel & Metrics grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, flex: 1 }}>
                
                {/* Visual Chart */}
                <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <h3 style={{ margin: 0, color: 'white', fontSize: 16 }}>Candidaturas por Dia</h3>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', gap: 16, height: 160, borderBottom: '1px solid #18181b', paddingBottom: 12 }}>
                    <ChartBar label="Seg" value="12" height={chartHeight1} />
                    <ChartBar label="Ter" value="18" height={chartHeight2} isPrimary />
                    <ChartBar label="Qua" value="8" height={chartHeight3} />
                    <ChartBar label="Qui" value="15" height={chartHeight4} isPrimary />
                  </div>
                </div>

                {/* Performance stats right column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 20, backgroundColor: '#09090b', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ fontSize: 11, color: '#71717a', display: 'block', marginBottom: 4 }}>RETORNO DE VAGAS</span>
                    <span style={{ fontSize: 32, fontWeight: 'bold', color: '#22c55e' }}>18 Contatos</span>
                    <span style={{ fontSize: 11, color: '#a1a1aa', marginTop: 4 }}>Contatos diretos iniciados por recrutadores.</span>
                  </div>

                  <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 20, backgroundColor: '#09090b', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ fontSize: 11, color: '#71717a', display: 'block', marginBottom: 4 }}>DURAÇÃO DA CONTA</span>
                    <span style={{ fontSize: 32, fontWeight: 'bold', color: '#0a66c2' }}>100% Segura</span>
                    <span style={{ fontSize: 11, color: '#a1a1aa', marginTop: 4 }}>Nenhum alerta ou restrição registrada.</span>
                  </div>
                </div>

              </div>

              {/* Lower Endcard banner */}
              <div style={{ border: '1px solid rgba(10, 102, 194, 0.2)', borderRadius: 12, padding: 20, backgroundColor: 'rgba(10, 102, 194, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <Sparkles size={24} color="#0a66c2" />
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 'bold', color: 'white', display: 'block' }}>Comece a Acelerar suas Candidaturas</span>
                    <span style={{ fontSize: 12, color: '#a1a1aa' }}>Evite bloqueios e economize horas de preenchimento manual agora mesmo com o JobExplorer.</span>
                  </div>
                </div>
                <button style={{ backgroundColor: '#0a66c2', color: 'white', border: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 'bold', fontSize: 13, cursor: 'pointer' }}>
                  Instalar Extensão
                </button>
              </div>
            </div>

          </div>
        </div>

      </AbsoluteFill>

      {/* CLICK RIPPLE GRAPHIC (Frame locked click expansion) */}
      {cursorCoordinates.click && (
        <div style={{
          position: 'absolute',
          left: cursorCoordinates.x - 16,
          top: cursorCoordinates.y - 16,
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: `2px solid #0a66c2`,
          transform: `scale(${ripScale})`,
          opacity: ripOpacity,
          zIndex: 9998,
          pointerEvents: 'none',
        }} />
      )}

      {/* PREMIUM SIMULATED CURSOR OVERLAY */}
      <div style={{
        position: 'absolute',
        left: cursorCoordinates.x,
        top: cursorCoordinates.y,
        zIndex: 9999,
        pointerEvents: 'none',
        transform: cursorCoordinates.click ? 'scale(0.85)' : 'scale(1.0)',
      }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5.65 12.38L19.56 5.65L12.38 19.56L10.82 13.17L5.65 12.38Z" fill="white" stroke="#000000" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>

    </AbsoluteFill>
  );
};

// ================== HELPER SUBCOMPONENTS ==================

// Sidebar Navigation Item
interface SidebarItemProps {
  icon?: React.ReactNode;
  label: string;
  activeProgress?: number;
  hovered?: boolean;
}

const SidebarItem = ({ icon, label, activeProgress = 0, hovered = false }: SidebarItemProps) => {
  const bgOpacity = interpolate(activeProgress, [0, 1], [0, 1]);
  const isActive = activeProgress > 0.5;
  
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 16px', borderRadius: 8,
      backgroundColor: `rgba(10, 102, 194, ${bgOpacity * 0.15})`,
      border: `1px solid ${isActive ? '#0a66c2' : (hovered ? 'rgba(255,255,255,0.08)' : 'transparent')}`,
      margin: '2px 16px',
      color: isActive ? 'white' : '#71717a',
      fontWeight: isActive ? 600 : 500,
      fontSize: 14,
      transform: hovered ? 'translateX(4px)' : 'translateX(0)',
    }}>
      {icon}
      <span>{label}</span>
    </div>
  );
};

// Bento KPI Card (Scene 1)
interface KPICardProps {
  label: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  hovered?: boolean;
}

const KPICard = ({ label, value, change, icon, hovered = false }: KPICardProps) => {
  return (
    <div style={{ 
      border: '1px solid #18181b', 
      borderRadius: 12, 
      padding: 20, 
      backgroundColor: '#09090b', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 12,
      transform: hovered ? 'scale(1.03)' : 'scale(1.0)',
      boxShadow: hovered ? '0 0 16px rgba(10, 102, 194, 0.12)' : 'none',
      borderColor: hovered ? '#0a66c2' : '#18181b',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#71717a', fontSize: 12, fontWeight: 500 }}>{label}</span>
        {icon}
      </div>
      <div>
        <h4 style={{ margin: '0 0 2px 0', fontSize: 24, fontWeight: 'bold', color: 'white', letterSpacing: -0.5 }}>{value}</h4>
        <span style={{ fontSize: 11, color: '#22c55e', fontWeight: 600 }}>{change}</span>
      </div>
    </div>
  );
};

// Discovered Job List Card (Scene 2)
interface DiscoveredJobCardProps {
  company: string;
  title: string;
  match: number;
  salary: string;
  tags: string[];
}

const DiscoveredJobCard = ({ company, title, match, salary, tags }: DiscoveredJobCardProps) => {
  return (
    <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 16, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: 11, color: '#71717a', display: 'block' }}>{company}</span>
          <h4 style={{ margin: '2px 0 0 0', color: 'white', fontSize: 14, fontWeight: 600 }}>{title}</h4>
        </div>
        <span style={{ fontSize: 12, color: '#22c55e', fontWeight: 'bold', backgroundColor: 'rgba(34,197,94,0.1)', padding: '2px 8px', borderRadius: 20 }}>
          {match}% Match
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #18181b', paddingTop: 10 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {tags.map((t, idx) => (
            <span key={idx} style={{ fontSize: 10, color: '#a1a1aa', backgroundColor: '#18181b', padding: '2px 6px', borderRadius: 4 }}>{t}</span>
          ))}
        </div>
        <span style={{ fontSize: 11, color: 'white', fontWeight: 500 }}>{salary}</span>
      </div>
    </div>
  );
};

// Checklist Item (Scene 3)
interface ChecklistItemProps {
  label: string;
  checked: number;
}

const ChecklistItem = ({ label, checked }: ChecklistItemProps) => {
  const scale = interpolate(checked, [0, 1], [0.8, 1]);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      opacity: checked,
      transform: `scale(${scale})`,
    }}>
      <CheckCircle2 size={18} color="#22c55e" />
      <span style={{ fontSize: 13, color: 'white' }}>
        {label}
      </span>
    </div>
  );
};

// Chart Bar (Scene 5)
interface ChartBarProps {
  label: string;
  value: string;
  height: number;
  isPrimary?: boolean;
}

const ChartBar = ({ label, value, height, isPrimary = false }: ChartBarProps) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
      <span style={{ fontSize: 11, color: '#a1a1aa' }}>{value}</span>
      <div style={{
        width: '100%',
        maxWidth: 40,
        height: height,
        borderRadius: '6px 6px 0 0',
        backgroundColor: isPrimary ? '#0a66c2' : '#27272a',
        boxShadow: isPrimary ? '0 0 16px rgba(10, 102, 194, 0.4)' : 'none'
      }} />
      <span style={{ fontSize: 11, color: '#71717a' }}>{label}</span>
    </div>
  );
};
