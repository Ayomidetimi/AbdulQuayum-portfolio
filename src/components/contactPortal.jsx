import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Portal() {
  const outerRing = useRef(null);
  const innerRing = useRef(null);
  const sphere = useRef(null);

  useFrame((state, delta) => {
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * 0.15;
    }

    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.2;
    }

    if (sphere.current) {
      sphere.current.rotation.y += delta * 0.12;
      sphere.current.rotation.x += delta * 0.04;
    }
  });

  return (
    <group>
      <mesh ref={outerRing}>
        <torusGeometry args={[2, 0.04, 16, 120]} />
        <meshStandardMaterial
          color="#75F58A"
          emissive="#75F58A"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh ref={innerRing}>
        <torusGeometry args={[1.75, 0.025, 16, 120]} />
        <meshStandardMaterial
          color="#75F58A"
          emissive="#75F58A"
          emissiveIntensity={1.5}
        />
      </mesh>

      <mesh ref={sphere}>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshBasicMaterial
          color="#75F58A"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.08, 20, 20]} />
        <meshBasicMaterial color="#75F58A" />
      </mesh>
    </group>
  );
}

function ContactPortal() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <pointLight
        position={[0, 0, 3]}
        color="#75F58A"
        intensity={20}
      />
      <Portal />
    </Canvas>
  );
}

export default ContactPortal;
