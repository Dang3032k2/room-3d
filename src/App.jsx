import * as THREE from "three";
import "./App.css";
import { useEffect, useRef } from "react";

function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene
    const scene = new THREE.Scene();

    // Mesh
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: "purple" });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.x = 1;
    mesh.position.y = 1;
    mesh.position.z = 1;
    scene.add(mesh);

    // Camera
    const aspect = {
      width: window.innerWidth,
      height: window.innerHeight,
    };
    const camera = new THREE.PerspectiveCamera(
      75,
      aspect.width / aspect.height
    );
    camera.position.z = 3;
    camera.position.x = 1;
    camera.position.y = 1;
    scene.add(camera);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current });
    renderer.setSize(aspect.width, aspect.height);

    renderer.render(scene, camera);
  }, []);

  return (
    <div>
      <canvas ref={canvasRef} className="draw"></canvas>
    </div>
  );
}

export default App;
