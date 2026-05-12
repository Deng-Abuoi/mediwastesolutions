"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

function AbstractGlassObject() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const targetY = useRef(0);
  
  useFrame((state, delta) => {
    const normalizedScroll = scrollY / (typeof window !== "undefined" ? window.innerHeight : 800);
    targetY.current = THREE.MathUtils.lerp(targetY.current, normalizedScroll, delta * 3);
    
    if (meshRef.current) {
      // Intricate spinning
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1 + targetY.current * Math.PI;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15 + targetY.current * Math.PI * 0.5;
      
      // Move slightly as we scroll
      meshRef.current.position.y = targetY.current * 2;
    }
  });

  const isMobile = viewport.width < 5;
  const scale = isMobile ? 0.9 : 1.2;

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[isMobile ? 0 : 2, 0, 0]} scale={scale} castShadow receiveShadow>
        <torusKnotGeometry args={[1, 0.3, 256, 64]} />
        <meshPhysicalMaterial 
          color="#ffffff"
          transmission={1}
          opacity={1}
          metalness={0.1}
          roughness={0}
          ior={1.5}
          thickness={1.5}
          specularIntensity={1}
          specularColor="#ffffff"
          clearcoat={1}
          clearcoatRoughness={0.1}
          attenuationDistance={2}
          attenuationColor="#3AAA35"
        />
      </mesh>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none w-full h-full opacity-80 mix-blend-multiply">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 35 }}
        style={{ background: "transparent", pointerEvents: "none" }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" castShadow />
        <directionalLight position={[-5, -5, -5]} intensity={1} color="#0A5C52" />
        <spotLight position={[0, 10, 0]} intensity={3} color="#3AAA35" angle={0.5} penumbra={1} />
        
        <AbstractGlassObject />
        
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
