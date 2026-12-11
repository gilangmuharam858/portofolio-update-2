import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function WebGLCanvas() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // 2. Particle Geometry (Grid Terstruktur yang Hidup)
    const countX = 95
    const countY = 55
    const totalParticles = countX * countY

    const positions = new Float32Array(totalParticles * 3)
    const basePositions = new Float32Array(totalParticles * 3)
    const randoms = new Float32Array(totalParticles)

    let i = 0
    for (let ix = 0; ix < countX; ix++) {
      for (let iy = 0; iy < countY; iy++) {
        const u = (ix / countX - 0.5) * 16
        const v = (iy / countY - 0.5) * 9.5

        positions[i * 3] = u
        positions[i * 3 + 1] = v
        positions[i * 3 + 2] = 0

        basePositions[i * 3] = u
        basePositions[i * 3 + 1] = v
        basePositions[i * 3 + 2] = 0

        randoms[i] = Math.random()
        i++
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aBasePos', new THREE.BufferAttribute(basePositions, 3))
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1))

    // 3. Custom GLSL Vertex & Fragment Shader
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(999, 999) },
      uScrollProgress: { value: 0 },
      uColorPrimary: { value: new THREE.Color('#f4f3ef') },
      uColorAccent: { value: new THREE.Color('#d97757') },
    }

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uScrollProgress;
        attribute vec3 aBasePos;
        attribute float aRandom;
        varying float vDist;
        varying float vAlpha;

        void main() {
          vec3 pos = aBasePos;

          // Gelombang organik halus (flow field)
          float waveX = sin(pos.y * 0.6 + uTime * 0.7) * 0.25;
          float waveY = cos(pos.x * 0.5 + uTime * 0.6) * 0.25;
          float waveZ = sin(pos.x * 0.4 + pos.y * 0.4 + uTime * 0.8) * 0.45;

          pos.x += waveX;
          pos.y += waveY;
          pos.z += waveZ;

          // Transformasi rotasi & kedalaman saat halaman di-scroll
          float angle = uScrollProgress * 0.65;
          mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
          pos.xz = rot * pos.xz;
          pos.z += sin(pos.x * 0.5 + uScrollProgress * 4.0) * (uScrollProgress * 1.2);

          // Interaksi Tolakan Kursor (Magnetic Ripple)
          float dist = distance(pos.xy, uMouse);
          float radius = 2.4;
          if (dist < radius) {
            float force = (1.0 - dist / radius);
            force = pow(force, 2.0);
            vec2 dir = normalize(pos.xy - uMouse);
            pos.xy += dir * force * 0.75;
            pos.z += force * 1.1;
          }

          vDist = clamp(1.0 - dist / radius, 0.0, 1.0);
          vAlpha = 0.18 + aRandom * 0.22 + vDist * 0.55;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = (14.0 + vDist * 18.0) * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorPrimary;
        uniform vec3 uColorAccent;
        varying float vDist;
        varying float vAlpha;

        void main() {
          // Bikin partikel bulat lembut (bukan kotak pixel)
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float softEdge = smoothstep(0.5, 0.1, d);

          vec3 finalColor = mix(uColorPrimary, uColorAccent, vDist);
          gl_FragColor = vec4(finalColor, softEdge * vAlpha);
        }
      `,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    // 4. Mouse Tracking ke Koordinat World WebGL
    const targetMouse = new THREE.Vector2(999, 999)
    const handleMouseMove = (e) => {
      const ndcX = (e.clientX / window.innerWidth) * 2 - 1
      const ndcY = -(e.clientY / window.innerHeight) * 2 + 1
      targetMouse.set(ndcX * 7.5, ndcY * 4.5)
    }
    window.addEventListener('mousemove', handleMouseMove)

    // 5. Sinkronisasi Scroll halaman dengan Shader
    const scrollTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        uniforms.uScrollProgress.value = self.progress
      },
    })

    // 6. Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    // 7. Render Loop
    let animationFrameId
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsedTime = clock.getElapsedTime()
      uniforms.uTime.value = elapsedTime

      // Lerp posisi mouse biar gerakannya kenyal/halus
      uniforms.uMouse.value.lerp(targetMouse, 0.08)

      renderer.render(scene, camera)
      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      scrollTrigger.kill()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
      aria-hidden="true"
    />
  )
}

export default WebGLCanvas