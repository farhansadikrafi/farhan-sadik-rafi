import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import wing from "@/assets/wing-modal-premium.jpg";

/** Artistic modal presentation from the supplied reference; flow is illustrative. */
export function AnimatedWingVisual() {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1.5, 1.5, 1, -1, 0.1, 20);
    camera.position.z = 5;
    const group = new THREE.Group();
    scene.add(group);
    let disposed = false;
    const texture = new THREE.TextureLoader().load(wing, () => {
      if (!disposed) setReady(true);
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    const surface = new THREE.Mesh(
      new THREE.PlaneGeometry(3, 2),
      new THREE.MeshBasicMaterial({ map: texture }),
    );
    group.add(surface);

    // Projected chordwise paths: perpendicular to the wing's long span,
    // passing above its tubercled leading edge and out across its trailing edge.
    const css = getComputedStyle(container);
    const color = new THREE.Color(`hsl(${css.getPropertyValue("--accent").trim().split(/\s+/).join(", ")})`);
    const point = (x: number, y: number, z: number) => new THREE.Vector3((x - 0.5) * 3, (0.5 - y) * 2, z);
    const streams = Array.from({ length: 17 }, (_, index) => {
      const span = (index + 0.5) / 17;
      const lx = 0.10 + 0.54 * span;
      const ly = 0.58 - 0.40 * span - 0.026 * Math.sin(span * Math.PI * 10);
      const tx = 0.295 + 0.61 * span;
      const ty = 0.81 - 0.37 * span;
      const dx = tx - lx;
      const dy = ty - ly;
      const curve = new THREE.CatmullRomCurve3([
        point(lx - dx * 0.95, ly - dy * 0.95, 0.025),
        point(lx - dx * 0.18, ly - dy * 0.18, 0.065),
        point(lx + dx * 0.34, ly + dy * 0.34, 0.10),
        point(tx, ty, 0.04),
        point(tx + dx * 0.85, ty + dy * 0.85, 0.025),
      ]);
      const track = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.20 }),
      );
      const positions = new Float32Array(24 * 3);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pulse = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 }));
      pulse.frustumCulled = false;
      group.add(track, pulse);
      return { curve, positions, geometry, phase: index * 0.137 };
    });
    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let previous = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      const aspect = width / height;
      const halfHeight = Math.max(1, 1.5 / aspect);
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    visibility.observe(container);
    const sample = new THREE.Vector3();
    const render = (time: number) => {
      if (disposed) return;
      frame = requestAnimationFrame(render);
      const delta = Math.min((time - previous) / 1000, 0.05);
      previous = time;
      if (!visible || document.hidden) return;
      if (!reduced.matches) elapsed += delta;
      const seconds = reduced.matches ? 0 : elapsed;
      group.rotation.y = reduced.matches ? 0 : Math.sin(seconds * 0.35) * 0.025;
      group.rotation.x = reduced.matches ? 0 : Math.sin(seconds * 0.28) * 0.012;
      streams.forEach(({ curve, positions, geometry, phase }) => {
        const progress = (seconds * 0.19 + phase) % 1;
        for (let i = 0; i < 24; i++) {
          curve.getPoint(Math.max(0, Math.min(1, progress - 0.13 + i / 23 * 0.13)), sample);
          sample.toArray(positions, i * 3);
        }
        geometry.attributes.position.needsUpdate = true;
      });
      renderer.render(scene, camera);
    };
    resize();
    frame = requestAnimationFrame(render);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={host} className="animated-wing relative h-full w-full" role="img" aria-label="Illustrative 3D undulating modal wing, blue-to-red deformation contour based on the supplied 0 to 1.7841 range, with continuous chordwise airflow">
      {!ready && <img src={wing} alt="Undulating modal wing presentation based on the supplied deformation reference" className="absolute inset-0 h-full w-full object-contain" />}
    </div>
  );
}