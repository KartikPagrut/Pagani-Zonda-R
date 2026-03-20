"use client";

import { useGLTF, Stage, PresentationControls, Float } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Model() {
  const { scene } = useGLTF("/model/pagani_zonda_r_2000.glb");
  const carRef = useRef<THREE.Group>(null);

  // Enhance the new model's native materials for a photorealistic look in the Stage environment
  useMemo(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.material) {
          // We safely cast down to enhance reflections if it's a standard/physical material
          const mat = mesh.material as THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
          if (mat.envMapIntensity !== undefined) {
            mat.envMapIntensity = 2.5; // Boost environment reflections for that rich showroom shine
            mat.needsUpdate = true;
          }
        }
      }
    });
  }, [scene]);

  // Smooth continuous turntable auto-rotation
  useFrame((state, delta) => {
    if (carRef.current) {
      // Rotate slowly over time
      carRef.current.rotation.y += delta * 0.3;
      
      // Optional: Add a very slight sophisticated breathing scale
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.005;
      carRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={carRef}>
      <primitive object={scene} />
    </group>
  );
}

export default function ZondaModel() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 45 }}>
        <Suspense fallback={null}>
          <PresentationControls
            speed={1.5}
            global
            zoom={1.5}
            polar={[-0.1, Math.PI / 4]}
            azimuth={[-Math.PI / 4, Math.PI / 4]}
          >
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
              <Stage environment="city" intensity={0.6} castShadow={false}>
                <Model />
              </Stage>
            </Float>
          </PresentationControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
