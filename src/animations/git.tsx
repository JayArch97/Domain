import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useCommitPoints, PER_ROW, SPACING } from "@/hooks/use-commits";

const target = new THREE.Vector3(0, 0, 0);

function Points({ positions }: { positions: Float32Array }) {
  return (
    <points>
      {/* key forces a rebuild if the number of points changes */}
      <bufferGeometry key={positions.length}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="hotpink" size={10} sizeAttenuation={false} />
    </points>
  );
}

type GridSize = { gridWidth: number; gridHeight: number };

function ReturningControls({ gridWidth, gridHeight }: GridSize) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isInteracting = useRef(false);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const aspect = useThree((s) =>
    s.size.height ? s.size.width / s.size.height : 1,
  );

  // Pull the camera back just far enough for the whole grid to fit
  const home = useMemo(() => {
    const margin = 2;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fitHeight = (gridHeight + margin) / 2 / tanHalfFov;
    const fitWidth = (gridWidth + margin) / 2 / tanHalfFov / aspect;
    return new THREE.Vector3(0, 0, Math.max(fitHeight, fitWidth));
  }, [camera.fov, aspect, gridWidth, gridHeight]);

  useFrame((state) => {
    const controls = controlsRef.current;
    if (!isInteracting.current && controls) {
      state.camera.position.lerp(home, 0.1);
      controls.target.lerp(target, 0.1);
      controls.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      onStart={() => (isInteracting.current = true)}
      onEnd={() => (isInteracting.current = false)}
    />
  );
}

export default function GitCommits() {
  const { positions, loading, error } = useCommitPoints("facebook", "react");

  // Same height in every state so the card doesn't jump when data loads
  if (loading) return <p className="h-40">Loading commits…</p>;
  if (error) return <p className="h-40">Error: {error}</p>;

  const count = positions ? positions.length / 3 : 0;
  const rows = Math.ceil(count / PER_ROW);

  return (
    <div className="h-40 w-full">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight />
        {positions && <Points positions={positions} />}
        <ReturningControls
          gridWidth={(PER_ROW - 1) * SPACING}
          gridHeight={Math.max(rows - 1, 0) * SPACING}
        />
      </Canvas>
    </div>
  );
}
