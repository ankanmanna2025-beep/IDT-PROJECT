import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, ShieldCheck, Sparkles as SparklesIcon, TrendingUp, Zap } from 'lucide-react';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <div className="text-3d-hero" style={{ fontSize: '4.5rem' }}>
            ₹
          </div>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
            3D Financial Ecosystem Preview
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function makeTextBadgeTexture(symbol, bgStart, bgEnd, textColor = '#ffffff') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, bgStart);
  grad.addColorStop(1, bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = 'bold 124px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 128, 134);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function makeCardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.5, '#1e1b4b');
  grad.addColorStop(1, '#3b0764');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  // Glowing border accent
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 300);

  // Smart chip
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(46, 105, 64, 48);

  // Brand & card text
  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 28px Orbitron, sans-serif';
  ctx.fillText('POCKETWISE', 46, 58);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 26px monospace';
  ctx.fillText('4582  ••••  ••••  9024', 46, 218);

  ctx.fillStyle = '#a5b4fc';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('STUDENT FINTECH CARD', 46, 266);

  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('₹', 430, 68);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function GoldCoin({ position, speed = 1, scale = 1, coinTex }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * speed;
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.25;
    }
  });
  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.7}>
      <mesh ref={ref} position={position} rotation={[Math.PI / 2, 0, 0]} scale={scale}>
        <cylinderGeometry args={[0.45, 0.45, 0.08, 36]} />
        <meshStandardMaterial
          map={coinTex}
          color="#fbbf24"
          metalness={0.85}
          roughness={0.18}
          emissive="#d97706"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

function FloatingRupeeHolo({ position, color, rupeeTex }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.9 + position[0]) * 0.45;
    }
  });
  return (
    <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.85}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.62, 0.62, 0.08]} />
        <meshStandardMaterial
          map={rupeeTex}
          emissive={color}
          emissiveIntensity={0.55}
          metalness={0.4}
          roughness={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>
    </Float>
  );
}

function Animated3DBarGraph({ position }) {
  const barsRef = useRef([]);
  const colors = ['#00f0ff', '#3b82f6', '#a855f7', '#ec4899', '#10b981'];
  const baseHeights = [0.65, 1.05, 0.8, 1.35, 1.15];

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    barsRef.current.forEach((mesh, idx) => {
      if (mesh) {
        const pulse = 1 + Math.sin(t * 2 + idx * 0.8) * 0.22;
        mesh.scale.y = pulse;
        mesh.position.y = (baseHeights[idx] * pulse) / 2;
      }
    });
  });

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
      <group position={position} rotation={[0.15, -0.35, 0]}>
        {/* Base Platform */}
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[1.8, 0.08, 0.55]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.2} emissive="#00f0ff" emissiveIntensity={0.25} />
        </mesh>
        {baseHeights.map((h, i) => (
          <mesh
            key={i}
            ref={(el) => (barsRef.current[i] = el)}
            position={[-0.64 + i * 0.32, h / 2, 0]}
          >
            <boxGeometry args={[0.19, h, 0.22]} />
            <meshStandardMaterial
              color={colors[i]}
              emissive={colors[i]}
              emissiveIntensity={0.75}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function FloatingPiggyCenter() {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = Math.sin(t * 0.5) * 0.35 - 0.3;
    }
  });
  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.5}>
      <group ref={ref} position={[0, -0.15, 0.15]} scale={0.78}>
        <mesh scale={[1.25, 1, 0.95]}>
          <sphereGeometry args={[0.78, 28, 28]} />
          <meshStandardMaterial
            color="#a855f7"
            metalness={0.6}
            roughness={0.2}
            emissive="#6d28d9"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh position={[0.96, -0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.25, 0.22, 20]} />
          <meshStandardMaterial color="#ec4899" metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[0.4, 0.7, 0.32]} rotation={[0.25, 0, -0.25]}>
          <coneGeometry args={[0.16, 0.3, 14]} />
          <meshStandardMaterial color="#c084fc" metalness={0.5} roughness={0.25} />
        </mesh>
        <mesh position={[0.4, 0.7, -0.32]} rotation={[-0.25, 0, -0.25]}>
          <coneGeometry args={[0.16, 0.3, 14]} />
          <meshStandardMaterial color="#c084fc" metalness={0.5} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.77, 0]}>
          <boxGeometry args={[0.38, 0.06, 0.08]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[0.72, 0.32, 0.35]}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.8} />
        </mesh>
        <mesh position={[0.72, 0.32, -0.35]}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.8} />
        </mesh>
      </group>
    </Float>
  );
}

function FinancialEcosystem() {
  const rootRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  const coinTex = useMemo(() => makeTextBadgeTexture('₹', '#f59e0b', '#fbbf24', '#451a03'), []);
  const rupeeCyanTex = useMemo(() => makeTextBadgeTexture('₹', '#0891b2', '#00f0ff', '#ffffff'), []);
  const rupeePurpleTex = useMemo(() => makeTextBadgeTexture('₹', '#6d28d9', '#a855f7', '#ffffff'), []);
  const cardTex = useMemo(() => makeCardTexture(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (rootRef.current) {
      const tx = state.pointer.x * 0.28;
      const ty = -state.pointer.y * 0.18;
      rootRef.current.rotation.y += (tx - rootRef.current.rotation.y) * 0.05;
      rootRef.current.rotation.x += (ty - rootRef.current.rotation.x) * 0.05;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.25;
      ring1Ref.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.32;
      ring2Ref.current.rotation.y = Math.cos(t * 0.3) * 0.25;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Glowing Orbital Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.35, 0.025, 16, 84]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0.8, 0.5, 0]}>
        <torusGeometry args={[2.75, 0.02, 16, 84]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.45} />
      </mesh>

      {/* Center Cyber Piggy Bank */}
      <FloatingPiggyCenter />

      {/* Rotating 3D Golden Coins */}
      <GoldCoin position={[-1.85, 1.15, 0.4]} speed={1.8} scale={0.95} coinTex={coinTex} />
      <GoldCoin position={[1.95, -0.95, 0.5]} speed={-1.5} scale={0.82} coinTex={coinTex} />
      <GoldCoin position={[-1.55, -1.35, -0.3]} speed={2.1} scale={0.72} coinTex={coinTex} />

      {/* Floating Indian Rupee Symbols */}
      <FloatingRupeeHolo position={[1.75, 1.35, -0.2]} color="#00f0ff" rupeeTex={rupeeCyanTex} />
      <FloatingRupeeHolo position={[-2.15, -0.1, 0.2]} color="#a855f7" rupeeTex={rupeePurpleTex} />

      {/* Neon Glowing Financial Card */}
      <Float speed={1.7} rotationIntensity={0.35} floatIntensity={0.6}>
        <mesh position={[-1.35, 0.45, 0.95]} rotation={[0.18, 0.48, -0.12]}>
          <boxGeometry args={[1.65, 1.02, 0.06]} />
          <meshStandardMaterial
            map={cardTex}
            metalness={0.55}
            roughness={0.2}
            emissive="#1d4ed8"
            emissiveIntensity={0.35}
          />
        </mesh>
      </Float>

      {/* Animated 3D Spending Graph */}
      <Animated3DBarGraph position={[1.4, -0.25, 0.75]} />

      {/* Moving Particles */}
      <Sparkles count={70} scale={6.5} size={2.6} speed={0.5} color="#00f0ff" />
      <Sparkles count={45} scale={6} size={2.2} speed={0.35} color="#a855f7" />
    </group>
  );
}

const FEATURES = [
  {
    icon: TrendingUp,
    title: 'Real-Time Analytics',
    desc: 'Interactive Recharts pie & spending trend graphs with live animated rupee counters.',
    color: '#00f0ff',
    target: 'dashboard',
  },
  {
    icon: ShieldCheck,
    title: 'Smart Budget Alerts',
    desc: 'Color-coded green, yellow, and red budget health alerts before you overspend.',
    color: '#10b981',
    target: 'budget',
  },
  {
    icon: SparklesIcon,
    title: 'PocketWise AI Insights',
    desc: 'Rule-based smart spending diagnostics comparing your monthly patterns automatically.',
    color: '#a855f7',
    target: 'insights',
  },
  {
    icon: Zap,
    title: '3D Savings Goals',
    desc: 'Interactive 3D piggy bank visualizer to track your laptop, phone, and trip targets.',
    color: '#fbbf24',
    target: 'savings',
  },
];

export default function Hero({ onNavigate }) {
  const scrollToFeatures = () => {
    const el = document.getElementById('pw-explore-features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <section className="pw-hero-section">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="pw-hero-badge">
            <SparklesIcon size={15} />
            <span>TEAM FINTECH MINDS • IDT INNOVATION PLATFORM</span>
          </div>

          <h1 className="text-3d-hero pw-hero-title">
            YOUR MONEY.
            <br />
            YOUR CONTROL.
            <br />
            YOUR FUTURE.
          </h1>

          <p className="pw-hero-subtitle">
            Take control of your student finances with PocketWise. Track every rupee, manage your
            budget, and turn small savings into big achievements.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
            <button
              type="button"
              className="btn-cyber-primary"
              onClick={() => onNavigate('dashboard')}
            >
              <span>GET STARTED</span>
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              className="btn-cyber-secondary"
              onClick={scrollToFeatures}
            >
              <Compass size={18} />
              <span>EXPLORE FEATURES</span>
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.75rem' }}>
            {[
              { label: 'Currency Built-In', value: '₹ INR' },
              { label: '3D Interactive Engine', value: 'Three.js' },
              { label: 'Offline Persistence', value: 'Instant Sync' },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-display text-neon-cyan" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="pw-hero-canvas-wrap"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          <WebGLErrorBoundary>
            <Canvas camera={{ position: [0, 0.35, 6.2], fov: 46 }} dpr={[1, 1.5]}>
              <ambientLight intensity={0.75} />
              <pointLight position={[5, 6, 5]} intensity={2.4} color="#00f0ff" />
              <pointLight position={[-6, -4, 4]} intensity={2.0} color="#a855f7" />
              <pointLight position={[0, 4, -4]} intensity={1.5} color="#fbbf24" />
              <FinancialEcosystem />
            </Canvas>
          </WebGLErrorBoundary>

          <div
            style={{
              position: 'absolute',
              bottom: '1rem',
              left: '1rem',
              right: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <span
              className="glass-panel"
              style={{
                padding: '0.4rem 0.85rem',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
              }}
            >
              Move cursor to interact with 3D ecosystem
            </span>
            <span
              className="glass-panel font-display"
              style={{
                padding: '0.4rem 0.85rem',
                fontSize: '0.75rem',
                color: '#00f0ff',
              }}
            >
              LIVE 3D ENGINE
            </span>
          </div>
        </motion.div>
      </section>

      <section id="pw-explore-features" style={{ paddingTop: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 className="text-3d-section" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)' }}>
            FUTURISTIC STUDENT FINANCE SUITE
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Everything a modern student needs to master pocket money, scholarships, and savings goals.
          </p>
        </div>

        <div className="pw-grid-2">
          {FEATURES.map(({ icon: Icon, title, desc, color, target }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card card-3d-hover"
              style={{ padding: '1.65rem', cursor: 'pointer' }}
              onClick={() => onNavigate(target)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.85rem' }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    display: 'grid',
                    placeItems: 'center',
                    background: `${color}22`,
                    border: `1px solid ${color}66`,
                    boxShadow: `0 0 18px ${color}33`,
                  }}
                >
                  <Icon size={22} color={color} />
                </div>
                <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  {title}
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: '1rem' }}>
                {desc}
              </p>
              <span
                className="font-heading"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color, fontSize: '0.86rem', fontWeight: 700 }}
              >
                Launch Module <ArrowRight size={15} />
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
