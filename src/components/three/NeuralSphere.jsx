import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function NeuralSphere({ radius = 2.2, particleCount = 3000, color1 = '#3B82F6', color2 = '#38FDF8', color3 = '#7C3AED' }) {
  const meshRef = useRef()
  const particlesRef = useRef()
  const innerRef = useRef()

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    const c1 = new THREE.Color(color1)
    const c2 = new THREE.Color(color2)
    const c3 = new THREE.Color(color3)

    for (let i = 0; i < particleCount; i++) {
      // Distribute on sphere surface + some inside
      const isShell = Math.random() > 0.2
      const r = isShell ? radius + (Math.random() - 0.5) * 0.3 : Math.random() * radius * 0.8
      const phi = Math.acos(-1 + (2 * i) / particleCount)
      const theta = Math.sqrt(particleCount * Math.PI) * phi + Math.random() * 0.5

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      // Color based on position
      const t = (positions[i * 3 + 1] + radius) / (radius * 2)
      const color = t < 0.33 ? c3.clone().lerp(c1, t * 3)
        : t < 0.66 ? c1.clone().lerp(c2, (t - 0.33) * 3)
        : c2.clone()

      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = isShell ? 0.015 + Math.random() * 0.025 : 0.008 + Math.random() * 0.012
    }
    return { positions, colors, sizes }
  }, [particleCount, radius, color1, color2, color3])

  // Line connections (neural network effect)
  const { linePositions, lineColors } = useMemo(() => {
    const lineCount = 120
    const linePositions = new Float32Array(lineCount * 6)
    const lineColors = new Float32Array(lineCount * 6)
    const c1 = new THREE.Color('#3B82F6')
    const c2 = new THREE.Color('#38FDF8')

    for (let i = 0; i < lineCount; i++) {
      const phi1 = Math.random() * Math.PI * 2
      const phi2 = Math.random() * Math.PI * 2
      const th1 = Math.random() * Math.PI
      const th2 = Math.random() * Math.PI
      const r = radius + 0.02

      linePositions[i * 6] = r * Math.sin(th1) * Math.cos(phi1)
      linePositions[i * 6 + 1] = r * Math.sin(th1) * Math.sin(phi1)
      linePositions[i * 6 + 2] = r * Math.cos(th1)
      linePositions[i * 6 + 3] = r * Math.sin(th2) * Math.cos(phi2)
      linePositions[i * 6 + 4] = r * Math.sin(th2) * Math.sin(phi2)
      linePositions[i * 6 + 5] = r * Math.cos(th2)

      const color = c1.clone().lerp(c2, Math.random())
      lineColors[i * 6] = lineColors[i * 6 + 3] = color.r
      lineColors[i * 6 + 1] = lineColors[i * 6 + 4] = color.g
      lineColors[i * 6 + 2] = lineColors[i * 6 + 5] = color.b
    }
    return { linePositions, lineColors }
  }, [radius])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.06
      particlesRef.current.rotation.x = Math.sin(t * 0.03) * 0.1
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = -t * 0.04
      meshRef.current.rotation.x = Math.sin(t * 0.02) * 0.05
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.1
      innerRef.current.rotation.z = t * 0.05
    }
  })

  return (
    <group>
      {/* Inner glowing core */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color="#38FDF8" transparent opacity={0.15} />
      </mesh>

      {/* Wireframe sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshBasicMaterial
          color="#3B82F6"
          wireframe
          transparent
          opacity={0.06}
        />
      </mesh>

      {/* Particle cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={particleCount}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={colors}
            count={particleCount}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            array={sizes}
            count={particleCount}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Neural network lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={linePositions}
            count={linePositions.length / 3}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={lineColors}
            count={lineColors.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.12} depthWrite={false} />
      </lineSegments>

      {/* Orbit rings */}
      {[0, 0.5, 1].map((offset, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + offset, offset * 0.5, offset]}>
          <torusGeometry args={[radius + 0.3 + i * 0.2, 0.005, 8, 120]} />
          <meshBasicMaterial
            color={i === 0 ? '#38FDF8' : i === 1 ? '#3B82F6' : '#7C3AED'}
            transparent
            opacity={0.25 - i * 0.06}
          />
        </mesh>
      ))}
    </group>
  )
}
