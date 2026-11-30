import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createPiggyTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#fbbf24');
  grad.addColorStop(0.5, '#f59e0b');
  grad.addColorStop(1, '#a855f7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = 'bold 110px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('₹', 128, 134);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function CyberPiggyMesh({ progressRatio = 0.65, interactive = true }) {
  const groupRef = useRef();
  const coinRef = useRef();
  const ringRef = useRef();
  const rupeeTex = useMemo(() => createPiggyTexture(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = interactive ? state.pointer.x * 0.55 + Math.sin(t * 0.6) * 0.25 : t * 0.45;
      const targetRotX = interactive ? -state.pointer.y * 0.25 : Math.sin(t * 0.4) * 0.08;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.07;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.07;
    }
    if (coinRef.current) {
      // Drop coin animation into piggy slot
      const cycle = (t * 0.7) % 1;
      coinRef.current.position.y = 1.45 - cycle * 0.85;
      coinRef.current.rotation.y = t * 3.2;
      coinRef.current.scale.setScalar(cycle > 0.85 ? 1 - (cycle - 0.85) * 4 : 1);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.6;
    }
  });

  const fillScale = 0.55 + Math.min(1, Math.max(0, progressRatio)) * 0.45;

  return (
    <group>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.45}>
        <group ref={groupRef} scale={1.12}>
          {/* Piggy Body */}
          <mesh scale={[1.28, 1, 0.96]} castShadow>
            <sphereGeometry args={[0.82, 32, 32]} />
            <meshStandardMaterial
              color="#7c3aed"
              metalness={0.55}
              roughness={0.22}
              emissive="#4c1d95"
              emissiveIntensity={0.45}
            />
          </mesh>

          {/* Inner Glowing Savings Core */}
          <mesh scale={[0.92 * fillScale, 0.72 * fillScale, 0.72 * fillScale]}>
            <sphereGeometry args={[0.7, 24, 24]} />
            <meshBasicMaterial color="#00f0ff" transparent opacity={0.25} wireframe />
          </mesh>

          {/* Snout */}
          <mesh position={[1.02, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.28, 0.24, 24]} />
            <meshStandardMaterial color="#ec4899" metalness={0.4} roughness={0.3} emissive="#9d174d" emissiveIntensity={0.35} />
          </mesh>
          {/* Nostrils */}
          <mesh position={[1.14, 0.01, 0.08]}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial color="#090d1f" />
          </mesh>
          <mesh position={[1.14, 0.01, -0.08]}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial color="#090d1f" />
          </mesh>

          {/* Eyes */}
          <mesh position={[0.78, 0.34, 0.36]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.6} />
          </mesh>
          <mesh position={[0.78, 0.34, -0.36]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.6} />
          </mesh>

          {/* Ears */}
          <mesh position={[0.45, 0.72, 0.38]} rotation={[0.3, 0, -0.25]}>
            <coneGeometry args={[0.18, 0.34, 16]} />
            <meshStandardMaterial color="#a855f7" metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0.45, 0.72, -0.38]} rotation={[-0.3, 0, -0.25]}>
            <coneGeometry args={[0.18, 0.34, 16]} />
            <meshStandardMaterial color="#a855f7" metalness={0.5} roughness={0.25} />
          </mesh>

          {/* Coin Slot */}
          <mesh position={[0, 0.81, 0]}>
            <boxGeometry args={[0.42, 0.06, 0.09]} />
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.5} />
          </mesh>

          {/* Legs */}
          {[
            [0.45, -0.78, 0.36],
            [0.45, -0.78, -0.36],
            [-0.48, -0.78, 0.36],
            [-0.48, -0.78, -0.36],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <cylinderGeometry args={[0.13, 0.11, 0.34, 16]} />
              <meshStandardMaterial color="#6d28d9" metalness={0.5} roughness={0.3} />
            </mesh>
          ))}

          {/* Dropping Gold Rupee Coin */}
          <mesh ref={coinRef} position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.24, 0.05, 28]} />
            <meshStandardMaterial
              map={rupeeTex}
              color="#fbbf24"
              metalness={0.85}
              roughness={0.18}
              emissive="#f59e0b"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>
      </Float>

      {/* Glowing Orbital Halo */}
      <mesh ref={ringRef} position={[0, -0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.03, 16, 64]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.65} />
      </mesh>
      <Sparkles count={28} scale={3.6} size={2.2} speed={0.45} color="#fbbf24" />
    </group>
  );
}

export default function PiggyBank3D({ progressRatio = 0.65, height = 260 }) {
  return (
    <div style={{ width: '100%', height, borderRadius: 20, overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 0.6, 4.3], fov: 44 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.75} />
        <pointLight position={[4, 5, 4]} intensity={2.2} color="#00f0ff" />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color="#a855f7" />
        <CyberPiggyMesh progressRatio={progressRatio} />
      </Canvas>
    </div>
  );
}
