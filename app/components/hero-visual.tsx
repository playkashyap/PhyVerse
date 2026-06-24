"use client";

import React, { Suspense } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, Float } from "@react-three/drei";
import { useControls } from "leva";
import { PerspectiveCamera } from "three";

interface HeroModelProps {
  scale: number;
  position: [number, number, number];
  rotation: [number, number, number];
  floatSpeed: number;
  floatRotIntensity: number;
  floatIntensity: number;
}

function HeroModel({
  scale,
  position,
  rotation,
  floatSpeed,
  floatRotIntensity,
  floatIntensity,
}: HeroModelProps) {
  const { scene } = useGLTF("/models/environment/Hero.glb");

  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={floatRotIntensity}
      floatIntensity={floatIntensity}
      floatingRange={[-0.05, 0.05]}
    >
      <group dispose={null}>
        <primitive
          object={scene}
          scale={scale}
          position={position}
          rotation={rotation}
        />
      </group>
    </Float>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#6C63FF" wireframe />
    </mesh>
  );
}

interface CameraControllerProps {
  posX: number;
  posY: number;
  posZ: number;
  fov: number;
}

function CameraController({ posX, posY, posZ, fov }: CameraControllerProps) {
  const { camera } = useThree();
  React.useEffect(() => {
    camera.position.set(posX, posY, posZ);
    if (camera instanceof PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, posX, posY, posZ, fov]);
  return null;
}

export default function HeroVisual() {
  const {
    modelScale,
    modelPosX,
    modelPosY,
    modelPosZ,
    modelRotX,
    modelRotY,
    modelRotZ,
    floatSpeed,
    floatRotIntensity,
    floatIntensity,
    cameraPosX,
    cameraPosY,
    cameraPosZ,
    cameraFov,
  } = useControls(
    "Hero Model Controls",
    {
      modelScale: { value: 2.6, min: 0.5, max: 5.0, step: 0.05, label: "Model Scale" },
      modelPosX: { value: 0, min: -5.0, max: 5.0, step: 0.05, label: "Model Pos X" },
      modelPosY: { value: 0.6, min: -5.0, max: 5.0, step: 0.05, label: "Model Pos Y" },
      modelPosZ: { value: 0, min: -5.0, max: 5.0, step: 0.05, label: "Model Pos Z" },
      modelRotX: { value: 0, min: -Math.PI, max: Math.PI, step: 0.01, label: "Model Rot X" },
      modelRotY: { value: -0.48, min: -Math.PI, max: Math.PI, step: 0.01, label: "Model Rot Y" },
      modelRotZ: { value: 0, min: -Math.PI, max: Math.PI, step: 0.01, label: "Model Rot Z" },
      floatSpeed: { value: 0.4, min: 0, max: 5.0, step: 0.1, label: "Float Speed" },
      floatRotIntensity: { value: 0.15, min: 0, max: 2.0, step: 0.05, label: "Float Rot Intensity" },
      floatIntensity: { value: 0.45, min: 0, max: 2.0, step: 0.05, label: "Float Intensity" },
      cameraPosX: { value: 0.1, min: -10.0, max: 10.0, step: 0.1, label: "Camera Pos X" },
      cameraPosY: { value: 1.6, min: -10.0, max: 10.0, step: 0.1, label: "Camera Pos Y" },
      cameraPosZ: { value: 6.3, min: -10.0, max: 20.0, step: 0.1, label: "Camera Pos Z" },
      cameraFov: { value: 34, min: 10, max: 100, step: 1, label: "Camera FOV" },
    }
  );

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] select-none">
      {/* Background decorations — formulas, clouds, coordinate axes */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-visible">
        {/* Physics formula: v = u + at */}
        <span className="absolute top-[8%] right-[15%] text-slate-400/50 font-mono text-sm font-semibold select-none">
          v = u + at
        </span>

        {/* Physics formula: E = mc² */}
        <span className="absolute top-[18%] right-[2%] text-slate-400/50 font-mono text-base font-semibold select-none">
          E = mc²
        </span>

        {/* Coordinate axes sketch */}
        <svg className="absolute top-[12%] right-[22%] w-12 h-12 text-slate-300/50" viewBox="0 0 50 50" fill="none">
          <path d="M 10 40 L 45 40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 45 40 L 40 37 M 45 40 L 40 43" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 10 40 L 10 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 10 5 L 7 10 M 10 5 L 13 10" stroke="currentColor" strokeWidth="1.5" />
          <text x="46" y="43" fill="currentColor" fontSize="7">x</text>
          <text x="6" y="4" fill="currentColor" fontSize="7">y</text>
          {/* Theta arc */}
          <path d="M 10 40 A 12 12 0 0 1 19 32" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <text x="20" y="35" fill="currentColor" fontSize="5">θ</text>
        </svg>

        {/* Small cloud top-center */}
        <svg className="absolute top-[5%] left-[40%] w-16 h-10 opacity-40 animate-[float_6s_ease-in-out_infinite]" viewBox="0 0 60 30" fill="none">
          <path
            d="M 10 20 A 8 8 0 0 1 22 14 A 10 10 0 0 1 38 16 A 8 8 0 0 1 50 22 L 8 22 A 6 6 0 0 1 10 20 Z"
            fill="white"
            filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.05))"
          />
        </svg>

        {/* Small cloud right */}
        <svg className="absolute top-[22%] right-[5%] w-14 h-8 opacity-30 animate-[float_8s_ease-in-out_infinite]" viewBox="0 0 60 30" fill="none">
          <path
            d="M 12 18 A 6 6 0 0 1 24 13 A 8 8 0 0 1 36 15 A 6 6 0 0 1 46 20 L 10 20 A 5 5 0 0 1 12 18 Z"
            fill="white"
            filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.05))"
          />
        </svg>
      </div>

      {/* 3D Canvas */}
      <Canvas
        className="relative z-10"
        camera={{
          position: [cameraPosX, cameraPosY, cameraPosZ],
          fov: cameraFov,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <CameraController
            posX={cameraPosX}
            posY={cameraPosY}
            posZ={cameraPosZ}
            fov={cameraFov}
          />

          {/* Lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight
            position={[-3, 4, -2]}
            intensity={0.4}
            color="#C4B5FD"
          />
          <pointLight position={[0, 3, 3]} intensity={0.5} color="#FDE68A" />

          {/* 3D Model */}
          <HeroModel
            scale={modelScale}
            position={[modelPosX, modelPosY, modelPosZ]}
            rotation={[modelRotX, modelRotY, modelRotZ]}
            floatSpeed={floatSpeed}
            floatRotIntensity={floatRotIntensity}
            floatIntensity={floatIntensity}
          />

          {/* Ground Contact Shadow */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.35}
            scale={12}
            blur={2.5}
            far={4}
          />

          {/* Environment for realistic reflections */}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Preload the model
useGLTF.preload("/models/environment/Hero.glb");
