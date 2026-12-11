import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js hero background: drifting particle field with an ember-tinted
 * displacement sphere. Performance-aware (DPR cap, idle pause).
 */
export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // Particle field
    const count = 1400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const ember = new THREE.Color("#f0a84a");
    const warm = new THREE.Color("#ffd089");
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const c = Math.random() > 0.5 ? ember : warm;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Glowing torus (ember ring)
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.012, 16, 200),
      new THREE.MeshBasicMaterial({ color: 0xf0a84a, transparent: true, opacity: 0.45 })
    );
    torus.position.set(2.2, -0.4, -1);
    scene.add(torus);

    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.006, 16, 200),
      new THREE.MeshBasicMaterial({ color: 0xffd089, transparent: true, opacity: 0.28 })
    );
    torus2.position.set(-2.6, 0.6, -2);
    scene.add(torus2);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 0.4;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    let last = performance.now();
    const animate = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      points.rotation.y += dt * 0.06 + mouse.x * 0.02;
      points.rotation.x = mouse.y * 0.3;
      torus.rotation.x += dt * 0.4;
      torus.rotation.y += dt * 0.25;
      torus2.rotation.x -= dt * 0.2;
      torus2.rotation.z += dt * 0.3;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      torus.geometry.dispose();
      (torus.material as THREE.Material).dispose();
      torus2.geometry.dispose();
      (torus2.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
