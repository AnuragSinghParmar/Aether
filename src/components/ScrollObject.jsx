import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

export default function ScrollObject() {
  const mesh = useRef();
  const [scrollY, setScrollY] = useState(0);

  // We need to track scroll using an effect because useFrame's state doesn't have DOM access
  // without directly querying window.scrollY inside useFrame.
  // Querying window.scrollY inside useFrame is fine and performant enough.

  useFrame((state, delta) => {
    if (mesh.current) {
      const scrollPos = window.scrollY;
      
      // Calculate target positions based on scroll
      // Start the object lower and to the right
      // As scrollPos increases, move it up and rotate it
      
      const targetY = (scrollPos * 0.005) - 3; // Moves up
      const targetX = (scrollPos * 0.002) - 4; // Moves right
      
      // Lerp for smooth catch-up (frame-rate independent)
      mesh.current.position.y = THREE.MathUtils.damp(mesh.current.position.y, targetY, 4, delta);
      mesh.current.position.x = THREE.MathUtils.damp(mesh.current.position.x, targetX, 4, delta);
      
      mesh.current.rotation.x += delta * 0.5 + (scrollPos * 0.0001);
      mesh.current.rotation.y += delta * 0.5 + (scrollPos * 0.0001);
    }
  });

  return (
    <mesh ref={mesh} position={[-4, -3, -2]}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.15} />
    </mesh>
  );
}
