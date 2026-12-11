import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

function ShaderImage({ src, alt, className = '' }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth
    const height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10)
    camera.position.z = 1

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const textureLoader = new THREE.TextureLoader()
    const texture = textureLoader.load(src)
    texture.minFilter = THREE.LinearFilter

    const uniforms = {
      uTexture: { value: texture },
      uHover: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
    }

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uHover;
        uniform vec2 uMouse;
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;

          // Hitung jarak UV dari posisi kursor
          float dist = distance(uv, uMouse);
          float ripple = sin(dist * 18.0 - uTime * 4.5) * exp(-dist * 4.5);

          // Distorsi cairan hanya aktif saat di-hover
          vec2 distortedUv = uv + normalize(uv - uMouse + 0.0001) * ripple * 0.035 * uHover;

          // Subtle RGB Chromatic Aberration saat bergerak
          float shift = 0.008 * uHover * (1.0 - dist);
          float r = texture2D(uTexture, distortedUv + vec2(shift, 0.0)).r;
          float g = texture2D(uTexture, distortedUv).g;
          float b = texture2D(uTexture, distortedUv - vec2(shift, 0.0)).b;

          gl_FragColor = vec4(r, g, b, 1.0);
        }
      `,
    })

    const geometry = new THREE.PlaneGeometry(1, 1, 32, 32)
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const handleMouseEnter = () => {
      gsap.to(uniforms.uHover, { value: 1, duration: 0.7, ease: 'power3.out' })
    }

    const handleMouseLeave = () => {
      gsap.to(uniforms.uHover, { value: 0, duration: 0.8, ease: 'power3.out' })
    }

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = 1.0 - (e.clientY - rect.top) / rect.height
      gsap.to(uniforms.uMouse.value, { x, y, duration: 0.4, ease: 'power2.out' })
    }

    const handleResize = () => {
      if (!container) return
      renderer.setSize(container.clientWidth, container.clientHeight)
    }

    container.addEventListener('mouseenter', handleMouseEnter)
    container.addEventListener('mouseleave', handleMouseLeave)
    container.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)

    let animId
    const clock = new THREE.Clock()
    const animate = () => {
      uniforms.uTime.value = clock.getElapsedTime()
      renderer.render(scene, camera)
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      container.removeEventListener('mouseenter', handleMouseEnter)
      container.removeEventListener('mouseleave', handleMouseLeave)
      container.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [src])

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`} aria-label={alt}>
      {/* Fallback image tersembunyi untuk SEO & screen reader */}
      <img src={src} alt={alt} className="sr-only" />
    </div>
  )
}

export default ShaderImage