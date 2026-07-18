import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function WireframeLandscape() {
  const meshRef = useRef()
  const segments = 80

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 20, segments, segments)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = Math.sin(x * 0.5) * Math.cos(y * 0.5) * 0.8
        + Math.sin(x * 0.8 + 1.3) * 0.4
        + Math.sin(y * 0.9) * 0.3
      pos.setZ(i, z)
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.elapsedTime
    const pos = meshRef.current.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = Math.sin(x * 0.5 + t * 0.3) * Math.cos(y * 0.5 + t * 0.2) * 0.8
        + Math.sin(x * 0.8 + t * 0.5 + 1.3) * 0.4
        + Math.sin(y * 0.9 + t * 0.25) * 0.3
      pos.setZ(i, z)
    }
    pos.needsUpdate = true
    meshRef.current.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 2 + 0.3, 0, 0]} position={[0, -2, 0]}>
      <meshBasicMaterial
        color="#3B82F6"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}
