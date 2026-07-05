// @ts-nocheck
"use client";

import React, { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Home, Inbox, Clock, Settings, Github, Bell, Sun, Search, Check, Loader2, Bot, Activity, Radar, BarChart2, Briefcase, ShieldCheck } from 'lucide-react';

export const LinkedInJobDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // === TIMINGS & PHYSICS (Google/Lura Motion Spec) ===
  const smoothCfg = { damping: 16, stiffness: 80, mass: 1 };
  const springCfg = { damping: 14, stiffness: 100, mass: 0.8 };

  const t1 = spring({ frame: frame - 110, fps, config: smoothCfg }); // Início -> Radar
  const t2 = spring({ frame: frame - 230, fps, config: smoothCfg }); // Radar -> Inbox
  const t3 = spring({ frame: frame - 350, fps, config: smoothCfg }); // Inbox -> Histórico
  const t4 = spring({ frame: frame - 470, fps, config: smoothCfg }); // Histórico -> Análises

  // Radar Scene Animations
  const radarScan = spring({ frame: frame - 130, fps, config: smoothCfg });
  const radarMatch = spring({ frame: frame - 180, fps, config: springCfg });

  // Ghost Mode Automate Actions (Scene 3)
  const agentTakeover = spring({ frame: frame - 260, fps, config: springCfg });
  const agentApprove = spring({ frame: frame - 310, fps, config: springCfg });

  // Timeline Step Animations (Scene 4)
  const s1 = spring({ frame: frame - 370, fps, config: springCfg });
  const s2 = spring({ frame: frame - 390, fps, config: springCfg });
  const s3 = spring({ frame: frame - 410, fps, config: springCfg });
  const s4 = spring({ frame: frame - 430, fps, config: springCfg });

  // Chart Animations (Scene 5)
  const b1 = spring({ frame: frame - 490, fps, config: springCfg });
  const b2 = spring({ frame: frame - 510, fps, config: springCfg });
  const b3 = spring({ frame: frame - 530, fps, config: springCfg });

  // === INTERPOLATIONS ===
  const op0 = 1 - t1;
  const op1 = t1 - t2;
  const op2 = t2 - t3;
  const op3 = t3 - t4;
  const op4 = t4;

  const y0 = interpolate(t1, [0, 1], [0, -40]);
  const y1 = interpolate(t1, [0, 1], [40, 0]) + interpolate(t2, [0, 1], [0, -40]);
  const y2 = interpolate(t2, [0, 1], [40, 0]) + interpolate(t3, [0, 1], [0, -40]);
  const y3 = interpolate(t3, [0, 1], [40, 0]) + interpolate(t4, [0, 1], [0, -40]);
  const y4 = interpolate(t4, [0, 1], [40, 0]);

  const navInicio = 1 - t1;
  const navRadar = t1 - t2;
  const navInbox = t2 - t3;
  const navHistorico = t3 - t4;
  const navAnalises = t4;

  // Horizontal Camera Drift
  const driftX = interpolate(frame, [0, 600], [0, -3], { extrapolateRight: 'clamp' });
  const driftY = interpolate(frame, [0, 600], [0, -1], { extrapolateRight: 'clamp' });
  
  // Dynamic 2D camera pan focusing on active components
  const panX = 
    interpolate(t1, [0, 1], [0, -1.0]) +
    interpolate(t2, [0, 1], [0, -0.5]) +
    interpolate(t3, [0, 1], [0, 0.5]) +
    interpolate(t4, [0, 1], [0, 0.3]);

  const panY = 
    interpolate(t1, [0, 1], [0, 0.2]) +
    interpolate(t2, [0, 1], [0, -0.4]) +
    interpolate(t3, [0, 1], [0, 0.8]) +
    interpolate(t4, [0, 1], [0, -0.4]);

  // Pullback zooms on scene switches
  const scale = 1.02 + 
    interpolate(t1, [0, 0.5, 1], [0, -0.04, 0.04]) + 
    interpolate(t2, [0, 0.5, 1], [0, -0.03, 0.02]) + 
    interpolate(t3, [0, 0.5, 1], [0, -0.02, -0.02]) + 
    interpolate(t4, [0, 0.5, 1], [0, -0.03, -0.04]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translate(${driftX + panX}%, ${driftY + panY}%)`,
          transformOrigin: '50% 50%',
          display: 'flex',
          flexDirection: 'row',
          willChange: 'transform',
        }}
      >
        {/* Sidebar Panel */}
        <div style={{ width: 240, borderRight: '1px solid #1F1F1F', backgroundColor: '#050505', display: 'flex', flexDirection: 'column', flexShrink: 0, zIndex: 10 }}>
          <div style={{ height: 64, display: 'flex', alignItems: 'center', padding: '0 24px', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#0a66c2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: 15 }}>in</div>
              <span style={{ fontSize: 18, fontWeight: 'bold', color: 'white', letterSpacing: '-0.025em' }}>JobExplorer</span>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <SidebarItem icon={<Home size={18} strokeWidth={2.5} />} label="Painel" activeProgress={navInicio} />
            <SidebarItem icon={<Radar size={18} strokeWidth={2.5} />} label="Varredura Radar" activeProgress={navRadar} />
            <SidebarItem icon={<Inbox size={18} strokeWidth={2.5} />} label="Filtros de IA" badge="100%" activeProgress={navInbox} />
            <SidebarItem icon={<Clock size={18} strokeWidth={2.5} />} label="Envio Ghost" activeProgress={navHistorico} />
            <SidebarItem icon={<BarChart2 size={18} strokeWidth={2.5} />} label="Métricas" activeProgress={navAnalises} />
          </div>
          <div style={{ padding: '16px 0', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <SidebarItem icon={<Settings size={18} strokeWidth={2.5} />} label="Ajustes" />
            <SidebarItem icon={<Github size={18} strokeWidth={2.5} />} label="GitHub" />
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#000000', position: 'relative', overflow: 'hidden' }}>
          
          {/* Header */}
          <div style={{ height: 64, borderBottom: '1px solid #1F1F1F', display: 'flex', alignItems: 'center', padding: '0 32px', backgroundColor: '#050505', position: 'relative', zIndex: 20 }}>
            <div style={{ position: 'relative', width: 250, height: 24 }}>
               <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op0, transform: `translateY(${y0}px)` }}>Painel de Controle</h2>
               <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op1, transform: `translateY(${y1}px)` }}>Varredura Radar</h2>
               <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op2, transform: `translateY(${y2}px)` }}>Filtros de IA</h2>
               <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op3, transform: `translateY(${y3}px)` }}>Envio Ghost</h2>
               <h2 style={{ fontSize: 15, fontWeight: 600, color: 'white', margin: 0, position: 'absolute', top: 0, opacity: op4, transform: `translateY(${y4}px)` }}>Métricas Gerais</h2>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, color: '#8C8C8C', fontSize: 14, marginLeft: 'auto' }}>
              <Bell size={18} strokeWidth={2.5} />
              <span style={{ fontWeight: 500 }}>Segurança: Ghost Mode</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 4, backgroundColor: '#0a66c2', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 'bold' }}>JL</div>
                <span style={{ fontWeight: 500 }}>Julio L.</span>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, position: 'relative', perspective: '1000px' }}>
            
            {/* VIEW 1: PAINEL */}
            <div style={{ position: 'absolute', inset: 32, opacity: op0, transform: `translateY(${y0}px)`, pointerEvents: op0 > 0.5 ? 'auto' : 'none' }}>
              <div style={{ display: 'flex', gap: 16, marginBottom: 32 }}>
                <StatCard value="1.248" label="Vagas Mapeadas" icon={<Search size={20} />} />
                <StatCard value="512" label="Perfil Compatível" icon={<Inbox size={20} />} />
                <StatCard value="342" label="Candidaturas Ativas" icon={<Activity size={20} />} />
                <StatCard value="100%" label="Taxa de Segurança" icon={<Check size={20} />} />
              </div>
              
              <div style={{ border: '1px solid #1F1F1F', borderRadius: 12, padding: 24, backgroundColor: '#0A0A0A' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>Atividade Recente</span>
                  <span style={{ color: '#0a66c2', fontSize: 14, fontWeight: 500 }}>Modo Ghost ativo</span>
                </div>
                
                <JobCard 
                  title="Desenvolvedor Frontend (React & TypeScript) - Vercel"
                  desc="Análise de perfil realizada pela IA: Currículo otimizado com foco em React e Next.js. Candidatura enviada simulando cliques e rolagem humana para evitar qualquer tipo de bloqueio ou detecção."
                  match="100% MATCH"
                  time="9h atrás"
                />
              </div>
            </div>

            {/* VIEW 2: RADAR */}
            <div style={{ position: 'absolute', inset: 32, opacity: op1, transform: `translateY(${y1}px)`, pointerEvents: op1 > 0.5 ? 'auto' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                  <h1 style={{ fontSize: 28, fontWeight: 'bold', color: 'white', margin: '0 0 6px 0', letterSpacing: '-0.025em' }}>Varredura de Vagas</h1>
                  <p style={{ color: '#8C8C8C', fontSize: 15, fontWeight: 500, margin: 0 }}>Analisando oportunidades compatíveis no LinkedIn em background...</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', backgroundColor: '#0d1721', border: '1px solid #112d4e', borderRadius: 999, color: '#38bdf8', fontWeight: 'bold', fontSize: 14 }}>
                  <SpinLoader /> Varrendo
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>
                {/* Laser Scanning Bar sweep */}
                <div style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  right: 0, 
                  height: 80, 
                  background: 'linear-gradient(to bottom, rgba(10,102,194,0.15), transparent)', 
                  transform: `translateY(${interpolate(radarScan, [0, 1], [-80, 200])}px)`, 
                  opacity: radarScan > 0 && radarScan < 1 ? 1 : 0, 
                  pointerEvents: 'none', 
                  zIndex: 10, 
                  borderTop: '2px solid #0a66c2' 
                }} />

                <div style={{ opacity: radarMatch > 0.5 ? 0.5 : 1 }}>
                  <JobCard title="React Developer - UI Design Systems" desc="Buscamos desenvolvedor focado em CSS moderno e componentes acessíveis." match="100% MATCH" time="Agora mesmo" dimmed />
                </div>
                
                <div style={{
                  opacity: radarMatch,
                  transform: `translateY(${interpolate(radarMatch, [0, 1], [20, 0])}px)`,
                  border: '1px solid #0a66c2', borderRadius: 12, padding: 24, backgroundColor: '#0A0A0A',
                  boxShadow: '0 0 30px rgba(10,102,194,0.12)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <h3 style={{ color: 'white', fontSize: 16, fontWeight: 'bold', margin: 0 }}>Senior React Developer - Vercel</h3>
                    <div style={{ backgroundColor: 'rgba(34,197,94,0.15)', color: '#22c55e', padding: '2px 8px', borderRadius: 999, fontSize: 12, fontWeight: 'bold' }}>
                      100% MATCH
                    </div>
                  </div>
                  <p style={{ color: '#8C8C8C', fontSize: 14, margin: '0 0 16px 0' }}>Buscamos dev sênior com sólida experiência em React, TypeScript e Next.js para evoluir painéis corporativos.</p>
                  <div style={{ color: '#0a66c2', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, fontWeight: '500' }}>
                    <Bot size={14} /> IA validou todos os pré-requisitos com sucesso!
                  </div>
                </div>

                <div style={{ opacity: radarMatch > 0.5 ? 0.5 : 1 }}>
                  <JobCard title="Ajuste em site WordPress" desc="Pequenos ajustes de estilo em folha de CSS externa." match="Não compatível" time="2 min atrás" dimmed />
                </div>
              </div>
            </div>

            {/* VIEW 3: FILTROS DE IA */}
            <div style={{ position: 'absolute', inset: 32, opacity: op2, transform: `translateY(${y2}px)`, pointerEvents: op2 > 0.5 ? 'auto' : 'none' }}>
              <h1 style={{ fontSize: 28, fontWeight: 'bold', color: 'white', margin: '0 0 6px 0', letterSpacing: '-0.025em' }}>Triagem do Agente</h1>
              <p style={{ color: '#8C8C8C', fontSize: 15, fontWeight: 500, margin: '0 0 24px 0' }}>Candidatura recomendada por IA</p>
              
              <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                 <Tab label="Compatíveis" count={1} active />
                 <Tab label="Seguras (Ghost)" count={1} />
                 <Tab label="Filtradas" count={14} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <JobCard 
                  title="Senior React Developer - Vercel"
                  desc="# Análise ATS — Todos os requisitos técnicos foram plenamente satisfeitos. A inteligência artificial preparou as respostas para o formulário de inscrição personalizada sem alertas."
                  match="100% MATCH"
                  time="Agora mesmo"
                  activeBorder={true}
                  agentTakeover={agentTakeover}
                  agentApprove={agentApprove}
                />
              </div>
            </div>

            {/* VIEW 4: ENVIO GHOST */}
            <div style={{ position: 'absolute', inset: 32, opacity: op3, transform: `translateY(${y3}px)`, pointerEvents: op3 > 0.5 ? 'auto' : 'none' }}>
              <h1 style={{ fontSize: 28, fontWeight: 'bold', color: 'white', margin: '0 0 6px 0', letterSpacing: '-0.025em' }}>Preenchimento de Formulário</h1>
              <p style={{ color: '#8C8C8C', fontSize: 15, fontWeight: 500, margin: '0 0 24px 0' }}>Simulando interação do usuário na página de vagas</p>

              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #1F1F1F', borderRadius: 12, padding: 32, maxWidth: 800 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: 40 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    
                    <div style={{ position: 'relative', height: 28, width: 150 }}>
                      <div style={{ position: 'absolute', inset: 0, opacity: 1 - s4, transform: `translateY(${interpolate(s4, [0, 1], [0, -10])}px)` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px', borderRadius: 999, border: '1px solid #112d4e', backgroundColor: '#0d1721', color: '#38bdf8', fontSize: 12, fontWeight: 500, width: 'fit-content' }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#38bdf8', opacity: Math.sin(frame/4)/2 + 0.5 }}></div>
                          Preenchendo...
                        </div>
                      </div>
                      
                      <div style={{ position: 'absolute', inset: 0, opacity: s4, transform: `translateY(${interpolate(s4, [0, 1], [10, 0])}px)` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px', borderRadius: 999, border: '1px solid rgba(34, 197, 94, 0.3)', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22C55E', fontSize: 12, fontWeight: 500, width: 'fit-content' }}>
                          <Check size={12} strokeWidth={3} />
                          Enviada
                        </div>
                      </div>
                    </div>
                    
                    <span style={{ color: '#8C8C8C', fontSize: 14, fontWeight: 500 }}>Anti-Bloqueio Seguro</span>
                  </div>
                  <span style={{ color: '#555', fontSize: 13, fontWeight: 500 }}>Ghost Mode ativo</span>
                </div>

                <div style={{ paddingLeft: 12, display: 'flex', flexDirection: 'column', gap: 36, position: 'relative' }}>
                  <TimelineStep progress={s1} title="Vaga capturada" desc="O Radar detectou a oportunidade compatível." isLast={false} />
                  <TimelineStep progress={s2} title="Otimização ATS realizada" desc="A inteligência artificial estruturou as respostas do formulário." isLast={false} />
                  <TimelineStep progress={s3} title="Ghost Mode iniciado" desc="Delays humanos ativados, digitação tecla a tecla em execução." isLast={false} />
                  <TimelineStep progress={s4} title="Inscrição enviada com sucesso" desc="Candidatura enviada através do navegador local." isLast={true} />
                </div>
              </div>
            </div>

            {/* VIEW 5: ANÁLISES & MÉTRICAS */}
            <div style={{ position: 'absolute', inset: 32, opacity: op4, transform: `translateY(${y4}px)`, pointerEvents: op4 > 0.5 ? 'auto' : 'none' }}>
              <h1 style={{ fontSize: 28, fontWeight: 'bold', color: 'white', margin: '0 0 6px 0', letterSpacing: '-0.025em' }}>Performance do JobExplorer</h1>
              <p style={{ color: '#8C8C8C', fontSize: 15, fontWeight: 500, margin: '0 0 32px 0' }}>Resultados da proteção da conta nos últimos 7 dias</p>

              <div style={{ display: 'flex', gap: 24 }}>
                <div style={{ flex: 2, border: '1px solid #1F1F1F', borderRadius: 12, padding: 32, backgroundColor: '#0A0A0A', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ color: 'white', fontSize: 18, fontWeight: 'bold', margin: '0 0 24px 0' }}>Envios Realizados por Dia</h3>
                  
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 180, marginTop: 'auto', borderBottom: '1px solid #1F1F1F', paddingBottom: 16 }}>
                    <ChartBar progress={b1} height={60} label="Seg" value="12" />
                    <ChartBar progress={b1} height={80} label="Ter" value="15" />
                    <ChartBar progress={b2} height={40} label="Qua" value="8" />
                    <ChartBar progress={b2} height={110} label="Qui" value="22" active />
                    <ChartBar progress={b3} height={90} label="Sex" value="18" />
                    <ChartBar progress={b3} height={20} label="Sáb" value="4" />
                    <ChartBar progress={b3} height={30} label="Dom" value="6" />
                  </div>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <StatCard value="18" label="Retorno de Entrevistas" icon={<Briefcase size={20} />} />
                  <StatCard value="100%" label="Estabilidade de Conta" icon={<ShieldCheck size={20} />} />
                </div>
              </div>
            </div>
            
          </div>
          
          {/* Floating Action Overlay (Ghost simulation active) */}
          <div style={{
            position: 'absolute', bottom: 40, left: '50%',
            marginLeft: '-150px', width: 300,
            opacity: Math.max(0, interpolate(agentTakeover, [0, 1], [0, 1]) - interpolate(t3, [0, 1], [0, 1])),
            transform: `translateY(${interpolate(agentTakeover, [0, 1], [20, 0]) - interpolate(t3, [0, 1], [0, -20])}px) scale(${interpolate(agentTakeover, [0, 1], [0.9, 1])})`,
            backgroundColor: '#0a66c2', color: 'white', padding: '12px 24px', borderRadius: 999,
            fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
            boxShadow: `0 20px 40px rgba(10,102,194,0.25)`,
            zIndex: 50,
            pointerEvents: 'none'
          }}>
            <Bot size={20} />
            Extensão Iniciou Inscrição
          </div>

        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Sub-components

const SpinLoader = () => {
  const frame = useCurrentFrame();
  return <Loader2 size={16} style={{ transform: `rotate(${frame * 10}deg)` }} />;
}

const ChartBar = ({ progress, height, label, value, active = false }: any) => {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
      <span style={{ color: active ? '#0a66c2' : '#555', fontSize: 12, fontWeight: 'bold', opacity: progress }}>{value}</span>
      <div style={{ 
        width: '100%', 
        backgroundColor: active ? '#0a66c2' : '#1F1F1F', 
        borderRadius: '4px 4px 0 0',
        height: interpolate(progress, [0, 1], [0, height]),
        transformOrigin: 'bottom'
      }} />
      <span style={{ color: '#8C8C8C', fontSize: 12 }}>{label}</span>
    </div>
  )
}

const JobCard = ({ title, desc, match, time, activeBorder = false, dimmed = false, agentTakeover = 0, agentApprove = 0 }: any) => {
  const frame = useCurrentFrame();
  const borderColor = activeBorder ? '#0a66c2' : '#1F1F1F';
  const opacity = dimmed ? 0.5 : 1;
  const isHigh = match.includes('100%') || match.includes('MATCH');
  
  return (
    <div style={{ border: `1px solid ${borderColor}`, borderRadius: 12, padding: 24, backgroundColor: '#050505', opacity, position: 'relative', overflow: 'hidden' }}>
      {activeBorder && agentTakeover > 0 && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(10,102,194,0) 0%, rgba(10,102,194,0.05) 50%, rgba(10,102,194,0) 100%)',
          transform: `translateX(${interpolate((frame % 60) / 60, [0, 1], [-100, 100])}%)`,
          opacity: agentTakeover - agentApprove
        }} />
      )}
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <h3 style={{ color: 'white', fontSize: 16, fontWeight: 'bold', margin: 0 }}>{title}</h3>
        <div style={{ 
          backgroundColor: isHigh ? 'rgba(34,197,94,0.1)' : '#2D1A1A', 
          color: isHigh ? '#22c55e' : '#EF4444', 
          border: `1px solid ${isHigh ? 'rgba(34,197,94,0.3)' : '#451A1A'}`, 
          padding: '2px 8px', borderRadius: 999, fontSize: 12, fontWeight: 'bold' 
        }}>
          {match}
        </div>
      </div>
      
      <div style={{ color: '#555', fontSize: 13, marginBottom: 12 }}>
        Extensão local • {time}
      </div>
      
      <p style={{ color: '#8C8C8C', fontSize: 14, margin: '0 0 20px 0', lineHeight: 1.5 }}>
        {desc}
      </p>
      
      <div style={{ display: 'flex', gap: 12 }}>
        {/* Aprovar Button */}
        <div style={{ position: 'relative', width: 110, height: 36 }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 1 - agentTakeover }}>
            <button style={{ width: '100%', height: '100%', backgroundColor: '#0a66c2', color: 'white', borderRadius: 8, fontWeight: 'bold', fontSize: 14, border: 'none' }}>Aplicar</button>
          </div>
          <div style={{ position: 'absolute', inset: 0, opacity: agentTakeover, transform: `scale(${interpolate(agentTakeover, [0,1], [0.9, 1])})` }}>
            <button style={{ width: '100%', height: '100%', backgroundColor: '#0a66c2', color: 'white', borderRadius: 8, fontWeight: 'bold', fontSize: 14, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
               {agentApprove < 0.5 ? <SpinLoader /> : <Check size={16} />}
               {agentApprove < 0.5 ? 'Ghost...' : 'Completo'}
            </button>
          </div>
        </div>
        
        <button style={{ backgroundColor: 'transparent', color: '#8C8C8C', borderRadius: 8, fontWeight: 500, fontSize: 14, border: 'none', padding: '0 16px' }}>Ignorar</button>
        <button style={{ backgroundColor: 'transparent', color: 'white', borderRadius: 8, fontWeight: 500, fontSize: 14, border: '1px solid #333', padding: '0 16px' }}>Requisitos</button>
      </div>
    </div>
  )
}

const StatCard = ({ value, label, icon }: any) => (
  <div style={{ flex: 1, border: '1px solid #1F1F1F', borderRadius: 12, padding: 20, backgroundColor: '#0A0A0A' }}>
    <div style={{ color: '#0a66c2', marginBottom: 16 }}>{icon}</div>
    <div style={{ color: '#0a66c2', fontSize: 28, fontWeight: 'bold', marginBottom: 4 }}>{value}</div>
    <div style={{ color: '#8C8C8C', fontSize: 14, fontWeight: 500 }}>{label}</div>
  </div>
)

const Tab = ({ label, count, active = false }: any) => (
  <div style={{ 
    display: 'flex', alignItems: 'center', gap: 8, 
    padding: '6px 16px', borderRadius: 999, 
    border: `1px solid ${active ? '#0a66c2' : '#1F1F1F'}`, 
    backgroundColor: active ? 'rgba(10,102,194,0.05)' : '#0A0A0A',
    color: active ? '#0a66c2' : '#8C8C8C',
    fontSize: 13, fontWeight: 500
  }}>
    {label}
    {count !== undefined && (
      <span style={{ 
        backgroundColor: active ? '#0a66c2' : '#1F1F1F', 
        color: active ? 'white' : '#8C8C8C', 
        padding: '2px 8px', borderRadius: 999, fontSize: 12, fontWeight: 'bold' 
      }}>
        {count}
      </span>
    )}
  </div>
)

const SidebarItem = ({ icon, label, badge, activeProgress = 0 }: any) => {
  const bgOpacity = interpolate(activeProgress, [0, 1], [0, 1]);
  
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 16px', borderRadius: 8,
      backgroundColor: `rgba(10, 102, 194, ${bgOpacity * 0.15})`,
      border: `1px solid ${activeProgress > 0.5 ? '#0a66c2' : 'transparent'}`,
      margin: '2px 12px',
      color: activeProgress > 0.5 ? 'white' : '#8C8C8C',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {icon}
        <span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>
      </div>
      {badge && (
        <div style={{ backgroundColor: activeProgress > 0.5 ? '#0a66c2' : '#1F1F1F', color: activeProgress > 0.5 ? 'white' : '#8C8C8C', fontSize: 12, fontWeight: 'bold', padding: '2px 8px', borderRadius: 999 }}>
          {badge}
        </div>
      )}
    </div>
  );
};

const TimelineStep = ({ progress, title, desc, isLast }: any) => {
  const lineScale = interpolate(progress, [0, 1], [0, 1], { extrapolateRight: 'clamp' });
  const circleColor = progress > 0.5 ? '#22C55E' : '#1F1F1F';
  const opacity = interpolate(progress, [0, 1], [0.4, 1]);
  const yOffset = interpolate(progress, [0, 1], [10, 0]);

  return (
    <div style={{ display: 'flex', gap: 24, paddingBottom: isLast ? 0 : 40, position: 'relative' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 28, flexShrink: 0 }}>
        <div style={{
          width: 24, height: 24, borderRadius: '50%',
          backgroundColor: circleColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2, transform: `scale(${interpolate(progress, [0, 0.5, 1], [1, 1.2, 1])})`,
          boxShadow: progress > 0.5 ? 'none' : '0 0 0 2px #333'
        }}>
          <div style={{ opacity: progress, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Check size={14} color={progress > 0.5 ? 'white' : 'transparent'} strokeWidth={4} />
          </div>
        </div>
        {!isLast && (
          <div style={{ width: 2, flex: 1, backgroundColor: '#1F1F1F', marginTop: 8, marginBottom: -32, zIndex: 1 }}>
            <div style={{ width: '100%', height: `${lineScale * 100}%`, backgroundColor: '#22C55E' }} />
          </div>
        )}
      </div>
      
      <div style={{ opacity, transform: `translateY(${yOffset}px)` }}>
        <h4 style={{ fontSize: 15, fontWeight: 500, margin: '0 0 6px 0', color: progress > 0.5 ? 'white' : '#8C8C8C', lineHeight: 1 }}>{title}</h4>
        <p style={{ fontSize: 13, color: '#8C8C8C', fontWeight: 500, margin: 0 }}>{desc}</p>
      </div>
    </div>
  );
};
