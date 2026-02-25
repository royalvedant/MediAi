import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

const ParticleField = (props) => {
    const ref = useRef();
    // Generate 8000 random points in a sphere
    const sphere = random.inSphere(new Float32Array(8000), { radius: 15 });

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 25;
        ref.current.rotation.y -= delta / 30;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#00F0FF"
                    size={0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.6}
                />
            </Points>
        </group>
    );
};

const NeuralBackground = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <ParticleField />
            </Canvas>
            {/* Overlay gradient to fade out edges */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#040B16_80%)]" />
        </div>
    );
};

export default NeuralBackground;
