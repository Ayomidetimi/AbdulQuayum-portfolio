import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useState } from 'react';

function NetworkSphere() {
  const sphereRef = useRef();
  const { viewport } = useThree();

  const isMobile = viewport.width < 6;
  const sphereSize = isMobile ? 1.7 : 2.5;

  useFrame((state, delta) => {
    sphereRef.current.rotation.y += delta * 0.08;
    sphereRef.current.rotation.x += delta * 0.02;
    sphereRef.current.rotation.z += delta * 0.01;
  });

  return (
    <mesh ref={sphereRef}>
      <sphereGeometry
        args={[
          sphereSize,
          isMobile ? 28 : 60,
          isMobile ? 28 : 60
        ]}
      />
      <meshStandardMaterial color="#75F58A" wireframe />
    </mesh>
  );
}

function NetworkNodes() {
  const { viewport } = useThree();

  const isMobile = viewport.width < 6;
  const radius = isMobile ? 1.18 : 2.53;
  const nodeCount = isMobile ? 45 : 100;

  const [network] = useState(() => {
    const positions = [];

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      positions.push(x, y, z);
    }

    const connections = [];

    for (let i = 0; i < positions.length; i += 3) {
      for (let j = i + 3; j < positions.length; j += 3) {
        const dx = positions[i] - positions[j];
        const dy = positions[i + 1] - positions[j + 1];
        const dz = positions[i + 2] - positions[j + 2];

        const distance = dx * dx + dy * dy + dz * dz;

        if (distance < 1.5) {
          connections.push(
            positions[i], positions[i + 1], positions[i + 2],
            positions[j], positions[j + 1], positions[j + 2]
          );
        }
      }
    }

    return {
      nodes: new Float32Array(positions),
      connections: new Float32Array(connections),
    };
  });

  return (
    <>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={network.connections.length / 3}
            array={network.connections}
            itemSize={3}
          />
        </bufferGeometry>

        <lineBasicMaterial
          color="#75F58A"
          transparent
          opacity={0.35}
        />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={network.nodes.length / 3}
            array={network.nodes}
            itemSize={3}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#B5FFC1"
          size={0.055}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function Particles() {
  const particlesRef = useRef();
  const { viewport } = useThree();

  const isMobile = viewport.width < 6;
  const particleRadius = isMobile ? 7 : 10;
  const particleSize = isMobile ? 0.025 : 0.035;

  useFrame((state, delta) => {
    particlesRef.current.rotation.y += delta * 0.025;
    particlesRef.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={particlesRef}>
      <sphereGeometry args={[particleRadius, 40, 40]} />
      <pointsMaterial
        color="#75F58A"
        size={particleSize}
        transparent
        opacity={0.7}
      />
    </points>
  );
}

function ThreeBackground() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 50,
      }}
    >
      <ambientLight intensity={0.5} />

      <NetworkSphere />
      <NetworkNodes />
      <Particles />
    </Canvas>
  );
}

export default ThreeBackground;
