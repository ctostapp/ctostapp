import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Rotating Globe made of glowing particles
export function GlobeParticles() {
  const pointsRef = useRef<THREE.Points>(null!);

  const { positions, colors, sizes } = useMemo(() => {
    const count = 5000; // Reduced for smaller, denser look
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Generate points on a smaller sphere
    const radius = 3; // Smaller radius
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const variation = Math.random() * 0.2; // Slight variation

      positions[i * 3] = (radius + variation) * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = (radius + variation) * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = (radius + variation) * Math.cos(phi);

      // Oceanic blue to continental green/teal gradient
      const lat = phi - Math.PI / 2;
      if (lat < -Math.PI / 3) {
        // Southern oceans - deep blue
        colors[i * 3] = 0.1;
        colors[i * 3 + 1] = 0.4;
        colors[i * 3 + 2] = 0.8;
      } else if (lat > Math.PI / 3) {
        // Northern continents - teal/green
        colors[i * 3] = 0.2;
        colors[i * 3 + 1] = 0.9;
        colors[i * 3 + 2] = 0.6;
      } else {
        // Equatorial - vibrant cyan
        colors[i * 3] = 0.0;
        colors[i * 3 + 1] = 0.8;
        colors[i * 3 + 2] = 1.0;
      }

      sizes[i] = 0.03 + Math.random() * 0.05; // Smaller sizes
    }

    return { positions, colors, sizes };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const time = state.clock.getElapsedTime();
      
      // Smooth rotation
      pointsRef.current.rotation.y = time * 0.15;
      pointsRef.current.rotation.x = Math.sin(time * 0.05) * 0.1;
      
      // Subtle breathing scale
      const scale = 1 + Math.sin(time * 0.3) * 0.01;
      pointsRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={5000} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={5000} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={5000} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Neural network lines orbiting the globe
export function OrbitalLines() {
  const linesRef = useRef<THREE.LineSegments>(null!);

  const geometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const colors: number[] = [];

    // Create fewer orbital rings for subtlety
    for (let ring = 0; ring < 5; ring++) {
      const inclination = (ring / 5) * Math.PI * 0.6 - Math.PI * 0.3;
      const radius = 4.5 + ring * 0.3; // Adjusted for smaller globe
      
      for (let seg = 0; seg < 48; seg++) {
        const theta1 = (seg / 48) * Math.PI * 2;
        const theta2 = ((seg + 1) / 48) * Math.PI * 2;

        // Point 1
        positions.push(
          Math.cos(theta1) * Math.cos(inclination) * radius,
          Math.sin(theta1) * radius,
          Math.cos(theta1) * Math.sin(inclination) * radius
        );

        // Point 2
        positions.push(
          Math.cos(theta2) * Math.cos(inclination) * radius,
          Math.sin(theta2) * radius,
          Math.cos(theta2) * Math.sin(inclination) * radius
        );

        // Glowing purple to cyan gradient
        const hue = (ring / 5) * 0.3;
        const brightness = 0.5 + Math.sin(seg * 0.1) * 0.15;
        for (let i = 0; i < 2; i++) {
          colors.push(0.5 + hue * brightness, 0.8 * brightness, 1.0 * brightness);
        }
      }
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    return geometry;
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      const time = state.clock.getElapsedTime();
      linesRef.current.rotation.y = time * 0.08;
      linesRef.current.rotation.x = -time * 0.04;
      
      // Pulsing opacity for energy flow
      const opacity = 0.3 + Math.sin(time * 2) * 0.15;
      (linesRef.current.material as THREE.LineBasicMaterial).opacity = opacity;
    }
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.4}
        linewidth={1.5}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

// Flowing data particles orbiting the globe
export function DataOrbitParticles() {
  const particlesRef = useRef<THREE.Points>(null!);

  const count = 80; // Fewer particles
  const positions = useMemo(() => new Float32Array(count * 3), []);
  const colors = useMemo(() => new Float32Array(count * 3), []);
  const velocities = useMemo(() => new Float32Array(count * 3), []);

  // Initialize positions and velocities
  for (let i = 0; i < count; i++) {
    const radius = 5 + Math.random() * 2.5; // Adjusted orbit radius
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    // Random velocity for orbital motion
    velocities[i * 3] = (Math.random() - 0.5) * 0.015;
    velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.015;
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.015;

    // Bright white with cyan glow
    colors[i * 3] = 0.8;
    colors[i * 3 + 1] = 1.0;
    colors[i * 3 + 2] = 1.0;
  }

  useFrame((state) => {
    if (particlesRef.current) {
      const time = state.clock.getElapsedTime();
      const pos = particlesRef.current.geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        
        // Update position with velocity
        pos[i3] += velocities[i3];
        pos[i3 + 1] += velocities[i3 + 1];
        pos[i3 + 2] += velocities[i3 + 2];
        
        // Pull back to orbital path (simple spherical constraint)
        const dist = Math.sqrt(pos[i3]**2 + pos[i3+1]**2 + pos[i3+2]**2);
        const radius = 5 + Math.sin(time + i) * 1.5;
        if (dist > 0) {
          const factor = radius / dist;
          pos[i3] *= factor;
          pos[i3 + 1] *= factor;
          pos[i3 + 2] *= factor;
        }
        
        // Fade in/out for trailing effect
        const alpha = Math.sin(time * 3 + i) * 0.5 + 0.5;
        colors[i3] = 0.8 * alpha;
        colors[i3 + 1] = 1.0 * alpha;
        colors[i3 + 2] = 1.0 * alpha;
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
      particlesRef.current.geometry.attributes.color.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08} // Smaller size
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function FloatingShapes() {
  return (
    <>
      <GlobeParticles />
      <OrbitalLines />
      <DataOrbitParticles />
    </>
  );
}