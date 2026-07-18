import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function FloatingCubes({ count = 12 }) {
  const groupRef = useRef()

  const cubes = Array.from({ length: count }, (_, i) => ({
    id: i,
    pos: [
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 4,
    ],
    rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
    scale: 0.2 + Math.random() * 0.5,
    speed: 0.2 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    color: ['#3B82F6', '#38FDF8', '#7C3AED'][Math.floor(Math.random() * 3)],
  }))

  const cubeRefs = useRef(cubes.map(() => ({ current: null })))

  useFrame((state) => {
    const t = state.clock.elapsedTime
    cubeRefs.current.forEach((ref, i) => {
      if (ref.current) {
        ref.current.rotation.x += 0.005 * cubes[i].speed
        ref.current.rotation.y += 0.008 * cubes[i].speed
        ref.current.position.y = cubes[i].pos[1] + Math.sin(t * 0.5 + cubes[i].phase) * 0.3
      }
    })
  })

  return (
    <group ref={groupRef}>
      {cubes.map((cube, i) => (
        <mesh
          key={cube.id}
          ref={el => { cubeRefs.current[i] = { current: el } }}
          position={cube.pos}
          rotation={cube.rot}
          scale={cube.scale}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color={cube.color}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}
      {cubes.map((cube, i) => (
        <mesh
          key={`solid-${cube.id}`}
          position={cube.pos}
          scale={cube.scale * 0.97}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color={cube.color}
            transparent
            opacity={0.03}
          />
        </mesh>
      ))}
    </group>
  )
}
