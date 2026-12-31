import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const WHITE = new THREE.Color('#fffaf1');
const AMBER = new THREE.Color('#ff642a');

function randomUnit(index, seed) {
  const value = Math.sin((index + 1) * (seed + 17.31)) * 43758.5453;
  return value - Math.floor(value);
}

function mix(a, b, amount) {
  return a + (b - a) * amount;
}

function ease(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

async function loadPortraitSamples(source, width, height) {
  const image = new Image();
  image.src = source;
  await image.decode();

  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = width;
  sampleCanvas.height = height;
  const context = sampleCanvas.getContext('2d', { willReadFrequently: true });

  if (!context) {
    throw new Error('Could not create a 2D context to sample the portrait.');
  }

  const sourceWidth = image.naturalWidth * 0.44;
  const sourceHeight = image.naturalHeight * 0.54;
  const sourceX = image.naturalWidth * 0.28;
  const sourceY = image.naturalHeight * 0.38;
  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    width,
    height,
  );
  return context.getImageData(0, 0, width, height).data;
}

function createPositions(count, samples, sampleWidth, sampleHeight) {
  const base = new Float32Array(count * 3);
  const exploded = new Float32Array(count * 3);
  const stream = new Float32Array(count * 3);
  const ring = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const sample = (i * 37) % (sampleWidth * sampleHeight);
    const pixel = sample * 4;
    const x = (sample % sampleWidth) / (sampleWidth - 1);
    const y = Math.floor(sample / sampleWidth) / (sampleHeight - 1);
    const brightness = samples ? (samples[pixel] + samples[pixel + 1] + samples[pixel + 2]) / 765 : 0.5;
    const depth = (randomUnit(i, 2) - 0.5) * 0.25;
    const point = i * 3;

    base[point] = (x - 0.5) * 2.8 + 0.55;
    base[point + 1] = (0.5 - y) * 3.8;
    base[point + 2] = depth;

    const angle = randomUnit(i, 5) * Math.PI * 2;
    const vertical = (randomUnit(i, 9) - 0.5) * 2;
    const radial = 2.4 + randomUnit(i, 13) * 2.1;
    exploded[point] = base[point] + Math.cos(angle) * radial;
    exploded[point + 1] = base[point + 1] + vertical * radial;
    exploded[point + 2] = depth + (randomUnit(i, 15) - 0.5) * 5.5;

    const lane = randomUnit(i, 19) * 9 - 4.5;
    const phase = randomUnit(i, 23) * Math.PI * 2;
    stream[point] = lane + Math.sin(phase) * 0.55;
    stream[point + 1] = Math.sin(lane * 1.15 + phase) * 0.8 + (randomUnit(i, 29) - 0.5) * 1.1;
    stream[point + 2] = Math.cos(lane * 0.75 + phase) * 1.25;

    const theta = (i / count) * Math.PI * 2;
    const minor = randomUnit(i, 31) * Math.PI * 2;
    const majorRadius = 2.05 + Math.cos(minor) * 0.43;
    ring[point] = Math.cos(theta) * majorRadius + 0.15;
    ring[point + 1] = Math.sin(theta) * majorRadius * 0.78;
    ring[point + 2] = Math.sin(minor) * 0.54;

    const gold = brightness > 0.7 || randomUnit(i, 37) > 0.76;
    const color = gold ? AMBER : WHITE;
    colors[point] = color.r;
    colors[point + 1] = color.g;
    colors[point + 2] = color.b;
  }

  return { base, exploded, stream, ring, colors };
}

export default function NeuralCanvas({ controls, portraitSrc, canvasOpacity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (error) {
      console.error('Unable to initialize the neural canvas WebGL renderer.', error);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 720 ? 1.25 : 1.65));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0, 9);

    const pointCount = window.innerWidth < 720 ? 760 : 1650;
    const sampleWidth = 64;
    const sampleHeight = 80;
    const currentPositions = new Float32Array(pointCount * 3);
    const linePositions = new Float32Array(pointCount * 6);
    const pointGeometry = new THREE.BufferGeometry();
    const pointPositionAttribute = new THREE.BufferAttribute(currentPositions, 3);
    pointGeometry.setAttribute('position', pointPositionAttribute);
    let particleData = createPositions(pointCount, null, sampleWidth, sampleHeight);
    pointGeometry.setAttribute('color', new THREE.BufferAttribute(particleData.colors, 3));

    const pointMaterial = new THREE.PointsMaterial({
      size: window.innerWidth < 720 ? 0.052 : 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointGeometry, pointMaterial);
    scene.add(points);

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: '#ff6a2a',
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const connections = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(connections);

    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.012, 5, 180),
      new THREE.MeshBasicMaterial({
        color: '#ff712e',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
      }),
    );
    torus.position.set(0.15, 0, -0.5);
    scene.add(torus);

    let renderFrame = 0;
    let alive = true;

    const renderScene = () => {
      renderFrame = 0;
      if (!alive) return;

      const progress = controls.current.progress || 0;
      const pointerX = controls.current.pointerX || 0;
      const pointerY = controls.current.pointerY || 0;
      const hoverIntensity = Math.min(1, Math.max(Math.abs(pointerX), Math.abs(pointerY)) * 1.25);
      let first;
      let second;
      let blend;

      if (progress < 0.25) {
        first = particleData.base;
        second = particleData.base;
        blend = 0;
      } else if (progress < 0.55) {
        first = particleData.base;
        second = particleData.exploded;
        blend = ease((progress - 0.25) / 0.3);
      } else if (progress < 0.8) {
        first = particleData.exploded;
        second = particleData.stream;
        blend = ease((progress - 0.55) / 0.25);
      } else {
        first = particleData.stream;
        second = particleData.ring;
        blend = ease((progress - 0.8) / 0.2);
      }

      for (let i = 0; i < pointCount; i += 1) {
        const offset = i * 3;
        const x = mix(first[offset], second[offset], blend);
        const y = mix(first[offset + 1], second[offset + 1], blend);
        const z = mix(first[offset + 2], second[offset + 2], blend);
        currentPositions[offset] = x + pointerX * 0.05;
        currentPositions[offset + 1] = y - pointerY * 0.04;
        currentPositions[offset + 2] = z;
      }

      for (let i = 0; i < pointCount; i += 1) {
        const offset = i * 3;
        const lineOffset = i * 6;
        const neighbor = ((i + 1) % pointCount) * 3;
        const dx = currentPositions[offset] - currentPositions[neighbor];
        const dy = currentPositions[offset + 1] - currentPositions[neighbor + 1];
        const dz = currentPositions[offset + 2] - currentPositions[neighbor + 2];
        linePositions[lineOffset] = currentPositions[offset];
        linePositions[lineOffset + 1] = currentPositions[offset + 1];
        linePositions[lineOffset + 2] = currentPositions[offset + 2];
        if (i % 4 === 0 && dx * dx + dy * dy + dz * dz < 0.49) {
          linePositions[lineOffset + 3] = currentPositions[neighbor];
          linePositions[lineOffset + 4] = currentPositions[neighbor + 1];
          linePositions[lineOffset + 5] = currentPositions[neighbor + 2];
        } else {
          linePositions[lineOffset + 3] = currentPositions[offset];
          linePositions[lineOffset + 4] = currentPositions[offset + 1];
          linePositions[lineOffset + 5] = currentPositions[offset + 2];
        }
      }

      pointPositionAttribute.needsUpdate = true;
      lineGeometry.attributes.position.needsUpdate = true;
      const dissolveVisibility = ease((progress - 0.2) / 0.14);
      pointMaterial.opacity = progress < 0.25
        ? 0.035 + progress * 0.26 + hoverIntensity * 0.2
        : 0.2 + dissolveVisibility * 0.38;
      lineMaterial.opacity = progress < 0.25
        ? 0.004 + hoverIntensity * 0.025
        : 0.018 + dissolveVisibility * 0.065;
      torus.material.opacity = ease((progress - 0.78) / 0.22) * 0.42;
      torus.rotation.set(
        0.4 + pointerY * 0.12,
        progress * Math.PI * 0.45 + pointerX * 0.1 + (controls.current.time || 0) * 0.035,
        progress * 0.24,
      );

      let cameraZ = 9;
      if (progress >= 0.25 && progress < 0.55) cameraZ = mix(9, 5.6, ease((progress - 0.25) / 0.3));
      if (progress >= 0.55 && progress < 0.8) cameraZ = mix(5.6, 6.8, ease((progress - 0.55) / 0.25));
      if (progress >= 0.8) cameraZ = mix(6.8, 8, ease((progress - 0.8) / 0.2));

      camera.position.x = mix(camera.position.x, pointerX * 0.22, 0.08);
      camera.position.y = mix(camera.position.y, pointerY * 0.16, 0.08);
      camera.position.z = mix(camera.position.z, cameraZ, 0.12);
      camera.lookAt(pointerX * 0.06, pointerY * 0.04, 0);
      renderer.render(scene, camera);
    };

    const scheduleRender = () => {
      if (!renderFrame) renderFrame = window.requestAnimationFrame(renderScene);
    };

    controls.current.invalidate = scheduleRender;
    scheduleRender();

    const updatePointer = (event) => {
      controls.current.pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      controls.current.pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
      scheduleRender();
    };

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 720 ? 1.25 : 1.65));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      scheduleRender();
    };

    window.addEventListener('pointermove', updatePointer, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    loadPortraitSamples(portraitSrc, sampleWidth, sampleHeight)
      .then((samples) => {
        if (!alive) return;
        particleData = createPositions(pointCount, samples, sampleWidth, sampleHeight);
        pointGeometry.setAttribute('color', new THREE.BufferAttribute(particleData.colors, 3));
        scheduleRender();
      })
      .catch((error) => {
        console.error('Unable to sample the selected portrait for the particle morph.', error);
      });

    return () => {
      alive = false;
      window.removeEventListener('pointermove', updatePointer);
      window.removeEventListener('resize', resize);
      if (renderFrame) window.cancelAnimationFrame(renderFrame);
      if (controls.current.invalidate === scheduleRender) controls.current.invalidate = undefined;
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [controls, portraitSrc]);

  return <canvas ref={canvasRef} className="neural-canvas" style={{ opacity: canvasOpacity }} aria-hidden="true" />;
}
