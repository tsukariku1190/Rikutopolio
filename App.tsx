import React from 'react';
import { Background } from './components/Background';
import { TiltCard } from './components/TiltCard';
import { 
  GraduationCap, 
  School, 
  Code2, 
  Cpu, 
  Database,
  Trophy,
  Award,
  Briefcase,
  Zap,
  Github,
} from 'lucide-react';

const App: React.FC = () => {
  return (
    <main className="min-h-screen w-full relative text-gray-100 font-sans selection:bg-cyan-500/30 pb-20">
      <Background />
      <div className="noise-bg" />

      <div className="max-w-7xl mx-auto px-3 py-10 md:px-4 md:py-20 relative z-10">
        
        {/* Header Section */}
        <header className="mb-10 md:mb-12 flex flex-col items-start gap-4 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-cyan-400 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Portfolio
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
            塚原 陸斗
          </h1>
          <p className="text-lg md:text-xl text-gray-400">
             Rikuto Tsukahara
          </p>
        </header>

        {/* Bento Grid Layout - Mobile 2 cols, Tablet 3 cols, Desktop 4 cols */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 auto-rows-[minmax(160px,auto)]">

          {/* Block 1: Basic Info (Big Feature) */}
          <TiltCard index={0} className="col-span-2 md:col-span-2 md:row-span-2 min-h-fit md:min-h-[300px] flex flex-col justify-between relative bg-gradient-to-br from-white/[0.08] to-transparent">
             <div className="flex items-start justify-between z-10 relative">
                <div>
                   <h2 className="text-2xl md:text-4xl font-bold text-white mb-1">基本情報</h2>
                   <p className="text-cyan-400 font-mono text-sm md:text-base">Profile</p>
                </div>
                <div className="p-2 md:p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                   <div className="text-xl md:text-2xl font-bold text-center">20</div>
                   <div className="text-[10px] text-gray-400 uppercase tracking-widest text-center">Age</div>
                </div>
             </div>

             <div className="space-y-4 md:space-y-6 text-gray-200 z-10 relative mt-4 md:mt-0">
                <div className="flex items-center gap-3 md:gap-4">
                   <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                      <span className="text-base md:text-lg">🎂</span>
                   </div>
                   <div>
                      <p className="text-[10px] md:text-xs text-gray-400 uppercase">Birthday</p>
                      <p className="font-medium text-sm md:text-lg">2005年11月21日</p>
                   </div>
                </div>
                <div className="flex items-start gap-3 md:gap-4">
                   <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0 text-cyan-400">
                      <GraduationCap className="w-4 h-4 md:w-5 md:h-5" />
                   </div>
                   <div>
                      <p className="text-[10px] md:text-xs text-gray-400 uppercase">Affiliation</p>
                      <p className="font-medium text-sm md:text-lg leading-snug">
                        芝浦工業大学 工学部<br/>
                        情報通信工学課程 情報通信コース
                      </p>
                   </div>
                </div>
             </div>
             
             <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-10 translate-y-10">
                <School size={200} />
             </div>
          </TiltCard>

          {/* Block 2: Education (Tall on Desktop, Wide on Mobile) */}
          <TiltCard index={1} className="col-span-2 md:col-span-1 lg:col-span-1 md:row-span-2 bg-gradient-to-b from-white/5 to-transparent">
             <div className="flex items-center gap-2 mb-4 md:mb-6">
                <School className="w-4 h-4 md:w-5 md:h-5 text-pink-400" />
                <h3 className="font-bold text-base md:text-lg">学歴</h3>
             </div>
             
             <div className="space-y-6 md:space-y-8 relative pl-4 border-l border-white/10 text-sm h-full pb-2">
                <div className="relative group">
                   <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-600 ring-4 ring-black/50 group-hover:bg-gray-500 transition-colors"></div>
                   <div className="text-[10px] text-gray-400 font-mono mb-0.5">2021</div>
                   <p className="text-gray-200 text-xs md:text-sm">茨城県立牛久栄進高校 入学</p>
                </div>
                <div className="relative group">
                   <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-600 ring-4 ring-black/50 group-hover:bg-gray-500 transition-colors"></div>
                   <div className="text-[10px] text-gray-400 font-mono mb-0.5">2024</div>
                   <p className="text-gray-200 text-xs md:text-sm">茨城県立牛久栄進高校 卒業</p>
                </div>
                <div className="relative group">
                   <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 ring-4 ring-black/50 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
                   <div className="text-[10px] text-cyan-400 font-mono mb-0.5">2024</div>
                   <p className="text-white font-medium text-xs md:text-sm">芝浦工業大学 入学</p>
                </div>
                <div className="relative group">
                   <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-700 border border-gray-500 ring-4 ring-black/50"></div>
                   <div className="text-[10px] text-gray-500 font-mono mb-0.5">2028 (予定)</div>
                   <p className="text-gray-400 text-xs md:text-sm">芝浦工業大学 卒業予定</p>
                </div>
             </div>
          </TiltCard>

          {/* Block 3: Sports (Compact) */}
          <TiltCard index={2} className="col-span-1 min-h-[160px]">
             <div className="flex items-center justify-between mb-2">
               <h3 className="font-bold text-sm md:text-lg">部活動</h3>
               <Trophy className="w-4 h-4 text-yellow-400" />
             </div>
             <p className="text-[10px] md:text-sm text-gray-400 mb-2 flex flex-col md:flex-row md:items-center gap-1">
                <span className="hidden md:inline w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                小6〜大2 陸上
             </p>
             <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 p-3 rounded-lg relative overflow-hidden h-full">
               <div className="relative z-10">
                 <p className="text-yellow-100 font-bold text-xs">高校: 400mH</p>
                 <div className="inline-block mt-1 px-1.5 py-0.5 bg-yellow-400 text-black text-[9px] md:text-[10px] font-bold rounded">
                   IH出場
                 </div>
               </div>
               <div className="absolute -right-3 -bottom-3 text-yellow-500/10">
                 <Trophy size={40} />
               </div>
             </div>
          </TiltCard>

          {/* Block 4: Hardware (Compact) - Moved here to pair with Sports on mobile */}
          <TiltCard index={3} className="col-span-1 min-h-[160px]">
             <div className="flex items-center gap-2 mb-2">
               <Zap className="w-4 h-4 text-orange-400" />
               <h3 className="font-bold text-sm md:text-lg">Hardware</h3>
             </div>
             <p className="text-[10px] md:text-sm text-gray-300 mb-2">回路作成</p>
             <div className="p-2 bg-orange-500/10 border border-orange-500/20 rounded-lg relative overflow-hidden group flex-1">
               <p className="text-[10px] text-orange-100 relative z-10 leading-tight">
                 赤外線通信の<br/>送受信回路作成
               </p>
               <Cpu className="absolute -right-2 -bottom-2 text-orange-500/20 w-10 h-10 group-hover:rotate-12 transition-transform" />
             </div>
          </TiltCard>

          {/* Block 5: Job (Compact) */}
           <TiltCard index={4} className="col-span-1 min-h-[160px]">
             <div className="flex items-center justify-between mb-2">
               <h3 className="font-bold text-sm md:text-lg">バイト</h3>
               <Briefcase className="w-4 h-4 text-green-400" />
             </div>
             <div className="space-y-2">
               <div>
                 <p className="font-medium text-white text-sm md:text-lg">マクドナルド</p>
                 <p className="text-[10px] text-green-400/80 font-mono">1年2ヶ月</p>
               </div>
               <p className="text-[10px] md:text-xs text-gray-300 leading-snug p-2 bg-white/5 rounded border border-white/5">
                 業務遂行力と<br/>コミュ力習得
               </p>
             </div>
          </TiltCard>

          {/* Block 6: GitHub (Compact) - Moved here to be next to Job */}
          <TiltCard index={5} className="col-span-1 min-h-[160px] hover:border-white/30 transition-colors">
            <a 
              href="https://github.com/tsukariku1190" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col h-full"
            >
               <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-sm md:text-lg">GitHub</h3>
                 <Github className="w-4 h-4 text-white" />
               </div>
               
               <div className="flex-1 flex flex-col items-center justify-center gap-2">
                 <div className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:bg-white/10 transition-colors">
                    <Github size={32} className="text-gray-200" />
                 </div>
                 <div className="flex items-center gap-1 text-[10px] text-gray-400 bg-white/5 px-2 py-1 rounded-full">
                    <span>View Profile</span>
                    <span className="text-xs">↗</span>
                 </div>
               </div>
            </a>
          </TiltCard>

          {/* Block 7: Data Science (Wide) */}
          <TiltCard index={6} className="col-span-2 min-h-[160px]">
             <div className="flex items-center gap-2 mb-2">
               <Database className="w-4 h-4 text-purple-400" />
               <h3 className="font-bold text-sm md:text-lg">データサイエンス</h3>
             </div>
             <div className="flex flex-col justify-between h-full pb-2">
                <div>
                   <p className="font-medium text-white text-xs md:text-sm mb-0.5">DS演習</p>
                   <p className="text-[10px] text-gray-400 leading-tight">機械学習<br/>Python活用</p>
                </div>
                <div className="w-full bg-purple-900/20 h-2 rounded-full mt-2 overflow-hidden">
                   <div className="bg-purple-500 w-3/4 h-full rounded-full animate-pulse"></div>
                </div>
             </div>
          </TiltCard>

          {/* Block 8: Software (Tall) */}
          <TiltCard index={7} className="col-span-1 md:row-span-2 group min-h-[280px]">
             <div className="flex items-center gap-2 mb-3">
               <Code2 className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
               <h3 className="font-bold text-sm md:text-lg">Software</h3>
             </div>
             <div className="flex flex-col gap-2 mb-4">
               {['C', 'Python', 'Java'].map(lang => (
                 <span key={lang} className="w-fit px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[10px] md:text-xs font-medium text-blue-300">
                   {lang}
                 </span>
               ))}
             </div>
             <div className="text-[10px] md:text-xs text-gray-400 p-2 md:p-3 rounded-lg bg-blue-900/10 border border-blue-500/10 mt-auto">
                <span className="text-blue-200 block mb-1 uppercase tracking-wider font-bold">Project</span>
                xmodem通信<br/>プログラミング等
             </div>
          </TiltCard>

          {/* Block 9: Certifications (Wide on mobile or compacted into 1 col) - chose 1 col tall */}
          <TiltCard index={8} className="col-span-1 md:col-span-1 lg:col-span-1 md:row-span-1 min-h-[160px]">
             <div className="flex items-center gap-2 mb-3">
               <Award className="w-4 h-4 text-red-400" />
               <h3 className="font-bold text-sm md:text-lg">資格</h3>
             </div>
             <ul className="space-y-2 text-[10px] md:text-sm text-gray-300">
               <li className="flex items-start gap-1.5">
                 <div className="w-1 h-1 rounded-full bg-red-400 shrink-0 mt-1.5"></div>
                 英検2級
               </li>
               <li className="flex items-start gap-1.5">
                 <div className="w-1 h-1 rounded-full bg-red-400 shrink-0 mt-1.5"></div>
                 普通免許
               </li>
               <li className="pt-2 border-t border-white/10 mt-1">
                 <div className="flex items-center gap-1 mb-0.5">
                    <div className="w-1 h-1 rounded-full bg-yellow-400 animate-pulse shrink-0"></div>
                    <span className="text-yellow-100 font-medium text-[9px]">2026予定</span>
                 </div>
                 <span className="text-[10px] text-gray-400 block pl-2">応用情報</span>
               </li>
             </ul>
          </TiltCard>

        </div>
        
        {/* Footer */}
        <footer className="mt-16 border-t border-white/10 pt-8 flex justify-center text-gray-500 text-xs md:text-sm">
          <p>© 2025 Rikuto Tsukahara.</p>
        </footer>

      </div>
    </main>
  );
};

export default App;