import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Stars, Environment, ContactShadows } from '@react-three/drei';
import { Box, Sphere, Cylinder, Cone, Torus } from '@react-three/drei';
import { X, Maximize2, RotateCcw, ZoomIn, ZoomOut, ChevronRight, ChevronLeft } from 'lucide-react';

// --- 3D Models ---

const AtomModel = () => {
    return (
        <group>
            {/* Nucleus */}
            <Sphere args={[0.4, 32, 32]}>
                <meshStandardMaterial color="#ff4081" emissive="#ff4081" emissiveIntensity={0.5} roughness={0.2} metalness={0.8} />
            </Sphere>

            {/* Electrons */}
            {[0, 1, 2].map((i) => (
                <group key={i} rotation={[i * 2, i * 2, i * 2]}>
                    <mesh>
                        <torusGeometry args={[1.5, 0.02, 16, 100]} />
                        <meshStandardMaterial color="#40c4ff" emissive="#40c4ff" emissiveIntensity={0.8} transparent opacity={0.6} />
                    </mesh>
                    <group rotation={[0, Date.now() * 0.001, 0]}> {/* Simple animation placeholder - real animation needs useFrame */}
                        <Electron orbitRadius={1.5} speed={2 + i} offset={i} />
                    </group>
                </group>
            ))}
        </group>
    );
};

const Electron = ({ orbitRadius, speed, offset }) => {
    const ref = useRef();
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime() * speed + offset;
        ref.current.position.x = Math.cos(t) * orbitRadius;
        ref.current.position.y = Math.sin(t) * orbitRadius;
    });
    return (
        <Sphere ref={ref} args={[0.1, 16, 16]}>
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={1} />
        </Sphere>
    );
};

const MoleculeModel = () => {
    return (
        <group>
            {/* Center Atom (Oxygen-like) */}
            <Sphere args={[0.6, 32, 32]} position={[0, 0, 0]}>
                <meshStandardMaterial color="#f44336" roughness={0.2} metalness={0.5} />
            </Sphere>

            {/* Bond 1 */}
            <Cylinder args={[0.1, 0.1, 1.5]} position={[0.8, 0.8, 0]} rotation={[0, 0, -Math.PI / 4]}>
                <meshStandardMaterial color="#cccccc" />
            </Cylinder>
            {/* Atom 2 (Hydrogen-like) */}
            <Sphere args={[0.4, 32, 32]} position={[1.4, 1.4, 0]}>
                <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.5} />
            </Sphere>

            {/* Bond 2 */}
            <Cylinder args={[0.1, 0.1, 1.5]} position={[-0.8, 0.8, 0]} rotation={[0, 0, Math.PI / 4]}>
                <meshStandardMaterial color="#cccccc" />
            </Cylinder>
            {/* Atom 3 (Hydrogen-like) */}
            <Sphere args={[0.4, 32, 32]} position={[-1.4, 1.4, 0]}>
                <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.5} />
            </Sphere>
        </group>
    );
};

const GeometryShowcase = ({ shape }) => {
    const meshRef = useRef();
    useFrame((state, delta) => {
        meshRef.current.rotation.x += delta * 0.2;
        meshRef.current.rotation.y += delta * 0.3;
    });

    const materialProps = { color: "#6366f1", roughness: 0.1, metalness: 0.6 };

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            {shape === 'cube' && <Box ref={meshRef} args={[2, 2, 2]}><meshStandardMaterial {...materialProps} /></Box>}
            {shape === 'sphere' && <Sphere ref={meshRef} args={[1.5, 64, 64]}><meshStandardMaterial {...materialProps} /></Sphere>}
            {shape === 'pyramid' && <Cone ref={meshRef} args={[1.5, 2, 4]}><meshStandardMaterial {...materialProps} /></Cone>}
            {shape === 'torus' && <Torus ref={meshRef} args={[1.2, 0.4, 16, 100]}><meshStandardMaterial {...materialProps} /></Torus>}
        </Float>
    );
};

// --- Main Component ---

const ThreeDVisualizer = ({ isOpen, onClose, initialModel = 'atom' }) => {
    const [currentModel, setCurrentModel] = useState(initialModel);

    const models = [
        { id: 'atom', name: 'Atom Structure', category: 'Science' },
        { id: 'molecule', name: 'Water Molecule', category: 'Science' },
        { id: 'cube', name: 'Cube', category: 'Geometry' },
        { id: 'sphere', name: 'Sphere', category: 'Geometry' },
        { id: 'pyramid', name: 'Pyramid', category: 'Geometry' },
        { id: 'torus', name: 'Torus', category: 'Geometry' },
    ];

    const handleNext = () => {
        const currentIndex = models.findIndex(m => m.id === currentModel);
        const nextIndex = (currentIndex + 1) % models.length;
        setCurrentModel(models[nextIndex].id);
    };

    const handlePrev = () => {
        const currentIndex = models.findIndex(m => m.id === currentModel);
        const prevIndex = (currentIndex - 1 + models.length) % models.length;
        setCurrentModel(models[prevIndex].id);
    };

    if (!isOpen) return null;

    return (
        <div className="absolute top-0 right-0 w-full md:w-[500px] h-full bg-white/90 backdrop-blur-xl shadow-2xl border-l border-white/50 z-50 flex flex-col animate-in slide-in-from-right duration-500">
            {/* Header */}
            <div className="p-4 border-b border-gray-200/50 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-purple-50">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                        <Maximize2 size={18} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">3D Visualizer</h3>
                        <p className="text-xs text-gray-500">Interactive Learning Mode</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-200/50 rounded-full transition-colors text-gray-500 hover:text-gray-700"
                >
                    <X size={20} />
                </button>
            </div>

            {/* 3D Canvas */}
            <div className="flex-1 relative bg-gradient-to-b from-gray-900 to-slate-800 overflow-hidden">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} />
                        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                        <Environment preset="city" />

                        <group position={[0, 0, 0]}>
                            {currentModel === 'atom' && <AtomModel />}
                            {currentModel === 'molecule' && <MoleculeModel />}
                            {['cube', 'sphere', 'pyramid', 'torus'].includes(currentModel) && <GeometryShowcase shape={currentModel} />}
                        </group>

                        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
                        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} autoRotate autoRotateSpeed={1} />
                    </Suspense>
                </Canvas>

                {/* Overlay Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-xl">
                    <button onClick={handlePrev} className="p-2 text-white hover:bg-white/20 rounded-xl transition-all">
                        <ChevronLeft size={24} />
                    </button>
                    <div className="text-center min-w-[120px]">
                        <p className="text-white font-bold text-sm">{models.find(m => m.id === currentModel)?.name}</p>
                        <p className="text-indigo-300 text-xs">{models.find(m => m.id === currentModel)?.category}</p>
                    </div>
                    <button onClick={handleNext} className="p-2 text-white hover:bg-white/20 rounded-xl transition-all">
                        <ChevronRight size={24} />
                    </button>
                </div>

                <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <div className="bg-black/30 backdrop-blur-md p-2 rounded-lg text-white/70 text-xs">
                        <div className="flex items-center gap-2 mb-1">
                            <RotateCcw size={12} /> <span>Drag to Rotate</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ZoomIn size={12} /> <span>Scroll to Zoom</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer / Description */}
            <div className="p-4 bg-white border-t border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-1">About this model</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                    {currentModel === 'atom' && "A simplified representation of an atom, showing the nucleus and orbiting electrons. This model helps visualize the basic structure of matter."}
                    {currentModel === 'molecule' && "A water molecule (H2O) consisting of one oxygen atom bonded to two hydrogen atoms. The angle between bonds is approximately 104.5 degrees."}
                    {['cube', 'sphere', 'pyramid', 'torus'].includes(currentModel) && "A fundamental geometric shape. Rotate and zoom to explore its properties, vertices, and faces in 3D space."}
                </p>
            </div>
        </div>
    );
};

export default ThreeDVisualizer;
