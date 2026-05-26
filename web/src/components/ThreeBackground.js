import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sphere, OrbitControls, Stars } from '@react-three/drei';

export default function ThreeBackground() {
  return (
    <Canvas className="three-background" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1
    }}>
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00D9FF" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} />
      
      <Sphere args={[2, 64, 64]} position={[0, 0, -10]}>
        <meshPhongMaterial
          emissive="#00D9FF"
          emissiveIntensity={0.15}
          wireframe
          wireframeLinewidth={0.3}
          transparent
          opacity={0.6}
        />
      </Sphere>

      <OrbitControls autoRotate autoRotateSpeed={0.3} />
    </Canvas>
  );
}
