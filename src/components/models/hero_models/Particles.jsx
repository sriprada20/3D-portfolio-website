import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Particles = ({ count = 200 }) => {
  const mesh = useRef();
  const particlesRef = useRef([]);

  useEffect(() => {
    const temp = [];
    const pos = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      temp.push({
        speed: 0.5 + Math.random() * 0.2,
      });

      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = Math.random() * 10 + 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }

    particlesRef.current = temp;

    if (mesh.current) {
      mesh.current.geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(pos, 3)
      );
    }
  }, [count]);

  useFrame((_, delta) => {
    const geometry = mesh.current?.geometry;
    const attr = geometry?.getAttribute("position");
    if (!attr || particlesRef.current.length === 0) return;

    for (let i = 0; i < count; i++) {
      let y = attr.getY(i);
      y -= particlesRef.current[i].speed * delta;

      if (y < -2) {
        y = Math.random() * 10 + 5;
      }

      attr.setY(i, y);
    }

    attr.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry />
      <pointsMaterial
        color="#ffffff"
        size={0.05}
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  );
};

export default Particles;
