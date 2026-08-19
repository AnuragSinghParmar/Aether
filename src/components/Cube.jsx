import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Edges } from '@react-three/drei';
import * as THREE from 'three';

export default function Cube() {
  const mesh = useRef();
  const [shattered, setShattered] = useState(false);
  const [reforming, setReforming] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  // Generate original positions for particles once so they form a cube shape
  const particlesCount = 300;
  const originalPositions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 2.5; 
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!shattered && mesh.current) {
      const scrollPos = window.scrollY;
      
      mesh.current.rotation.x += delta * 0.15;
      mesh.current.rotation.y += delta * 0.2;
      
      // Move cube UP as user scrolls DOWN
      const targetY = Math.sin(state.clock.elapsedTime) * 0.2 + (scrollPos * 0.015);
      mesh.current.position.y = THREE.MathUtils.damp(mesh.current.position.y, targetY, 4, delta);
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    
    // Ignore clicks if it's currently reforming
    if (reforming) return;

    if (clickCount + 1 >= 5) {
      if (!shattered) {
        setShattered(true);
      } else {
        setReforming(true);
      }
      setClickCount(0);
    } else {
      setClickCount((prev) => prev + 1);
    }
  };

  const handleReformComplete = () => {
    setShattered(false);
    setReforming(false);
  };

  return (
    <group>
      {/* Invisible hit box for easier clicking, especially when shattered */}
      <mesh onClick={handleClick}>
        <boxGeometry args={[5, 5, 5]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {shattered ? (
        <ShatteredParticles 
          originalPositions={originalPositions} 
          reforming={reforming}
          onReformComplete={handleReformComplete}
        />
      ) : (
        <mesh ref={mesh} castShadow receiveShadow>
          <boxGeometry args={[2.5, 2.5, 2.5]} />
          <MeshTransmissionMaterial 
            backside
            samples={4}
            thickness={0.5}
            chromaticAberration={1}
            anisotropy={0.3}
            distortion={0.1}
            distortionScale={0.5}
            temporalDistortion={0.1}
            color="#ffffff"
            resolution={1024}
          />
          <Edges scale={1.0} threshold={15} color="#ffffff" />
        </mesh>
      )}
    </group>
  );
}

function ShatteredParticles({ originalPositions, reforming, onReformComplete }) {
  const pointsRef = useRef();
  
  // Clone the original positions to mutate them
  const currentPositions = useMemo(() => new Float32Array(originalPositions), [originalPositions]);
  
  const velocities = useMemo(() => {
    const vel = [];
    for (let i = 0; i < originalPositions.length / 3; i++) {
      vel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12
        )
      );
    }
    return vel;
  }, [originalPositions]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      const positionsArray = pointsRef.current.geometry.attributes.position.array;
      let allReformed = true;

      for (let i = 0; i < positionsArray.length / 3; i++) {
        const i3 = i * 3;
        if (!reforming) {
          // Explode outwards
          positionsArray[i3] += velocities[i].x * delta;
          positionsArray[i3 + 1] += velocities[i].y * delta;
          positionsArray[i3 + 2] += velocities[i].z * delta;

          // Drag to slow them down gracefully
          velocities[i].multiplyScalar(0.95);
        } else {
          // Reform by lerping back to original position
          const ox = originalPositions[i3];
          const oy = originalPositions[i3 + 1];
          const oz = originalPositions[i3 + 2];
          
          positionsArray[i3] += (ox - positionsArray[i3]) * delta * 4;
          positionsArray[i3 + 1] += (oy - positionsArray[i3 + 1]) * delta * 4;
          positionsArray[i3 + 2] += (oz - positionsArray[i3 + 2]) * delta * 4;

          const distSq = 
            Math.pow(ox - positionsArray[i3], 2) + 
            Math.pow(oy - positionsArray[i3 + 1], 2) + 
            Math.pow(oz - positionsArray[i3 + 2], 2);
            
          // If any particle is still far from its origin, we aren't done reforming
          if (distSq > 0.05) {
            allReformed = false;
          }
        }
      }
      
      pointsRef.current.geometry.attributes.position.needsUpdate = true;

      if (reforming && allReformed) {
        onReformComplete();
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={currentPositions.length / 3}
          array={currentPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.1} 
        color="#ffffff" 
        transparent 
        opacity={0.8} 
        sizeAttenuation 
      />
    </points>
  );
}
