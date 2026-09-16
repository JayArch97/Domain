/* 
 *
 * come back to this component for movement on the project screen
import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Plane, Sphere, OrbitControls } from "@react-three/drei";
import P from "@/app/blog/components/p";

const Mover = () => {};

const Attractor = () => {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ raycaster }) => {
    if (ref.current) {
      raycaster.ray.at(5, ref.current.position);
    }
  });

  return (
    <group ref={ref}>
      <Sphere args={[0.05, 32, 32]}>
        <meshLambertMaterial color="teal" />
      </Sphere>
    </group>
  );
};

const Background = () => {
  return (
    <Plane args={[4, 4, 4, 4]} position={[0, 0, 0]}>
      <meshLambertMaterial color={"white"} opacity={0.5} wireframe />
    </Plane>
  );
};



*/
