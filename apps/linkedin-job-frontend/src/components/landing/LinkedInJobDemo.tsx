// @ts-nocheck
"use client";

import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { 
  Briefcase, Search, Compass, FileText, CheckCircle2, 
  AlertCircle, BarChart3, Clock, Settings, HelpCircle, 
  Send, Layers, Bot, Sparkles, ShieldCheck 
} from 'lucide-react';

export const LinkedInJobDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // === TIMINGS & PHYSICS PRESETS ===
  const smoothCfg = { damping: 18, stiffness: 60, mass: 1.2 };
  const springCfg = { damping: 12, stiffness: 90, mass: 0.8 };
  const quickCfg = { damping: 10, stiffness: 120, mass: 0.6 };

  // Transitions between scenes (100-frame durations with offset overlays)
  const t1 = spring({ frame: frame - 110, fps, config: smoothCfg }); // Dashboard -> JobSearch
  const t2 = spring({ frame: frame - 230, fps, config: smoothCfg }); // JobSearch -> JobMatch
  const t3 = spring({ frame: frame - 350, fps, config: smoothCfg }); // JobMatch -> AutoApply
  const t4 = spring({ frame: frame - 470, fps, config: smoothCfg }); // AutoApply -> Analytics

  // === OPACITY & VISIBILITY MAPPINGS ===
  const op0 = 1 - t1;
  const op1 = t1 - t2;
  const op2 = t2 - t3;
  const op3 = t3 - t4;
  const op4 = t4;

  // Title vertical scroll offsets
  const y0 = interpolate(t1, [0, 1], [0, -45]);
  const y1 = interpolate(t1, [0, 1], [45, 0]) + interpolate(t2, [0, 1], [0, -45]);
  const y2 = interpolate(t2, [0, 1], [45, 0]) + interpolate(t3, [0, 1], [0, -45]);
  const y3 = interpolate(t3, [0, 1], [45, 0]) + interpolate(t4, [0, 1], [0, -45]);
  const y4 = interpolate(t4, [0, 1], [45, 0]);

  // Navigation indicator highlight bindings
  const nav0 = 1 - t1;
  const nav1 = t1 - t2;
  const nav2 = t2 - t3;
  const nav3 = t3 - t4;
  const nav4 = t4;

  // === CINEMATIC 3D CAMERA CHOREOGRAPHY ===
  // Slow continuous drifts (pitch, yaw, roll) to ensure natural canvas weight
  const baseRotateX = interpolate(frame, [0, 600], [5, -3]);
  const baseRotateY = interpolate(frame, [0, 600], [-7, 3]);
  const rotateZ = interpolate(frame, [0, 600], [-0.8, 0.8]);
  const driftX = interpolate(frame, [0, 600], [0, -4], { extrapolateRight: 'clamp' });

  // Transition impact kicks - tilts the view slightly on scene switches for depth
  const transitionTiltX = 
    interpolate(t1, [0, 0.4, 1], [0, -6, 0]) +
    interpolate(t2, [0, 0.4, 1], [0, 5, 0]) +
    interpolate(t3, [0, 0.4, 1], [0, -5, 0]) +
    interpolate(t4, [0, 0.4, 1], [0, 6, 0]);

  const transitionTiltY = 
    interpolate(t1, [0, 0.4, 1], [0, 10, 0]) +
    interpolate(t2, [0, 0.4, 1], [0, -9, 0]) +
    interpolate(t3, [0, 0.4, 1], [0, 8, 0]) +
    interpolate(t4, [0, 0.4, 1], [0, -10, 0]);

  const rotateX = baseRotateX + transitionTiltX;
  const rotateY = baseRotateY + transitionTiltY;

  // Dolly Zoom (Perspective Depth along Z axis)
  // Pulls back smoothly during transition acts, then zooms back in to the new scene
  const baseDolly = interpolate(frame, [0, 600], [-60, -10]);
  const transitionDolly = 
    interpolate(t1, [0, 0.4, 1], [0, -120, 0]) +
    interpolate(t2, [0, 0.4, 1], [0, -160, 0]) +
    interpolate(t3, [0, 0.4, 1], [0, -130, 0]) +
    interpolate(t4, [0, 0.4, 1], [0, -150, 0]);

  const translateZ = baseDolly + transitionDolly;

  // Global scale factor
  const scale = 1 + interpolate(frame, [0, 600], [0, 0.04]);

  // === MICRO-ANIMATION & SCENE TRIGGERS ===
  // Radar rotating effect (Scene 2)
  const radarSweep = (frame * 6) % 360;

  // Sub-items stagger timers
  const stagger1 = spring({ frame: frame - 130, fps, config: springCfg });
  const stagger2 = spring({ frame: frame - 145, fps, config: springCfg });
  const stagger3 = spring({ frame: frame - 160, fps, config: springCfg });

  // AI checklist animations (Scene 3)
  const check1 = spring({ frame: frame - 250, fps, config: quickCfg });
  const check2 = spring({ frame: frame - 265, fps, config: quickCfg });
  const check3 = spring({ frame: frame - 280, fps, config: quickCfg });
  const check4 = spring({ frame: frame - 295, fps, config: quickCfg });

  // Auto apply fields typing & upload animations (Scene 4)
  const progressPercent = interpolate(frame, [360, 440], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const typeIndex1 = Math.floor(interpolate(frame, [365, 390], [0, 28], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const nameVal = "Julio Lima C. Valladares".substring(0, typeIndex1);
  const typeIndex2 = Math.floor(interpolate(frame, [395, 415], [0, 24], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const salaryVal = "Pretensão compatível".substring(0, typeIndex2);
  const applyStep = frame < 380 ? 'Preenchendo cadastro...' : (frame < 410 ? 'Analisando perguntas adicionais...' : (frame < 440 ? 'Fazendo upload do currículo...' : 'Candidatura enviada!'));

  // Analytics charts animations (Scene 5)
  const chartHeight1 = interpolate(spring({ frame: frame - 490, fps, config: smoothCfg }), [0, 1], [0, 75]);
  const chartHeight2 = interpolate(spring({ frame: frame - 505, fps, config: smoothCfg }), [0, 1], [0, 95]);
  const chartHeight3 = interpolate(spring({ frame: frame - 520, fps, config: smoothCfg }), [0, 1], [0, 60]);
  const chartHeight4 = interpolate(spring({ frame: frame - 535, fps, config: smoothCfg }), [0, 1], [0, 85]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#030303', fontFamily: 'system-ui, -apple-system, sans-serif', color: '#f3f4f6' }}>
      <AbsoluteFill
        style={{
          transform: `perspective(1200px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) translateZ(${translateZ}px) translate(${driftX}%, 0%)`,
          transformOrigin: '50% 50%',
          display: 'flex',
          flexDirection: 'row',
          willChange: 'transform',
        }}
      >
        {/* SIDEBAR */}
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
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <SidebarItem icon={<Layers size={16} />} label="Dashboard" activeProgress={nav0} />
            <SidebarItem icon={<Search size={16} />} label="Radar de Vagas" activeProgress={nav1} />
            <SidebarItem icon={<Compass size={16} />} label="Match de Perfil" activeProgress={nav2} />
            <SidebarItem icon={<Send size={16} />} label="Auto Candidatar" activeProgress={nav3} />
            <SidebarItem icon={<BarChart3 size={16} />} label="Métricas" activeProgress={nav4} />
          </div>
          <div style={{ padding: '16px', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid #18181b' }}>
            <SidebarItem icon={<Settings size={16} />} label="Ajustes" />
            <SidebarItem icon={<HelpCircle size={16} />} label="FAQ & Extensão" />
          </div>
        </div>

        {/* MAIN VIEW AREA */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#030303', position: 'relative', overflow: 'hidden' }}>
          
          {/* HEADER */}
          <div style={{ height: 64, borderBottom: '1px solid #18181b', display: 'flex', alignItems: 'center', padding: '0 32px', backgroundColor: '#09090b', position: 'relative', zIndex: 20 }}>
            {/* Title Carousel */}
            <div style={{ position: 'relative', width: 300, height: 24, overflow: 'hidden' }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op0, transform: `translateY(${y0}px)` }}>Painel Operacional</h2>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op1, transform: `translateY(${y1}px)` }}>Radar de Busca Ativa</h2>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op2, transform: `translateY(${y2}px)` }}>Análise Detalhada de Match</h2>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op3, transform: `translateY(${y3}px)` }}>Candidatura Automatizada (Extensão)</h2>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op4, transform: `translateY(${y4}px)` }}>Resultados & Métricas</h2>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#a1a1aa', fontSize: 12, marginLeft: 'auto' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#22c55e' }} />
              <span>Extensão Ativa</span>
            </div>
          </div>

          {/* VIEWPORTS CONTAINER */}
          <div style={{ flex: 1, position: 'relative' }}>

            {/* SCENE 1: DASHBOARD */}
            <div style={{ position: 'absolute', inset: 32, opacity: op0, transform: `translateY(${y0}px)`, pointerEvents: op0 > 0.5 ? 'auto' : 'none', display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* KPI Cards Bento Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                <KPICard label="Vagas Mapeadas" value="1,248" change="+12% hoje" icon={<Search size={18} color="#0a66c2" />} />
                <KPICard label="Perfil Compatível" value="512" change="80%+ Score" icon={<Compass size={18} color="#f59e0b" />} />
                <KPICard label="Candidaturas" value="342" change="Seguro e Anti-Bloqueio" icon={<Send size={18} color="#22c55e" />} />
                <KPICard label="Horas Salvas" value="18.5h" change="Automação ativa" icon={<Clock size={18} color="#a855f7" />} />
              </div>

              {/* Lower Bento Block */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, flex: 1 }}>
                <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <h3 style={{ margin: 0, color: 'white', fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ShieldCheck size={18} className="text-emerald-500" />
                    Status da Proteção de Conta
                  </h3>
                  <div style={{ border: '1px solid #1F2937', borderRadius: 8, padding: 16, backgroundColor: '#050507', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 13, fontWeight: 'bold', color: 'white', display: 'block' }}>Simulador de Cliques em Modo Invisível</span>
                      <span style={{ fontSize: 11, color: '#a1a1aa' }}>A extensão do Chrome executa a rolagem e o preenchimento simulando o tempo de reação humano para evitar filtros de automação.</span>
                    </div>
                    <span style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 'bold', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                      SEGURO
                    </span>
                  </div>
                  <p style={{ color: '#71717a', fontSize: 13, margin: 0, lineHeight: 1.5 }}>
                    O sistema de vagas mapeia as oportunidades compatíveis a partir da extensão local. Suas credenciais e cookies nunca são enviados para o servidor central, garantindo proteção total contra bloqueios no LinkedIn.
                  </p>
                </div>
                <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', color: '#a1a1aa', fontSize: 12 }}>TAXA DE RESPOSTA</h4>
                    <span style={{ fontSize: 36, fontWeight: 'bold', color: 'white' }}>24.8%</span>
                  </div>
                  <div style={{ borderTop: '1px solid #18181b', paddingTop: 16 }}>
                    <span style={{ fontSize: 12, color: '#22c55e', fontWeight: 600, display: 'block' }}>★ Média de Mercado: 5%</span>
                    <span style={{ fontSize: 11, color: '#71717a' }}>As candidaturas automatizadas utilizam inteligência artificial para otimizar cartas de apresentação e respostas customizadas.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SCENE 2: JOBSEARCH */}
            <div style={{ position: 'absolute', inset: 32, opacity: op1, transform: `translateY(${y1}px)`, pointerEvents: op1 > 0.5 ? 'auto' : 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {/* Left Side: Scanning details */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
                <div style={{ zIndex: 2 }}>
                  <span style={{ color: '#0a66c2', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>Motor de Varredura</span>
                  <h3 style={{ color: 'white', margin: '4px 0 16px 0', fontSize: 20 }}>Buscando Novas Oportunidades</h3>
                  <p style={{ color: '#a1a1aa', fontSize: 13, lineHeight: 1.5, margin: 0 }}>
                    A extensão está mapeando vagas ativas de forma silenciosa na sua aba do LinkedIn em segundo plano.
                  </p>
                </div>

                {/* Radar sweep graphic container */}
                <div style={{ height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '20px 0', position: 'relative' }}>
                  <div style={{ width: 120, height: 120, borderRadius: '50%', border: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <div style={{ width: 80, height: 80, borderRadius: '50%', border: '1px solid #334155' }} />
                    <div style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid #475569' }} />
                    {/* Sweeping line */}
                    <div style={{
                      position: 'absolute', width: 60, height: 2,
                      background: 'linear-gradient(90deg, #0a66c2, transparent)',
                      transformOrigin: '0% 50%',
                      top: '50%', left: '50%',
                      transform: `rotate(${radarSweep}deg)`
                    }} />
                    {/* Blinking match dots */}
                    <div style={{ position: 'absolute', top: 30, right: 35, width: 6, height: 6, borderRadius: '50%', backgroundColor: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                    <div style={{ position: 'absolute', bottom: 25, left: 30, width: 6, height: 6, borderRadius: '50%', backgroundColor: '#0a66c2', boxShadow: '0 0 8px #0a66c2' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, zIndex: 2 }}>
                  <div style={{ flex: 1, backgroundColor: '#030303', border: '1px solid #18181b', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                    <span style={{ fontSize: 10, color: '#71717a', display: 'block' }}>Filtro Selecionado</span>
                    <span style={{ fontSize: 13, fontWeight: 'bold', color: 'white' }}>React Developer</span>
                  </div>
                  <div style={{ flex: 1, backgroundColor: '#030303', border: '1px solid #18181b', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                    <span style={{ fontSize: 10, color: '#71717a', display: 'block' }}>Localização</span>
                    <span style={{ fontSize: 13, fontWeight: 'bold', color: 'white' }}>Remoto / Brasil</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Discovered jobs stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ opacity: stagger1, transform: `translateY(${interpolate(stagger1, [0, 1], [30, 0])}px)` }}>
                  <DiscoveredJobCard company="TechCorp" title="Senior React Developer" match={96} salary="R$ 12k - 15k" tags={['React', 'TypeScript', 'Tailwind']} />
                </div>
                <div style={{ opacity: stagger2, transform: `translateY(${interpolate(stagger2, [0, 1], [30, 0])}px)` }}>
                  <DiscoveredJobCard company="ScaleUp Inc." title="Frontend Architect" match={92} salary="R$ 14k - 18k" tags={['Next.js', 'React', 'CSS Modules']} />
                </div>
                <div style={{ opacity: stagger3, transform: `translateY(${interpolate(stagger3, [0, 1], [30, 0])}px)` }}>
                  <DiscoveredJobCard company="SoftGroup" title="Desenvolvedor Front-end" match={88} salary="R$ 8k - 11k" tags={['React', 'Redux', 'REST API']} />
                </div>
              </div>
            </div>

            {/* SCENE 3: JOBMATCH */}
            <div style={{ position: 'absolute', inset: 32, opacity: op2, transform: `translateY(${y2}px)`, pointerEvents: op2 > 0.5 ? 'auto' : 'none', display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 24 }}>
              {/* Left Column: Skill checklist & AI insights */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <span style={{ color: '#f59e0b', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' }}>Engine de Match</span>
                  <h3 style={{ color: 'white', margin: '4px 0 0 0', fontSize: 18 }}>Análise de Requisitos</h3>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <ChecklistItem label="React / Hooks (5 anos)" checked={check1} />
                  <ChecklistItem label="TypeScript Avançado" checked={check2} />
                  <ChecklistItem label="Styling com Tailwind CSS" checked={check3} />
                  <ChecklistItem label="GraphQL / Apollo Client" checked={check4} isMissing />
                </div>

                <div style={{ marginTop: 'auto', backgroundColor: '#030303', border: '1px solid #18181b', padding: 16, borderRadius: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <Bot size={16} color="#f59e0b" />
                    <span style={{ fontSize: 12, fontWeight: 'bold', color: 'white' }}>Recomendação da IA</span>
                  </div>
                  <p style={{ color: '#a1a1aa', fontSize: 11, margin: 0, lineHeight: 1.4 }}>
                    Vaga de alta conversão. Você atende a 90% das competências exigidas. O robô irá preencher a resposta de GraphQL indicando familiaridade em projetos legados.
                  </p>
                </div>
              </div>

              {/* Right Column: Full Job Details & Score Overlay */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ color: 'white', margin: 0, fontSize: 20 }}>Senior React Developer</h3>
                    <span style={{ color: '#a1a1aa', fontSize: 13 }}>TechCorp · Remoto · Tempo Integral</span>
                  </div>
                  {/* Score badge */}
                  <div style={{
                    width: 64, height: 64, borderRadius: '50%',
                    border: '3px solid #f59e0b', display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', backgroundColor: '#030303'
                  }}>
                    <span style={{ fontSize: 18, fontWeight: 'bold', color: '#f59e0b', lineHeight: 1 }}>96%</span>
                    <span style={{ fontSize: 8, color: '#a1a1aa' }}>Match</span>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #18181b', paddingTop: 16, flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <span style={{ fontSize: 12, color: '#a1a1aa', fontWeight: 'bold', display: 'block', marginBottom: 4 }}>SOBRE A VAGA</span>
                    <p style={{ color: '#71717a', fontSize: 12, margin: 0, lineHeight: 1.5 }}>
                      Buscamos uma pessoa desenvolvedora experiente para liderar o desenvolvimento da nossa plataforma de vendas. Você atuará criando layouts otimizados, formulários avançados com Zod e lidando com requisições assíncronas.
                    </p>
                  </div>
                  
                  <div style={{ marginTop: 12 }}>
                    <span style={{ fontSize: 12, color: '#a1a1aa', fontWeight: 'bold', display: 'block', marginBottom: 6 }}>SALÁRIO & BENEFÍCIOS</span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <span style={{ backgroundColor: '#18181b', border: '1px solid #27272a', padding: '4px 10px', borderRadius: 6, fontSize: 11, color: 'white' }}>R$ 12.000 - 15.000 / mês</span>
                      <span style={{ backgroundColor: '#18181b', border: '1px solid #27272a', padding: '4px 10px', borderRadius: 6, fontSize: 11, color: 'white' }}>Plano de Saúde Premium</span>
                      <span style={{ backgroundColor: '#18181b', border: '1px solid #27272a', padding: '4px 10px', borderRadius: 6, fontSize: 11, color: 'white' }}>Auxílio Home Office</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SCENE 4: AUTOAPPLY */}
            <div style={{ position: 'absolute', inset: 32, opacity: op3, transform: `translateY(${y3}px)`, pointerEvents: op3 > 0.5 ? 'auto' : 'none', display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: 24 }}>
              {/* Left Column: Form Filler Interface */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #18181b', paddingBottom: 12 }}>
                  <Bot size={20} color="#22c55e" />
                  <div>
                    <h3 style={{ color: 'white', margin: 0, fontSize: 15 }}>Preenchimento Automático em Andamento</h3>
                    <span style={{ fontSize: 11, color: '#a1a1aa' }}>Extensão simulando formulário da TechCorp no LinkedIn</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  {/* Name field */}
                  <div>
                    <label style={{ fontSize: 11, color: '#a1a1aa', display: 'block', marginBottom: 4 }}>Nome Completo</label>
                    <input 
                      type="text" 
                      readOnly 
                      value={nameVal} 
                      style={{ width: '100%', boxSizing: 'border-box', backgroundColor: '#030303', border: '1px solid #27272a', padding: '8px 12px', borderRadius: 6, color: 'white', fontSize: 13, fontFamily: 'monospace' }} 
                    />
                  </div>

                  {/* Salary answer */}
                  <div>
                    <label style={{ fontSize: 11, color: '#a1a1aa', display: 'block', marginBottom: 4 }}>Pergunta Adicional: Pretensão Salarial?</label>
                    <input 
                      type="text" 
                      readOnly 
                      value={salaryVal} 
                      style={{ width: '100%', boxSizing: 'border-box', backgroundColor: '#030303', border: '1px solid #27272a', padding: '8px 12px', borderRadius: 6, color: 'white', fontSize: 13, fontFamily: 'monospace' }} 
                    />
                  </div>

                  {/* Resume upload indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: '#030303', border: '1px solid #27272a', padding: 12, borderRadius: 6, marginTop: 4 }}>
                    <FileText size={18} color="#0a66c2" />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 12, color: 'white', display: 'block', fontWeight: 600 }}>Julio_Resume_Frontend.pdf</span>
                      <span style={{ fontSize: 10, color: '#71717a' }}>PDF de 142kb · Atualizado há 1 dia</span>
                    </div>
                    {frame > 425 && <CheckCircle2 size={16} color="#22c55e" />}
                  </div>
                </div>
              </div>

              {/* Right Column: Steps Stepper & Scrapper log */}
              <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 24, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <span style={{ color: '#22c55e', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' }}>Logs da Sessão</span>
                  <h3 style={{ color: 'white', margin: '4px 0 0 0', fontSize: 18 }}>Status</h3>
                </div>

                <div style={{ flex: 1, backgroundColor: '#030303', border: '1px solid #18181b', borderRadius: 8, padding: 16, fontFamily: 'monospace', fontSize: 11, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ color: '#22c55e' }}>[OK] Inicializando aba fantasma...</div>
                  <div style={{ color: '#22c55e' }}>[OK] Carregando perfil do LinkedIn...</div>
                  <div style={{ color: '#eab308' }}>[PROCESS] {applyStep}</div>
                  {frame > 410 && <div style={{ color: '#22c55e' }}>[OK] Formulário preenchido com sucesso</div>}
                  {frame > 435 && <div style={{ color: '#38bdf8', fontWeight: 'bold' }}>[SUCCESS] Inscrição enviada!</div>}
                </div>

                {/* Progress bar visual */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#a1a1aa', marginBottom: 4 }}>
                    <span>Envio Geral</span>
                    <span>{Math.round(progressPercent)}%</span>
                  </div>
                  <div style={{ width: '100%', height: 6, backgroundColor: '#18181b', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${progressPercent}%`, height: '100%', backgroundColor: '#22c55e' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* SCENE 5: ANALYTICS */}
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
                    <span style={{ fontSize: 12, color: '#a1a1aa', display: 'block', marginBottom: 4 }}>RETORNO DE ENTREVISTAS</span>
                    <span style={{ fontSize: 32, fontWeight: 'bold', color: '#22c55e' }}>18 Contatos</span>
                    <span style={{ fontSize: 11, color: '#71717a', marginTop: 4 }}>Contatos diretos iniciados por recrutadores.</span>
                  </div>

                  <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 20, backgroundColor: '#09090b', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ fontSize: 12, color: '#a1a1aa', display: 'block', marginBottom: 4 }}>VAGAS FILTRADAS POR IA</span>
                    <span style={{ fontSize: 32, fontWeight: 'bold', color: '#a855f7' }}>94.2%</span>
                    <span style={{ fontSize: 11, color: '#71717a', marginTop: 4 }}>Precisão de match do modelo Ollama.</span>
                  </div>
                </div>

              </div>

              {/* Lower Endcard banner */}
              <div style={{ border: '1px solid rgba(10, 102, 194, 0.2)', borderRadius: 12, padding: 20, backgroundColor: 'rgba(10, 102, 194, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <Sparkles size={24} color="#0a66c2" />
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 'bold', color: 'white', display: 'block' }}>LinkedIn JobExplorer — Automação Anti-Bloqueio</span>
                    <span style={{ fontSize: 12, color: '#a1a1aa' }}>Chega de preencher formulários manualmente. Conecte sua extensão e acelere suas contratações.</span>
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
    </AbsoluteFill>
  );
};

// ================== HELPER SUBCOMPONENTS ==================

// Sidebar Navigation Item
interface SidebarItemProps {
  icon?: React.ReactNode;
  label: string;
  activeProgress?: number;
}

const SidebarItem = ({ icon, label, activeProgress = 0 }: SidebarItemProps) => {
  const bgOpacity = interpolate(activeProgress, [0, 1], [0, 1]);
  const isActive = activeProgress > 0.5;
  
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 16px', borderRadius: 8,
      backgroundColor: `rgba(10, 102, 194, ${bgOpacity * 0.15})`,
      border: `1px solid ${isActive ? '#0a66c2' : 'transparent'}`,
      margin: '2px 16px',
      color: isActive ? 'white' : '#71717a',
      fontWeight: isActive ? 600 : 500,
      fontSize: 14,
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
}

const KPICard = ({ label, value, change, icon }: KPICardProps) => {
  return (
    <div style={{ border: '1px solid #18181b', borderRadius: 12, padding: 20, backgroundColor: '#09090b', display: 'flex', flexDirection: 'column', gap: 12 }}>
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
  isMissing?: boolean;
}

const ChecklistItem = ({ label, checked, isMissing = false }: ChecklistItemProps) => {
  const scale = interpolate(checked, [0, 1], [0.8, 1]);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      opacity: checked,
      transform: `scale(${scale})`,
    }}>
      {isMissing ? (
        <AlertCircle size={18} color="#eab308" />
      ) : (
        <CheckCircle2 size={18} color="#22c55e" />
      )}
      <span style={{ fontSize: 13, color: isMissing ? '#a1a1aa' : 'white', textDecoration: isMissing ? 'none' : 'none' }}>
        {label}
      </span>
      {isMissing && (
        <span style={{ fontSize: 8, color: '#eab308', border: '1px solid rgba(234,179,8,0.3)', backgroundColor: 'rgba(234,179,8,0.1)', padding: '1px 4px', borderRadius: 4, marginLeft: 'auto' }}>
          OLLAMA AUTO-FILL
        </span>
      )}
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
