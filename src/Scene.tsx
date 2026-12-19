import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Sparkles } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Core() {
  const group = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.12
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.12
    if (ringB.current) ringB.current.rotation.x -= delta * 0.08
  })
  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial color="#122b52" emissive="#0b5b9b" emissiveIntensity={1.15} metalness={0.72} roughness={0.24} wireframe />
        </mesh>
        <mesh scale={0.72}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color="#142e55" emissive="#1686c7" emissiveIntensity={0.55} metalness={0.5} roughness={0.25} />
        </mesh>
        <mesh scale={0.25}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#a8f0ff" />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[1.1, 0.2, 0.3]}>
        <torusGeometry args={[1.55, 0.008, 8, 160]} />
        <meshBasicMaterial color="#55dfff" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ringB} rotation={[0.3, 1.15, 0.2]}>
        <torusGeometry args={[1.85, 0.006, 8, 160]} />
        <meshBasicMaterial color="#3976ff" transparent opacity={0.65} />
      </mesh>
    </group>
  )
}

function SceneContents() {
  return <>
    <ambientLight intensity={0.5} />
    <pointLight position={[4, 3, 4]} intensity={18} color="#55dfff" />
    <pointLight position={[-4, -2, -3]} intensity={10} color="#4d62ff" />
    <Stars radius={70} depth={35} count={1400} factor={2.2} saturation={0.25} fade speed={0.35} />
    <Sparkles count={65} scale={9} size={1.7} speed={0.18} opacity={0.55} color="#8ceaff" />
    <Core />
  </>
}

export default function Scene() {
  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 44 }} dpr={[1, 1.45]} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
        <SceneContents />
      </Canvas>
    </div>
  )
}
