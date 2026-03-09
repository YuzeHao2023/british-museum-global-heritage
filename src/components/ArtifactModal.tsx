import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, Tag, Info } from 'lucide-react';
import { Artifact } from '../types';

interface ArtifactModalProps {
  artifact: Artifact | null;
  onClose: () => void;
}

export default function ArtifactModal({ artifact, onClose }: ArtifactModalProps) {
  return (
    <AnimatePresence>
      {artifact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/20 p-2 text-white/70 transition-colors hover:bg-black/40 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-full">
                <img
                  src={artifact.imageUrl || `https://picsum.photos/seed/${artifact.id}/800/1000`}
                  alt={artifact.name}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <div className="p-8 md:p-12">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                  <Tag size={12} />
                  {artifact.category}
                </div>
                
                <h2 className="font-serif text-4xl font-bold leading-tight mb-4">
                  {artifact.name}
                </h2>

                <div className="space-y-6 text-white/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 shrink-0 text-gold" size={18} />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-white/40">Origin</div>
                      <div className="text-lg">{artifact.origin}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="mt-1 shrink-0 text-gold" size={18} />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-white/40">Period</div>
                      <div className="text-lg">{artifact.period}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Info className="mt-1 shrink-0 text-gold" size={18} />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-white/40">Description</div>
                      <p className="text-sm leading-relaxed">
                        {artifact.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <button 
                    onClick={onClose}
                    className="w-full rounded-lg border border-gold/30 bg-gold/10 py-3 font-medium text-gold transition-all hover:bg-gold/20"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
