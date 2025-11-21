import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Floating geometric shapes - simple but beautiful
export function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.rotation.y = time * 0.05;
      groupRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central wireframe sphere */}
      <mesh position={[0, 0, -8]}>
        <sphereGeometry args={[3, 32, 32]} />
        <meshBasicMaterial
          color="#8DECB4"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Rotating rings */}
      {[0, 1, 2].map((i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <mesh position={[0, 0, -8]}>
            <torusGeometry args={[4 + i * 1.5, 0.05, 16, 100]} />
            <meshStandardMaterial
              color={i === 0 ? '#8DECB4' : i === 1 ? '#41B06E' : '#FFF5E0'}
              emissive={i === 0 ? '#8DECB4' : i === 1 ? '#41B06E' : '#FFF5E0'}
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Floating particles with trails
export function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null!);

  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const color1 = new THREE.Color('#8DECB4');
  const color2 = new THREE.Color('#41B06E');

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10;

    const mixColor = Math.random() > 0.5 ? color1 : color2;
    colors[i * 3] = mixColor.r;
    colors[i * 3 + 1] = mixColor.g;
    colors[i * 3 + 2] = mixColor.b;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      const time = state.clock.getElapsedTime();
      pointsRef.current.rotation.y = time * 0.03;
      
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3 + 1] += Math.sin(time + i) * 0.01;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Glowing orbs floating in space
export function GlowingOrbs() {
  const orbsRef = useRef<THREE.Group>(null!);

  const orbs = [
    { position: [-8, 4, -10], color: '#8DECB4', size: 1.2 },
    { position: [6, -3, -12], color: '#41B06E', size: 1.5 },
    { position: [-4, -5, -8], color: '#FFF5E0', size: 1 },
    { position: [8, 2, -15], color: '#8DECB4', size: 1.3 },
  ];

  useFrame((state) => {
    if (orbsRef.current) {
      const time = state.clock.getElapsedTime();
      orbsRef.current.children.forEach((orb, i) => {
        orb.position.y += Math.sin(time * 0.5 + i) * 0.01;
        orb.scale.setScalar(1 + Math.sin(time * 0.8 + i) * 0.1);
      });
    }
  });

  return (
    <group ref={orbsRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position as [number, number, number]}>
          <sphereGeometry args={[orb.size, 32, 32]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.3}
          />
          {/* Glow halo */}
          <mesh>
            <sphereGeometry args={[orb.size * 1.5, 32, 32]} />
            <meshBasicMaterial
              color={orb.color}
              transparent
              opacity={0.1}
              side={THREE.BackSide}
            />
          </mesh>
        </mesh>
      ))}
    </group>
  );
}

// Animated wave grid
export function WaveGrid() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      const geometry = meshRef.current.geometry;
      const positions = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        positions[i + 2] = Math.sin(x * 0.3 + time) * Math.cos(y * 0.3 + time) * 0.5;
      }

      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -8, -15]} rotation={[-Math.PI / 2.5, 0, 0]}>
      <planeGeometry args={[30, 30, 30, 30]} />
      <meshStandardMaterial
        color="#41B06E"
        wireframe
        transparent
        opacity={0.2}
        emissive="#8DECB4"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}
