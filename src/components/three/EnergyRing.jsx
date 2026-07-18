import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function EnergyRing({ radius = 2, color = '#38FDF8', speed = 0.5 }) {
  const ringRef = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()
  const coreRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ringRef.current) ringRef.current.rotation.z = t * speed
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * speed * 0.7
    if (ring3Ref.current) ring3Ref.current.rotation.y = t * speed * 0.4
    if (coreRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.08
      coreRef.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <group>
      {/* Core sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>

      {/* Main energy ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[radius, 0.012, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </mesh>

      {/* Secondary ring */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[radius * 0.75, 0.008, 8, 100]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.6} />
      </mesh>

      {/* Third ring */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 6, Math.PI / 4, 0]}>
        <torusGeometry args={[radius * 1.2, 0.005, 8, 100]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.4} />
      </mesh>

      {/* Glow spheres orbiting */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color={color} transparent opacity={0.9} />
          </mesh>
        )
      })}
    </group>
  )
}
