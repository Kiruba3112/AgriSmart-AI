// @ts-nocheck
import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const Field = () => {
  const pointsRef = useRef<THREE.Points>(null!)
  const count = 100
  const separation = 0.5

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * count * 3)
    let index = 0
    for (let x = 0; x < count; x++) {
      for (let z = 0; z < count; z++) {
        positions[index++] = (x - count / 2) * separation
        positions[index++] = 0
        positions[index++] = (z - count / 2) * separation
      }
    }
    return positions
  }, [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
    let index = 0
    for (let x = 0; x < count; x++) {
      for (let z = 0; z < count; z++) {
        const xPos = positions[index++]
        const zPos = positions[index + 1] // Actually index is current Y
        positions[index++] = Math.sin(xPos * 0.2 + time) * Math.cos(zPos * 0.2 + time) * 0.5
        index++ // Skip Z
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#14b8a6"
        sizeAttenuation={true}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

const ThreeBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0f172a]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0f172a]/40 to-[#0f172a]" />
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 10, 20]} fov={60} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#2dd4bf" />
        <Field />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
