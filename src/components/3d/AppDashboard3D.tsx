import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Application Cards - representing different microservices/apps
export function FloatingDashboardCards() {
  const groupRef = useRef<THREE.Group>(null!);

  const cards = useMemo(() => {
    const colors = [
      new THREE.Color('#8DECB4'), // Light green
      new THREE.Color('#41B06E'), // Dark green
      new THREE.Color('#FFF5E0'), // Cream
      new THREE.Color('#8DECB4'),
      new THREE.Color('#41B06E'),
      new THREE.Color('#8DECB4'),
      new THREE.Color('#FFF5E0'),
      new THREE.Color('#41B06E'),
    ];
    
    return Array.from({ length: 8 }, (_, i) => ({
      position: [
        Math.cos(i * Math.PI / 4) * 8 + (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 14,
        Math.sin(i * Math.PI / 4) * 8 - 6 + (Math.random() - 0.5) * 2,
      ] as [number, number, number],
      rotation: [
        (Math.random() - 0.5) * 0.2,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 0.2,
      ] as [number, number, number],
      color: colors[i],
      delay: Math.random() * Math.PI * 2,
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(time * 0.12) * 0.15;
      
      groupRef.current.children.forEach((card, i) => {
        const delay = cards[i].delay;
        card.position.y += Math.sin(time * 0.4 + delay) * 0.008;
        card.rotation.x = Math.sin(time * 0.25 + delay) * 0.08;
        card.rotation.z = Math.cos(time * 0.35 + delay) * 0.04;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {cards.map((card, i) => (
        <group key={i}>
          <mesh position={card.position} rotation={card.rotation}>
            <boxGeometry args={[2.2, 3, 0.12]} />
            <meshStandardMaterial
              color={card.color}
              emissive={card.color}
              emissiveIntensity={0.4}
              transparent
              opacity={0.9}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
          {/* Glow effect */}
          <mesh position={card.position} rotation={card.rotation}>
            <boxGeometry args={[2.4, 3.2, 0.15]} />
            <meshBasicMaterial
              color={card.color}
              transparent
              opacity={0.15}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Data flow lines - representing API calls and data transfer between apps
export function DataStreams() {
  const linesRef = useRef<THREE.Group>(null!);

  const streams = useMemo(() => {
    const streams = [];
    const colors = ['#8DECB4', '#41B06E', '#FFF5E0'];
    
    for (let i = 0; i < 10; i++) {
      const points = [];
      const startAngle = (i / 10) * Math.PI * 2;
      const radius = 5 + Math.random() * 3;
      
      for (let j = 0; j < 25; j++) {
        const t = j / 24;
        const angle = startAngle + t * Math.PI * 0.4;
        const y = t * 18 - 9;
        const r = radius + Math.sin(t * Math.PI * 2.5) * 1.2;
        
        points.push(new THREE.Vector3(
          Math.cos(angle) * r,
          y,
          Math.sin(angle) * r - 6
        ));
      }
      
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, 50, 0.06, 6, false);
      const color = new THREE.Color(colors[i % 3]);
      
      streams.push({ geometry, color, delay: i * 0.6 });
    }
    return streams;
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      const time = state.clock.getElapsedTime();
      linesRef.current.rotation.y = time * 0.06;
      
      linesRef.current.children.forEach((mesh, i) => {
        const material = mesh.material as THREE.MeshStandardMaterial;
        const delay = streams[i].delay;
        const intensity = 0.4 + Math.sin(time * 1.8 + delay) * 0.25;
        material.emissiveIntensity = intensity;
      });
    }
  });

  return (
    <group ref={linesRef}>
      {streams.map((stream, i) => (
        <mesh key={i} geometry={stream.geometry}>
          <meshStandardMaterial
            color={stream.color}
            emissive={stream.color}
            emissiveIntensity={0.4}
            transparent
            opacity={0.75}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

// Data nodes - representing active users, transactions, or data points
export function DataNodes() {
  const nodesRef = useRef<THREE.Group>(null!);

  const nodes = useMemo(() => {
    const colors = ['#8DECB4', '#41B06E', '#FFF5E0'];
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 10 - 6,
      ] as [number, number, number],
      size: 0.12 + Math.random() * 0.18,
      color: new THREE.Color(colors[i % 3]),
      speed: 0.6 + Math.random() * 1.2,
    }));
  }, []);

  useFrame((state) => {
    if (nodesRef.current) {
      const time = state.clock.getElapsedTime();
      
      nodesRef.current.children.forEach((node, i) => {
        const speed = nodes[i].speed;
        node.scale.setScalar(1 + Math.sin(time * speed) * 0.25);
        
        const originalY = nodes[i].position[1];
        node.position.y = originalY + Math.sin(time * 0.4 + i) * 0.4;
      });
    }
  });

  return (
    <group ref={nodesRef}>
      {nodes.map((node, i) => (
        <group key={i}>
          <mesh position={node.position}>
            <sphereGeometry args={[node.size, 12, 12]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.9}
              transparent
              opacity={0.95}
              roughness={0.1}
              metalness={0.9}
            />
          </mesh>
          {/* Glow halo */}
          <mesh position={node.position}>
            <sphereGeometry args={[node.size * 1.8, 12, 12]} />
            <meshBasicMaterial
              color={node.color}
              transparent
              opacity={0.18}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Holographic rings - representing different layers: infrastructure, apps, monitoring, security
export function HolographicRings() {
  const ringsRef = useRef<THREE.Group>(null!);

  const rings = useMemo(() => {
    const colors = ['#8DECB4', '#41B06E', '#8DECB4', '#FFF5E0'];
    return Array.from({ length: 4 }, (_, i) => ({
      radius: 3.5 + i * 2.2,
      color: new THREE.Color(colors[i]),
      thickness: 0.07,
      yOffset: (i - 1.5) * 1.8,
    }));
  }, []);

  useFrame((state) => {
    if (ringsRef.current) {
      const time = state.clock.getElapsedTime();
      
      ringsRef.current.children.forEach((ring, i) => {
        const direction = i % 2 === 0 ? 1 : -1;
        ring.rotation.z = time * 0.18 * direction + i * Math.PI / 4;
        ring.rotation.x = Math.sin(time * 0.25) * 0.15;
      });
    }
  });

  return (
    <group ref={ringsRef}>
      {rings.map((ring, i) => (
        <mesh key={i} position={[0, ring.yOffset, -6]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ring.radius, ring.thickness, 12, 48]} />
          <meshStandardMaterial
            color={ring.color}
            emissive={ring.color}
            emissiveIntensity={0.6}
            transparent
            opacity={0.7}
            roughness={0.1}
            metalness={0.95}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

// Central AI brain - representing the AI orchestration engine
export function AICore() {
  const coreRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (coreRef.current) {
      const time = state.clock.getElapsedTime();
      const scale = 1 + Math.sin(time * 1.2) * 0.12;
      coreRef.current.scale.setScalar(scale);
      coreRef.current.rotation.y = time * 0.4;
      coreRef.current.rotation.x = Math.sin(time * 0.25) * 0.15;
      
      const material = coreRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.9 + Math.sin(time * 1.8) * 0.3;
    }
    
    if (innerRef.current) {
      const time = state.clock.getElapsedTime();
      innerRef.current.rotation.y = -time * 0.3;
      innerRef.current.rotation.x = Math.cos(time * 0.2) * 0.1;
    }
  });

  return (
    <group position={[0, 0, -6]}>
      {/* Outer wireframe - AI structure */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial
          color="#8DECB4"
          emissive="#8DECB4"
          emissiveIntensity={1.2}
          transparent
          opacity={0.95}
          roughness={0.05}
          metalness={1}
          wireframe
        />
      </mesh>
      
      {/* Inner core - pulsing brain */}
      <mesh ref={innerRef}>
        <dodecahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#41B06E"
          emissive="#41B06E"
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
      
      {/* Glow sphere */}
      <mesh>
        <sphereGeometry args={[1.1, 24, 24]} />
        <meshBasicMaterial
          color="#8DECB4"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
