"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Bounds, ContactShadows, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import {
  Focus,
  LocateFixed,
  Pause,
  Play,
  Rotate3D,
  ScanSearch,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { Group } from "three";

const HEART_MODEL = "/models/heart.glb";

const hotspots = [
  {
    id: "great-vessels",
    shortLabel: "01",
    label: "Great vessels",
    position: [0.07, 0.34, 0.17] as [number, number, number],
    note: "Trace flow direction before memorising vessel names.",
  },
  {
    id: "atrial-region",
    shortLabel: "02",
    label: "Atrial region",
    position: [-0.17, 0.07, 0.22] as [number, number, number],
    note: "Relate chamber filling to pressure gradients.",
  },
  {
    id: "ventricular-region",
    shortLabel: "03",
    label: "Ventricular region",
    position: [0.13, -0.1, 0.25] as [number, number, number],
    note: "Connect wall tension with pressure generation.",
  },
  {
    id: "apex",
    shortLabel: "04",
    label: "Apex",
    position: [0.02, -0.43, 0.08] as [number, number, number],
    note: "Use the apex as an orientation landmark.",
  },
] as const;

type HotspotId = (typeof hotspots)[number]["id"];

function HeartModel({
  activeHotspot,
  hotspotsVisible,
  onReady,
  onSelectHotspot,
}: {
  activeHotspot: HotspotId;
  hotspotsVisible: boolean;
  onReady: () => void;
  onSelectHotspot: (id: HotspotId) => void;
}) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(HEART_MODEL);

  useEffect(() => {
    onReady();
  }, [onReady]);

  return (
    <group ref={group} rotation={[0, -0.18, 0]}>
      <primitive object={scene} />
      {hotspotsVisible
        ? hotspots.map((hotspot) => (
            <Html
              key={hotspot.id}
              position={hotspot.position}
              center
              distanceFactor={2.25}
              zIndexRange={[12, 0]}
            >
              <button
                className={`anatomy-hotspot ${activeHotspot === hotspot.id ? "is-active" : ""}`}
                type="button"
                aria-label={`Explore ${hotspot.label}`}
                aria-pressed={activeHotspot === hotspot.id}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectHotspot(hotspot.id);
                }}
              >
                <span>{hotspot.shortLabel}</span>
              </button>
            </Html>
          ))
        : null}
    </group>
  );
}

function CameraRig({ zoomCommand }: { zoomCommand: number }) {
  const { camera } = useThree();

  useEffect(() => {
    if (zoomCommand === 0) return;
    camera.position.multiplyScalar(zoomCommand > 0 ? 0.86 : 1.16);
    camera.updateProjectionMatrix();
  }, [camera, zoomCommand]);

  return null;
}

function ViewerFallback() {
  return (
    <div className="heart-viewer-fallback">
      {/* The fallback is deliberately available to users without WebGL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/models/heart-poster.png" alt="External view of a human heart model" />
      <div>
        <strong>Interactive view unavailable</strong>
        <span>The labelled learning guide remains available beside the image.</span>
      </div>
    </div>
  );
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeartAtlasViewer() {
  const reducedMotion = useReducedMotion();
  const [canRender] = useState(supportsWebGL);
  const [ready, setReady] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hotspotsVisible, setHotspotsVisible] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<HotspotId>(hotspots[0].id);
  const [zoomCommand, setZoomCommand] = useState(0);
  const [controlsVersion, setControlsVersion] = useState(0);

  const active = useMemo(
    () => hotspots.find((hotspot) => hotspot.id === activeHotspot) ?? hotspots[0],
    [activeHotspot],
  );

  const zoom = (direction: "in" | "out") => {
    setZoomCommand((current) => (direction === "in" ? Math.abs(current) + 1 : -Math.abs(current) - 1));
  };

  const resetView = () => {
    setControlsVersion((current) => current + 1);
    setZoomCommand(0);
    setActiveHotspot(hotspots[0].id);
  };

  return (
    <section className="heart-viewer-shell" aria-labelledby="heart-viewer-title">
      <div className="heart-viewer-topline">
        <div>
          <span className="live-indicator"><i /> LIVE 3D SPECIMEN</span>
          <strong id="heart-viewer-title">Human heart · external view</strong>
        </div>
        <span className="asset-status">PUBLIC DOMAIN · NIH 3D</span>
      </div>

      <div className="heart-canvas-wrap">
        {canRender === false ? <ViewerFallback /> : null}
        {canRender ? (
          <>
            {!ready ? <div className="model-loader"><span />Preparing specimen…</div> : null}
            <Canvas
              className={ready ? "is-ready" : ""}
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.02, 1.75], fov: 31, near: 0.05, far: 30 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              onCreated={({ gl }) => {
                gl.setClearColor("#000000", 0);
              }}
            >
              <ambientLight intensity={1.6} />
              <directionalLight position={[2.5, 3.2, 4]} intensity={4.4} color="#fff4e6" />
              <directionalLight position={[-3, 0.5, 1]} intensity={2.2} color="#76dcd8" />
              <pointLight position={[1.6, -1.8, 2.3]} intensity={18} color="#ef8f7e" distance={6} />
              <Suspense fallback={null}>
                <Bounds fit clip observe margin={1.16}>
                  <HeartModel
                    activeHotspot={activeHotspot}
                    hotspotsVisible={hotspotsVisible}
                    onReady={() => setReady(true)}
                    onSelectHotspot={setActiveHotspot}
                  />
                </Bounds>
                <ContactShadows
                  position={[0, -0.58, 0]}
                  opacity={0.46}
                  scale={1.45}
                  blur={2.8}
                  far={2}
                  color="#071b22"
                />
              </Suspense>
              <CameraRig zoomCommand={zoomCommand} />
              <OrbitControls
                key={controlsVersion}
                makeDefault
                autoRotate={autoRotate && !reducedMotion}
                autoRotateSpeed={0.72}
                enableDamping
                dampingFactor={0.065}
                enablePan={false}
                minDistance={0.78}
                maxDistance={3.2}
                minPolarAngle={Math.PI * 0.12}
                maxPolarAngle={Math.PI * 0.88}
              />
            </Canvas>
          </>
        ) : null}

        <div className="viewer-gesture-hint" aria-hidden="true">
          <Rotate3D size={15} /> Drag to rotate · pinch or scroll to zoom
        </div>

        <div className="viewer-controls" aria-label="3D viewer controls">
          <button type="button" onClick={() => setAutoRotate((current) => !current)} aria-pressed={autoRotate && !reducedMotion}>
            {autoRotate && !reducedMotion ? <Pause size={16} /> : <Play size={16} />}
            <span>{autoRotate && !reducedMotion ? "Pause" : "Rotate"}</span>
          </button>
          <button type="button" onClick={() => zoom("in")}>
            <ZoomIn size={16} /><span>Zoom in</span>
          </button>
          <button type="button" onClick={() => zoom("out")}>
            <ZoomOut size={16} /><span>Zoom out</span>
          </button>
          <button type="button" onClick={() => setHotspotsVisible((current) => !current)} aria-pressed={hotspotsVisible}>
            <ScanSearch size={16} /><span>Labels</span>
          </button>
          <button type="button" onClick={resetView}>
            <LocateFixed size={16} /><span>Reset</span>
          </button>
        </div>
      </div>

      <div className="viewer-learning-rail">
        <div>
          <span>{active.shortLabel}</span>
          <div><strong>{active.label}</strong><small>{active.note}</small></div>
        </div>
        <p><Focus size={14} /> Illustrative marker alignment · medical review pending</p>
      </div>
    </section>
  );
}

useGLTF.preload(HEART_MODEL);
