import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Globe as GlobeIcon, List, Info, Loader2, X } from 'lucide-react';
import Globe from './components/Globe';
import ArtifactModal from './components/ArtifactModal';
import { fetchArtifacts } from './services/museumService';
import { Artifact } from './types';

export default function App() {
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showList, setShowList] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchArtifacts();
        setArtifacts(data);
      } catch (error) {
        console.error("Failed to load artifacts", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredArtifacts = artifacts.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#050505] font-sans text-white">
      {/* Header */}
      <header className="absolute top-0 left-0 z-40 w-full p-6 md:p-10 pointer-events-none">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-auto"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-px w-12 bg-gold" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
                British Museum Archive
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-none">
              Global <br />
              <span className="italic text-gold/90">Heritage</span>
            </h1>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="pointer-events-auto flex flex-col items-end gap-4"
          >
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-gold transition-colors" size={18} />
              <input 
                type="text"
                placeholder="Search the collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-panel w-64 md:w-80 rounded-full py-3 pl-12 pr-6 text-sm outline-none transition-all focus:ring-1 focus:ring-gold/50"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* 3D Scene */}
      <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Globe 
              artifacts={filteredArtifacts} 
              onSelectArtifact={setSelectedArtifact} 
            />
          </Canvas>
        </Suspense>
      </div>

      {/* UI Overlays */}
      <div className="absolute bottom-10 left-10 z-40 flex flex-col gap-4">
        <button 
          onClick={() => setShowList(!showList)}
          className="glass-panel flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium transition-all hover:bg-white/10"
        >
          <List size={18} />
          {showList ? 'Hide Collection' : 'Browse Collection'}
        </button>
      </div>

      <div className="absolute bottom-10 right-10 z-40 text-right">
        <div className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Interactive Visualization</div>
        <div className="text-xs text-white/50">Rotate globe to explore artifact origins</div>
      </div>

      {/* Sidebar List */}
      <AnimatePresence>
        {showList && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="glass-panel absolute left-0 top-0 z-50 h-full w-full max-w-md border-r border-white/10 p-8 pt-40"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-3xl font-bold">The Collection</h3>
              <button 
                onClick={() => setShowList(false)}
                className="rounded-full p-2 hover:bg-white/10"
              >
                <X size={24} />
              </button>
            </div>

            <div className="h-[calc(100%-100px)] overflow-y-auto pr-4 space-y-4 custom-scrollbar">
              {filteredArtifacts.map((artifact) => (
                <motion.div
                  key={artifact.id}
                  layoutId={artifact.id}
                  onClick={() => setSelectedArtifact(artifact)}
                  className="group cursor-pointer rounded-xl border border-white/5 bg-white/5 p-4 transition-all hover:bg-white/10 hover:border-gold/30"
                >
                  <div className="flex gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                      <img 
                        src={artifact.imageUrl || `https://picsum.photos/seed/${artifact.id}/200/200`} 
                        alt={artifact.name}
                        className="h-full w-full object-cover transition-transform group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-white group-hover:text-gold transition-colors">{artifact.name}</h4>
                      <p className="text-xs text-white/50 mt-1">{artifact.origin}</p>
                      <div className="mt-2 text-[10px] uppercase tracking-wider text-gold/60">{artifact.category}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading State */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
          >
            <Loader2 className="animate-spin text-gold mb-4" size={48} />
            <div className="font-serif text-2xl italic text-white/70">Curating the collection...</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Details Modal */}
      <ArtifactModal 
        artifact={selectedArtifact} 
        onClose={() => setSelectedArtifact(null)} 
      />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.4);
        }
      `}</style>
    </div>
  );
}
