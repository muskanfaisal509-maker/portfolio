import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Center, Stage, Html } from '@react-three/drei';

// NOTE: models are NOT preloaded here on purpose. Eager preload forced ~15MB
// of GLB downloads on every page load. Loading now happens lazily via useGLTF
// only when the model component is actually mounted (see LazyModel.jsx).

const LoadingPlaceholder = () => {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl min-w-[140px]">
        <div className="w-8 h-8 border-4 border-brand-violet border-t-transparent rounded-full animate-spin mb-3"></div>
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Loading 3D Model...</span>
      </div>
    </Html>
  );
};

const UpperModel = () => {
  const { scene } = useGLTF('/models/3d%20character%20model.glb');
  
  // Basic optimization: Traverse scene and enable shadows
  React.useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} rotation={[0, -Math.PI / 2, 0]} dispose={null} />;
};

const LowerModel = () => {
  const { scene } = useGLTF('/models/down%20coding%20character%203d%20model.glb');
  
  React.useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} rotation={[0, -Math.PI / 2, 0]} dispose={null} />;
};

export const ModelCanvas = ({ modelType, autoRotate = true }) => {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ preserveDrawingBuffer: false, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
        shadows
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
        
        <Suspense fallback={<LoadingPlaceholder />}>
          <Center>
            <Stage
              intensity={0.6}
              environment="city"
              adjustCamera={1.2}
              shadows={{ type: 'contact', opacity: 0.6, blur: 2 }}
            >
              {modelType === 'upper' ? <UpperModel /> : <LowerModel />}
            </Stage>
          </Center>
        </Suspense>

        <OrbitControls
          enableZoom={false}
          autoRotate={autoRotate}
          autoRotateSpeed={0.8}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};
