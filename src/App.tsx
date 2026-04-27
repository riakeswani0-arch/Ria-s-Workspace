import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { type LucideIcon, Volume2, Settings, X, Circle, Theater, Disc, Users, Sparkles, Clapperboard } from 'lucide-react';
import { CHARACTERS, type CharacterData } from './types';

export default function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterData | null>(null);
  const [activeTab, setActiveTab] = useState('premiere');

  return (
    <div className="min-h-screen bg-surface flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="fixed top-0 z-50 w-full bg-surface-container/90 backdrop-blur-md border-b-2 border-dashed border-surface-container-highest shadow-2xl after:content-[''] after:block after:h-1 after:bg-gradient-to-r after:from-rose-500 after:to-secondary">
        <div className="flex justify-between items-center w-full px-6 py-3">
          <div className="text-2xl font-black text-primary-container italic drop-shadow-[0_0_8px_rgba(111,251,198,0.5)] font-display-lg tracking-tighter uppercase">
            FILMY CITY
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8">
              {['PREMIERE', 'STUDIOS', 'GALLERY'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className={`font-label-caps text-sm transition-colors duration-300 ${
                    item === 'PREMIERE' 
                      ? 'text-primary-container border-b-2 border-primary-container' 
                      : 'text-on-surface-variant hover:text-rose-400'
                  }`}
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <Volume2 className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary-container transition-colors" />
              <Settings className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary-container transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex-1 pt-16 pb-24 overflow-hidden isometric-grid">
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Neon Signage */}
          <motion.div 
            initial={{ rotate: -12, scale: 0.9, opacity: 0 }}
            animate={{ rotate: -12, scale: 1, opacity: 1 }}
            className="absolute top-32 left-8 bg-surface-container p-4 border-2 border-secondary neon-glow-gold z-10"
          >
            <h2 className="font-headline-md text-secondary uppercase text-xl">NOW SHOWING</h2>
            <div className="text-primary-container font-label-caps text-xs tracking-widest mt-2">
              DILWALE DULHANIA LE JAYENGE
            </div>
            {/* Ticket Perforations */}
            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-r-2 border-secondary" />
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-l-2 border-secondary" />
          </motion.div>

          <motion.div 
            initial={{ rotate: 6, opacity: 0 }}
            animate={{ rotate: 6, opacity: 1 }}
            className="absolute top-20 right-12 bg-surface-container-high p-4 border-2 border-on-tertiary-container neon-glow-pink z-10"
          >
            <div className="text-on-tertiary-container font-headline-md text-lg">RANI PINK STUDIO</div>
          </motion.div>

          {/* Film Strip Accents */}
          <div className="absolute bottom-40 left-0 w-full h-12 bg-surface-container-highest/20 border-y border-surface-container-highest flex items-center justify-around overflow-hidden">
            {Array.from({ length: 12 }).map((_, i) => (
              <Clapperboard key={i} className="w-6 h-6 text-surface-container-highest opacity-50" />
            ))}
          </div>
        </div>

        {/* Interactive Floor */}
        <div className="relative w-full max-w-7xl mx-auto h-[700px] mt-12 px-8">
          {CHARACTERS.map((char) => (
            <Character 
              key={char.id} 
              data={char} 
              onClick={() => setSelectedCharacter(char)} 
            />
          ))}

          {/* Environmental Details */}
          <div className="absolute top-10 left-1/4 opacity-30">
            <div className="flex flex-col gap-2">
              <div className="w-16 h-1 bg-on-tertiary-container" />
              <div className="w-10 h-1 bg-on-tertiary-container" />
            </div>
          </div>
          
          <div className="absolute bottom-20 left-10 -rotate-45 opacity-20">
            <Theater className="w-16 h-16 text-primary-container" />
          </div>

          <motion.div 
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="absolute bottom-40 right-20 bg-surface-container-highest p-2 rounded shadow-2xl border border-surface-bright"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnJwd6jB53MxpkAbXyEfSj4-3Qf1J2XQ45RqkdPp-_3E-1zLbaDIpm0M7wwDK0wZgAKBVD2p_zNt8CwrYm2PYoe6ZEdczIebpGOQR4_-I6MrLAeLsPRfp1kV6U05-Xo-HyuFgx9_RrQ8xDGOuNkWEevzdP_eJp0I4ObcaaHoD2fnaHiF80Hu6FGxkhLGODqPB_LYMNfuH3ODD5Xgil0UpbzNU_gp9P8dRxZlwxy4KK7pWPAzN3oIChEZA_upd0kkhBXW36VG-RzSo" 
              alt="Vintage Poster"
              className="w-24 h-auto"
            />
          </motion.div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full z-40 bg-surface-container-high border-t-2 border-surface-container-highest shadow-2xl">
        <div className="flex justify-around items-center h-20 px-4 max-w-lg mx-auto">
          <NavItem 
            icon={Theater} 
            label="Premiere" 
            active={activeTab === 'premiere'} 
            onClick={() => setActiveTab('premiere')} 
          />
          <NavItem 
            icon={Disc} 
            label="Soundtrack" 
            active={activeTab === 'soundtrack'} 
            onClick={() => setActiveTab('soundtrack')} 
          />
          <NavItem 
            icon={Users} 
            label="Star Cast" 
            active={activeTab === 'star-cast'} 
            onClick={() => setActiveTab('star-cast')} 
          />
          <NavItem 
            icon={Sparkles} 
            label="Memories" 
            active={activeTab === 'memories'} 
            onClick={() => setActiveTab('memories')} 
          />
        </div>
      </nav>

      {/* Modals */}
      <AnimatePresence>
        {selectedCharacter && (
          <Modal character={selectedCharacter} onClose={() => setSelectedCharacter(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

interface CharacterProps {
  data: CharacterData;
  onClick: () => void;
  key?: string | number;
}

function Character({ data, onClick }: CharacterProps) {
  const glowClasses = {
    mint: 'drop-shadow-[0_0_12px_rgba(111,251,198,0.6)]',
    pink: 'drop-shadow-[0_0_12px_rgba(195,0,110,0.6)]',
    gold: 'drop-shadow-[0_0_12px_rgba(214,200,101,0.6)]',
    white: 'drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1, zIndex: 30 }}
      style={{ top: data.position.top, left: data.position.left }}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
      onClick={onClick}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <img 
          src={data.imageUrl} 
          alt={data.name}
          className={`h-32 w-auto object-contain filter ${glowClasses[data.glowColor]} transition-all duration-300 group-hover:brightness-125`}
        />
        {data.label && (
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-3 py-1 bg-on-tertiary-container text-white font-label-caps text-[10px] whitespace-nowrap shadow-xl border-t-2 border-primary-container">
            {data.label}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function NavItem({ icon: Icon, label, active, onClick }: { 
  icon: LucideIcon; 
  label: string; 
  active: boolean; 
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center gap-1 flex-1 py-4 transition-all duration-300 ${
        active ? 'text-surface bg-primary-container -translate-y-2 rounded-lg shadow-xl' : 'text-on-surface-variant hover:text-rose-400'
      }`}
    >
      <Icon className={`w-6 h-6 ${active ? 'animate-pulse' : ''}`} />
      <span className="font-label-caps text-[10px] font-bold uppercase tracking-widest">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-glow"
          className="absolute -inset-1 border-2 border-primary-container rounded-lg opacity-30"
        />
      )}
    </button>
  );
}

function Modal({ character, onClose }: { character: CharacterData; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-surface/80 backdrop-blur-sm p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-surface-container-high w-full max-w-md border-t-8 border-on-tertiary-container shadow-2xl relative overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 bg-surface-container border-2 border-primary-container p-1 shadow-lg">
              <img 
                src={character.headshotUrl} 
                alt={character.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-display-lg text-2xl text-white uppercase leading-tight tracking-tight">
                {character.name}
              </h3>
              <p className="font-label-caps text-secondary mt-1 tracking-wider italic">
                {character.movie} ({character.year})
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-5 border-l-4 border-primary-container mb-6 relative">
            <div className="font-label-caps text-[10px] text-primary-container uppercase tracking-[0.2em] mb-2 opacity-70">
              Famous Dialogue
            </div>
            <p className="font-body-lg text-white italic text-lg leading-snug">
              {character.dialogue}
            </p>
            <Clapperboard className="absolute top-4 right-4 w-4 h-4 text-surface-container-highest opacity-20" />
          </div>

          <div className="space-y-4">
            <div className="font-label-caps text-[10px] text-rose-400 uppercase tracking-[0.2em]">
              Filmy Fact
            </div>
            <div className="flex items-start gap-3 text-on-surface-variant">
              <Circle className="w-2 h-2 mt-2 fill-primary-container text-primary-container" />
              <p className="font-body-md leading-relaxed">
                {character.fact}
              </p>
            </div>
          </div>

          <button className="w-full mt-10 bg-primary-container text-on-primary-container py-4 font-label-caps font-black tracking-widest hover:bg-white hover:text-surface transition-all duration-300 shadow-[0_4px_0_theme(colors.on-primary-container)] active:translate-y-1 active:shadow-none uppercase">
            Experience Scene
          </button>
        </div>

        {/* Decorative Film Strip Footer */}
        <div className="h-6 w-full bg-surface-container-highest flex items-center justify-center gap-4 opacity-30">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-3 h-3 bg-white/20 rounded-full" />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
