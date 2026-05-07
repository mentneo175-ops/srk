import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Sphere, Cone } from '@react-three/drei'

const Villa3D = () => {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Base */}
      <Box args={[4, 0.3, 3]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </Box>

      {/* Main Building */}
      <Box args={[3, 2, 2.5]} position={[0, 1.15, 0]}>
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
      </Box>

      {/* Roof */}
      <Cone args={[2.2, 1, 4]} position={[0, 2.65, 0]} rotation={[0, Math.PI / 4, 0]}>
        <meshStandardMaterial color="#10b981" metalness={0.9} roughness={0.1} />
      </Cone>

      {/* Windows - Front */}
      <Box args={[0.6, 0.8, 0.1]} position={[-0.8, 1.2, 1.26]}>
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} metalness={1} roughness={0} />
      </Box>
      <Box args={[0.6, 0.8, 0.1]} position={[0.8, 1.2, 1.26]}>
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} metalness={1} roughness={0} />
      </Box>

      {/* Door */}
      <Box args={[0.8, 1.2, 0.1]} position={[0, 0.75, 1.26]}>
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </Box>

      {/* Side Wing */}
      <Box args={[1.5, 1.5, 2]} position={[2.25, 0.9, 0]}>
        <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.3} />
      </Box>

      {/* Side Wing Roof */}
      <Cone args={[1.3, 0.8, 4]} position={[2.25, 2.05, 0]} rotation={[0, Math.PI / 4, 0]}>
        <meshStandardMaterial color="#10b981" metalness={0.9} roughness={0.1} />
      </Cone>

      {/* Decorative Spheres */}
      <Sphere args={[0.15, 16, 16]} position={[-1.5, 0.15, 1.5]}>
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.8} metalness={1} roughness={0} />
      </Sphere>
      <Sphere args={[0.15, 16, 16]} position={[1.5, 0.15, 1.5]}>
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.8} metalness={1} roughness={0} />
      </Sphere>

      {/* Ground Glow */}
      <Sphere args={[3, 32, 32]} position={[0, -0.5, 0]}>
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.2} transparent opacity={0.1} />
      </Sphere>
    </group>
  )
}

export default Villa3D
