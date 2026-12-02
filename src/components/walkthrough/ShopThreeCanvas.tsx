"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { SHOP_IMAGES } from "@/lib/shopImages";
import { PRODUCTS } from "@/data/catalog";

interface ShopThreeCanvasProps {
  progressRef: React.MutableRefObject<number>;
  shutterOpened: boolean;
}

export function ShopThreeCanvas({
  progressRef,
  shutterOpened,
}: ShopThreeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const shutterOpenedRef = useRef(shutterOpened);

  useEffect(() => {
    shutterOpenedRef.current = shutterOpened;
  }, [shutterOpened]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0A0A0A");
    scene.fog = new THREE.FogExp2("#0A0A0A", 0.036);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 130);
    camera.position.set(0, 1.85, 16.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const loader = new THREE.TextureLoader();
    const loadTex = (url: string, repeatX = 1, repeatY = 1) => {
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      if (repeatX > 1 || repeatY > 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
      }
      textures.push(tex);
      return tex;
    };

    // Lighting
    const ambient = new THREE.AmbientLight("#EDE8DC", 0.48);
    scene.add(ambient);

    const entranceLight = new THREE.PointLight("#D4FF00", 4.5, 18, 1.6);
    entranceLight.position.set(0, 3.6, 10);
    scene.add(entranceLight);

    const corridorLights: THREE.PointLight[] = [];
    [-2, -12, -24, -36].forEach((zPos, i) => {
      const pl = new THREE.PointLight(
        i === 3 ? "#D4FF00" : "#EDE8DC",
        i === 3 ? 6.5 : 4.2,
        20,
        1.5
      );
      pl.position.set(0, 4.4, zPos);
      scene.add(pl);
      corridorLights.push(pl);
    });

    const exitLight = new THREE.PointLight("#7BA7BC", 5.5, 22, 1.4);
    exitLight.position.set(0, 3.2, -52);
    scene.add(exitLight);

    // Concrete Floor & Ceiling
    const concreteTex = loadTex(SHOP_IMAGES.concreteWall.url, 6, 26);
    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: concreteTex,
        color: "#222220",
        roughness: 0.85,
        metalness: 0.1,
      })
    );
    const floor = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(16, 86)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -22);
    scene.add(floor);

    const ceilingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#0E0E0D",
        roughness: 0.95,
      })
    );
    const ceiling = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(16, 86)), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 5.6, -22);
    scene.add(ceiling);

    // Side Warehouse Brick Walls
    const brickTex = loadTex(SHOP_IMAGES.brickWall.url, 18, 2);
    const wallMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: brickTex,
        color: "#2B2926",
        roughness: 0.92,
      })
    );
    const leftWall = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(86, 6)), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-6.4, 2.8, -22);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(86, 6)), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(6.4, 2.8, -22);
    scene.add(rightWall);

    // Overhead Metal Ceiling Beams
    const beamMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#1B1B19",
        metalness: 0.7,
        roughness: 0.35,
      })
    );
    const beamGeo = trackGeo(new THREE.BoxGeometry(12.8, 0.16, 0.22));
    for (let z = 10; z >= -50; z -= 6) {
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(0, 5.2, z);
      scene.add(beam);
    }

    // SCENE 1: ENTRANCE — Boutique backdrop + Neon OPEN frame
    const entrancePlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(11.6, 5.6)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: loadTex(SHOP_IMAGES.entranceStore.url),
          color: "#9B968D",
          transparent: true,
          opacity: 0.32,
        })
      )
    );
    entrancePlane.position.set(0, 2.75, 5.5);
    scene.add(entrancePlane);

    const neonMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: "#D4FF00",
        transparent: true,
        opacity: 0.9,
      })
    );
    const neonFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.6, 0.08, 0.08)),
      neonMat
    );
    neonFrame.position.set(0, 4.35, 9.2);
    scene.add(neonFrame);

    // Helper: Framed Layered Plane (with subtle stand/rail depth)
    const frameMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#161614",
        metalness: 0.65,
        roughness: 0.35,
      })
    );

    const addFramedPlane = (
      imgUrl: string,
      w: number,
      h: number,
      x: number,
      y: number,
      z: number,
      rotY: number
    ) => {
      const group = new THREE.Group();
      const photoMat = trackMat(
        new THREE.MeshStandardMaterial({
          map: loadTex(imgUrl),
          roughness: 0.55,
          metalness: 0.05,
        })
      );
      const photoMesh = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(w, h)), photoMat);
      photoMesh.position.z = 0.04;
      group.add(photoMesh);

      const backing = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.06)),
        frameMat
      );
      group.add(backing);

      group.position.set(x, y, z);
      group.rotation.y = rotY;
      scene.add(group);
      return group;
    };

    // SCENE 2: RACK CORRIDOR — Steel clothing rail bars + hanging product planes
    const railGeo = trackGeo(new THREE.CylinderGeometry(0.035, 0.035, 16, 12));
    const railLeft = new THREE.Mesh(railGeo, beamMat);
    railLeft.rotation.x = Math.PI / 2;
    railLeft.position.set(-3.9, 3.3, -6);
    scene.add(railLeft);

    const railRight = new THREE.Mesh(railGeo, beamMat);
    railRight.rotation.x = Math.PI / 2;
    railRight.position.set(3.9, 3.3, -6);
    scene.add(railRight);

    const corridorPlanes: THREE.Group[] = [];
    const corridorAssets = [
      { url: PRODUCTS[0].image, x: -3.5, z: 0.5, rot: 0.24 },
      { url: PRODUCTS[1].image, x: 3.5, z: -2.2, rot: -0.24 },
      { url: SHOP_IMAGES.rackLeft.url, x: -3.6, z: -6.5, rot: 0.2 },
      { url: SHOP_IMAGES.rackRight.url, x: 3.6, z: -9.5, rot: -0.2 },
      { url: PRODUCTS[2].image, x: -3.4, z: -12.8, rot: 0.22 },
      { url: PRODUCTS[4].image, x: 3.4, z: -14.8, rot: -0.22 },
    ];
    corridorAssets.forEach((item) => {
      corridorPlanes.push(
        addFramedPlane(item.url, 2.1, 2.7, item.x, 1.95, item.z, item.rot)
      );
    });

    // SCENE 3: CATEGORY WALLS (Denim, Sneakers, Jackets)
    addFramedPlane(SHOP_IMAGES.wallDenim.url, 3.6, 2.7, -4.4, 2.3, -21, 0.45);
    addFramedPlane(SHOP_IMAGES.wallSneakers.url, 3.6, 2.7, 4.4, 2.3, -25, -0.45);
    addFramedPlane(SHOP_IMAGES.wallJackets.url, 3.6, 2.9, -4.4, 2.3, -30, 0.42);

    // SCENE 4: FEATURED DROP CENTER TABLE
    const tableMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: "#1B1B1A",
        roughness: 0.4,
        metalness: 0.35,
      })
    );
    const tablePlinth = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.8, 0.9, 2.4)),
      tableMat
    );
    tablePlinth.position.set(0, 0.45, -38.5);
    scene.add(tablePlinth);

    const accentTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.86, 0.04, 2.46)),
      neonMat
    );
    accentTrim.position.set(0, 0.91, -38.5);
    scene.add(accentTrim);

    addFramedPlane(SHOP_IMAGES.propSneakerWhite.url, 1.65, 1.65, -1.25, 1.9, -38.2, 0.28);
    addFramedPlane(SHOP_IMAGES.propSneakerGray.url, 1.65, 1.65, 1.25, 1.9, -38.8, -0.28);

    // SCENE 5: CHECKOUT COUNTER → STREET EXIT
    const counter = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.8, 1.05, 1.1)),
      tableMat
    );
    counter.position.set(-2.2, 0.52, -47);
    scene.add(counter);

    const exitPortal = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(11.5, 6.2)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: loadTex(SHOP_IMAGES.streetExit.url),
          color: "#C8D0D4",
        })
      )
    );
    exitPortal.position.set(0, 2.9, -56);
    scene.add(exitPortal);

    // Mouse subtle parallax & Camera push
    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.28;
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Camera rail keyframes along Z
    let currentZ = 16.5;
    let currentRotY = 0;
    let currentX = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const p = progressRef.current;

      // Push inside doorway once shutter opens
      const baseZ = shutterOpenedRef.current ? 12.2 : 16.5;
      const targetZ = baseZ - p * 61.5; // moves from +12.2 to -49.3

      // Subtle camera turn toward counter & street at Scene 5
      const exitTurn = p > 0.84 ? ((p - 0.84) / 0.16) * -0.14 : 0;
      const targetX = mouseX * 0.45 + Math.sin(t * 0.45) * 0.08;
      const targetY = 1.85 - mouseY * 0.25 + Math.cos(t * 0.55) * 0.04;

      currentZ += (targetZ - currentZ) * 0.085;
      currentX += (targetX - currentX) * 0.06;
      currentRotY += (exitTurn - mouseX * 0.06 - currentRotY) * 0.07;

      camera.position.set(currentX, targetY, currentZ);
      camera.rotation.y = currentRotY;
      camera.rotation.x = -mouseY * 0.04;

      // Subtle neon flicker
      const flicker =
        Math.sin(t * 9.0) > 0.92 && Math.cos(t * 23.0) > 0.6 ? 0.35 : 1.0;
      neonMat.opacity = 0.85 * flicker;
      entranceLight.intensity = 4.2 * flicker;

      // Subtle sway on hanging corridor planes
      corridorPlanes.forEach((plane, idx) => {
        plane.position.y = 1.95 + Math.sin(t * 0.8 + idx) * 0.03;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((tx) => tx.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
