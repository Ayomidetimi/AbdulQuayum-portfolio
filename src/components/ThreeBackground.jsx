import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react'


function NetworkSphere() {

  const sphereRef = useRef();

  useFrame((state, delta) => {
    sphereRef.current.rotation.y += delta * 0.08;
    sphereRef.current.rotation.x += delta * 0.02;
    sphereRef.current.rotation.z += delta * 0.01;
  });

  return (
    <mesh ref={sphereRef}>
      <sphereGeometry args={[2.5, 60, 60]} />
      <meshStandardMaterial
        color="#75F58A"
        wireframe
      />
    </mesh>
  );
}


function NetworkNodes() {
  const [network] = useState(() => {
    const positions = [];

    for (let i = 0; i < 100; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      const x = 2.53 * Math.sin(phi) * Math.cos(theta);
      const y = 2.53 * Math.sin(phi) * Math.sin(theta);
      const z = 2.53 * Math.cos(phi);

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

  useFrame((state, delta) => {
    particlesRef.current.rotation.y += delta * 0.025;
    particlesRef.current.rotation.x += delta * 0.01;
  });
  return (
    <points ref={particlesRef}>
      <sphereGeometry args={[10, 40, 40]} />
      <pointsMaterial
        color="#75F58A"
        size={0.035}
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
