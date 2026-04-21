/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  BookOpen, 
  Map, 
  Tablet, 
  Laptop, 
  Trash2, 
  ArrowRight,
  Sparkles,
  Search,
  Home,
  User,
  Inbox,
  Briefcase,
  Layout,
  Tv
} from 'lucide-react';

// --- Components ---

const Entrance = ({ onEnter }: { onEnter: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleDoorbell = () => {
    setIsOpen(true);
    setTimeout(onEnter, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ivory overflow-hidden">
      <div className="relative w-full max-w-2xl h-[80vh] flex flex-col items-center">
        {/* Door Frame */}
        <div className="relative w-72 h-[500px] border-8 border-wood/10 rounded-t-xl overflow-hidden shadow-2xl bg-wood/5">
          {/* Door Left */}
          <motion.div 
            initial={false}
            animate={{ x: isOpen ? '-100%' : '0%' }}
            transition={{ duration: 1.2, ease: [0.45, 0.05, 0.55, 0.95] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-wood border-r border-wood/30 shadow-inner z-10 flex items-center justify-end pr-4"
          >
            <div className="w-1.5 h-[400px] bg-black/10 rounded-full" />
          </motion.div>
          
          {/* Door Right */}
          <motion.div 
            initial={false}
            animate={{ x: isOpen ? '100%' : '0%' }}
            transition={{ duration: 1.2, ease: [0.45, 0.05, 0.55, 0.95] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-wood shadow-inner z-10 flex items-center justify-start pl-4"
          >
             <div className="w-1.5 h-[400px] bg-black/10 rounded-full" />
          </motion.div>

          {/* Behind Door */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isOpen ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <p className="text-wood font-serif italic text-xl">Welcome</p>
            </motion.div>
          </div>
        </div>

        {/* Doorbell */}
        <div className="absolute top-1/2 -right-12 md:-right-24 transform -translate-y-1/2 flex flex-col items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDoorbell}
            className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#D4AF37] shadow-lg flex items-center justify-center cursor-pointer border-4 border-[#C5A028] text-white"
          >
            <Bell className="w-6 h-6 md:w-10 md:h-10" fill="currentColor" />
          </motion.button>
          <span className="text-[10px] font-bold text-wood/40 tracking-[0.3em] uppercase">Ding Dong</span>
        </div>

        {/* Texts */}
        <div className="mt-16 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const Magazine = ({ title, headline, color, onAction }: { title: string; headline: string; color: string; onAction?: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -30, rotate: -2 }}
      className="relative w-full max-w-[280px] aspect-[4/5] group cursor-pointer"
    >
      <div className={`absolute inset-0 ${color} rounded-sm shadow-2xl transition-all duration-500 overflow-hidden flex flex-col`}>
        {/* Spine shadow */}
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-black/10 z-10" />
        
        {/* Cover Content */}
        <div className="p-8 flex-1 flex flex-col">
          <div className="mb-auto">
            <span className="text-[10px] text-white/60 font-bold tracking-widest uppercase block mb-2">Monthly Analysis</span>
            <h3 className="font-serif text-3xl text-white leading-tight">{title}</h3>
          </div>
          
          <div className="space-y-4">
            <div className="w-8 h-0.5 bg-white/40" />
            <p className="text-white font-medium text-lg leading-snug">
              {headline}
            </p>
          </div>
        </div>

        {/* View Button */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onAction?.();
                }}
                className="px-6 py-3 bg-white text-charcoal rounded-full font-bold shadow-xl flex items-center gap-2 hover:scale-105 transition-transform"
              >
                View PDF <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const openPDF = (filename: string) => {
    window.open(`/${filename}`, '_blank');
  };

  const navItems = [
    { id: 'home', label: 'HOME', sub: 'HAEUN KIM', icon: <Home className="w-4 h-4" /> },
    { id: 'profile', label: 'PROFILE', sub: 'WHO AM I', icon: <User className="w-4 h-4" /> },
    { id: 'project', label: 'PROJECT', sub: 'SECTION 01', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'archive', label: 'PROJECT ANALYSIS', sub: 'SECTION 02', icon: <Inbox className="w-4 h-4" /> },
    { id: 'contact', label: 'CONTACT', sub: 'PARTNERSHIP', icon: <Layout className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen selection:bg-deep-green/10 selection:text-deep-green bg-ivory">
      <div className="paper-texture" />
      
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div key="entrance" exit={{ opacity: 0 }}>
            <Entrance onEnter={() => setEntered(true)} />
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex h-screen overflow-hidden"
          >
            {/* Sidebar Navigation */}
            <aside className="w-64 md:w-80 flex-shrink-0 bg-white border-r border-wood/5 flex flex-col z-40 relative">
              {/* Wooden Accent Line */}
              <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-wood/20 to-transparent" />
              
              <div className="p-8 md:p-12 border-b border-wood/5">
                <h1 className="font-serif text-2xl md:text-3xl text-wood tracking-tighter uppercase italic font-normal">
                   KIM HAEUN
                </h1>
              </div>

              <div className="flex-1 py-12 px-6 flex flex-col justify-center space-y-6">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full group flex items-start gap-4 p-4 rounded-xl transition-all duration-300 relative ${
                      activeTab === item.id 
                      ? 'bg-wood/5' 
                      : 'hover:bg-wood/[0.02] opacity-40 hover:opacity-100'
                    }`}
                  >
                    {activeTab === item.id && (
                      <motion.div 
                        layoutId="active-nav"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-wood rounded-r-full"
                      />
                    )}
                    <div className={`mt-1 transition-colors ${activeTab === item.id ? 'text-wood' : 'text-charcoal/40'}`}>
                      {item.icon}
                    </div>
                    <div className="text-left">
                      <div className={`text-xs font-black tracking-[0.2em] transition-colors ${
                        activeTab === item.id ? 'text-charcoal' : 'text-charcoal/60'
                      }`}>
                        {item.label}
                      </div>
                      <div className="text-[9px] font-bold text-wood/30 tracking-[0.1em] mt-1 italic uppercase">
                        {item.sub}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="p-12 border-t border-wood/10">
                <div className="flex items-center gap-2 mb-4">
                   {[1,2,3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-wood/40" />)}
                </div>
                <p className="text-[9px] font-bold text-charcoal/20 tracking-tighter leading-relaxed">
                  © 2024 HAEUN KIM<br />
                  DESIGNING THE VALUE
                </p>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto no-scrollbar relative bg-[#FDFBF7]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="min-h-full"
                >
                  {/* HOME SECTION */}
                  {activeTab === 'home' && (
                    <div className="min-h-full flex flex-col items-center justify-center p-12 md:p-24">
                      <div className="max-w-3xl w-full text-center space-y-12">
                        <motion.div 
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="w-40 h-40 mx-auto bg-wood/5 rounded-full flex items-center justify-center border border-wood/10"
                        >
                          <h2 className="font-serif text-6xl text-wood italic">H</h2>
                        </motion.div>
                        <div className="space-y-6">
                          <h1 className="text-4xl md:text-7xl font-serif text-charcoal leading-tight tracking-tighter">
                            Accumulated<br />
                            <span className="text-wood italic">Perspectives.</span>
                          </h1>
                          <p className="text-charcoal/40 font-serif italic text-lg md:text-xl leading-relaxed">
                            쌓아온 시선, 그 기록의 아카이브.
                          </p>
                        </div>
                        <div className="flex flex-col items-center gap-8 py-12">
                           <div className="w-px h-24 bg-gradient-to-b from-wood/20 to-transparent" />
                           <button 
                             onClick={() => setActiveTab('profile')}
                             className="text-[10px] font-black tracking-[0.4em] text-wood/60 hover:text-wood transition-colors flex items-center gap-4 group"
                           >
                              EXPLORE THE ARCHIVE <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                           </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PROFILE SECTION */}
                  {activeTab === 'profile' && (
                    <div className="p-12 md:p-24 flex flex-col items-center">
                       <div className="max-w-4xl w-full">
                          <header className="mb-24 flex items-end gap-6">
                            <h2 className="text-5xl md:text-7xl font-serif text-wood italic">Profile</h2>
                            <div className="flex-1 h-px bg-wood/10 mb-4" />
                          </header>

                          <div className="flex flex-col md:flex-row gap-20">
                            <div className="w-full md:w-64 flex-shrink-0 flex flex-col items-center">
                               <div className="w-64 h-64 bg-charcoal/5 rounded-full overflow-hidden border border-wood/10 shadow-inner">
                                 <img 
                                   src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=500&auto=format&fit=crop&q=60" 
                                   alt="Profile"
                                   className="w-full h-full object-cover grayscale opacity-80"
                                   referrerPolicy="no-referrer"
                                 />
                               </div>
                               <div className="mt-8 text-center space-y-2">
                                  <h3 className="text-3xl font-serif text-charcoal">김하은</h3>
                                  <p className="text-[10px] font-black text-wood/40 tracking-[0.4em] uppercase">Content Planner</p>
                               </div>
                            </div>

                            <div className="flex-1 space-y-16">
                               <div className="grid grid-cols-1 gap-12">
                                  <div className="space-y-6">
                                     <span className="text-[10px] font-black text-deep-green tracking-[0.3em] uppercase block">Education</span>
                                     <div className="space-y-4">
                                        <div>
                                           <h4 className="text-xl font-serif text-charcoal">한성대학교 재학</h4>
                                           <p className="text-xs text-charcoal/40 italic">문학문화콘텐츠학과</p>
                                           <ul className="mt-6 space-y-3">
                                              <li className="text-xs text-charcoal/60 flex items-center gap-2">
                                                 <div className="w-1.5 h-1.5 bg-wood opacity-40 rounded-full" />
                                                 제4대 학생회 기획운영국원
                                              </li>
                                              <li className="text-xs text-charcoal/60 flex items-center gap-2">
                                                 <div className="w-1.5 h-1.5 bg-wood opacity-40 rounded-full" />
                                                 제3대 학생회 홍보국원
                                              </li>
                                           </ul>
                                        </div>
                                     </div>
                                  </div>

                                  <div className="space-y-6">
                                     <span className="text-[10px] font-black text-deep-green tracking-[0.3em] uppercase block">Experience</span>
                                     <div className="space-y-4">
                                        <div>
                                           <h4 className="text-xl font-serif text-charcoal">덕현고등학교 졸업</h4>
                                           <ul className="mt-6 space-y-3">
                                              <li className="text-xs text-charcoal/60 flex items-center gap-2">
                                                 <div className="w-1.5 h-1.5 bg-wood opacity-40 rounded-full" />
                                                 제1대 학교 홍보부장
                                              </li>
                                           </ul>
                                        </div>
                                     </div>
                                                                            </div>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {/* PROJECT SECTION */}

                  {activeTab === 'project' && (
                    <div className="p-12 md:p-24 flex flex-col items-center text-center max-w-full">
                       <header className="mb-24 flex flex-col items-center gap-6">
                          <span className="text-[10px] font-black text-wood/40 tracking-[0.4em] uppercase">Section 01</span>
                          <h2 className="text-5xl md:text-7xl font-serif text-charcoal leading-tight">Project Case</h2>
                          <p className="max-w-xl text-charcoal/60 leading-relaxed text-sm italic">
                            2024: 기획자로서의 첫 시선, 1학년 재학 과정의 아카이브
                          </p>
                       </header>
 
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 w-full max-w-6xl">
                          {[
                            { title: "YouthHub(공간 인프라)", desc: "청년 주거와 창업 생태계를 결합한 복합 공간 인프라 모델링", icon: <Map className="w-8 h-8" />, iconName: "MAP", pdf: "youthhub_report.pdf" },
                            { title: "대동제 부스", desc: "B급 감성 브랜딩을 통한 자발적 바이럴 유도 및 고객 경험(CX) 설계", icon: <Laptop className="w-8 h-8" />, iconName: "LAPTOP", pdf: "booth_concept.pdf" },
                            { title: "MT 기획", desc: "몰입형 세계관(Immersive Universe)을 활용한 커뮤니티 결속력 강화", icon: <Tablet className="w-8 h-8" />, iconName: "TABLET", pdf: "mt_concept.pdf" }
                          ].map((obj, idx) => (
                            <motion.div 
                              key={idx}
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.15 }}
                              className="group flex flex-col items-center gap-10"
                            >
                               <div 
                                 onClick={() => obj.pdf && openPDF(obj.pdf)}
                                 className={`w-64 h-80 bg-[#faf7f2] rounded-2xl shadow-2xl flex flex-col items-center justify-center p-8 border border-wood/10 relative overflow-hidden transition-all duration-700 hover:-translate-y-4 ${obj.pdf ? 'cursor-pointer' : 'cursor-default'}`}
                               >
                                 {/* Wood Grain Texture Overlay */}
                                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(161,126,102,0.03),transparent)] pointer-events-none" />
                                 <div className="absolute inset-0 opacity-[0.12] mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")' }} />
                                 
                                 {/* Inner shadow for depth */}
                                 <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(161,126,102,0.05)] rounded-2xl" />

                                 <div className="relative z-10 w-24 h-24 bg-white rounded-full shadow-lg flex flex-col items-center justify-center text-wood/40 mb-12 group-hover:text-wood group-hover:scale-110 transition-all duration-700">
                                   {obj.icon}
                                   <span className="text-[8px] font-black tracking-tighter mt-1 opacity-40">{obj.iconName}</span>
                                 </div>
                                 
                                 <div className="relative z-10 text-center space-y-4 font-serif">
                                   <div className="w-12 h-[2px] bg-wood/20 mx-auto" />
                                   <h4 className="text-2xl text-charcoal/90">{obj.title.split('(')[0]}</h4>
                                   <span className="text-[10px] text-wood/40 font-black tracking-widest uppercase block font-sans">Case Study 0{idx + 1}</span>
                                 </div>
                               </div>

                               <div className="space-y-3">
                                  <p className="text-[11px] text-charcoal/40 font-medium tracking-tight px-6 leading-relaxed max-w-[240px] mx-auto italic">{obj.desc}</p>
                               </div>
                            </motion.div>
                          ))}
                       </div>
                    </div>
                  )}

                  {/* ARCHIVE SECTION */}
                  {activeTab === 'archive' && (
                    <div className="p-12 md:p-24 flex flex-col items-center">
                       <div className="max-w-6xl w-full">
                          <header className="mb-24 space-y-6">
                            <div className="flex items-end gap-6">
                              <div className="space-y-2">
                                 <span className="text-[10px] font-black text-wood/40 tracking-[0.4em] uppercase">Section 02</span>
                                 <h2 className="text-5xl md:text-7xl font-serif text-wood italic">Project Analysis</h2>
                              </div>
                              <div className="flex-1 h-px bg-wood/10 mb-4" />
                            </div>
                            <p className="text-charcoal/60 leading-relaxed text-sm italic">
                              시선을 기록으로, 기록을 통찰로. 콘텐츠 분석 기록물입니다.
                            </p>
                          </header>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                             {[
                               { title: <>지구<br />오락실</>, label: "지구오락실", headline: "MZ 세대의 놀이 문화를 타겟팅 전략으로 치환하는 매커니즘 분석", color: "bg-charcoal", iconName: "RETRO TV", pdf: "jiraksil.pdf" },
                               { title: "오징어게임", label: "오징어게임", headline: "로컬 서사의 글로벌 확장성: 보편적 욕망이 만든 흥행 공식의 분석", color: "bg-charcoal", iconName: "RETRO TV", pdf: "ojingeo.pdf" },
                               { title: "기생충, 마더", label: "기생충, 마더", headline: "봉준호의 세계: 상징적 공간과 뒤틀린 본성의 구조", color: "bg-charcoal", iconName: "RETRO TV", pdf: "mother.pdf" },
                             ].map((item, idx) => (
                               <motion.div 
                                 key={idx}
                                 initial={{ opacity: 0, y: 30 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 transition={{ delay: idx * 0.1 }}
                                 className="group cursor-pointer"
                                 onClick={() => item.pdf && openPDF(item.pdf)}
                               >
                                  <div className="aspect-square bg-white rounded-3xl shadow-xl border border-wood/5 relative overflow-hidden group-hover:shadow-2xl transition-all duration-500 flex flex-col p-8">
                                     {/* RETRO TV SCREEN DESIGN */}
                                     <div className="mb-8 relative self-start">
                                        {/* TV Body (Wood/Bakelite Feel) */}
                                        <div className="w-28 h-20 bg-wood rounded-lg p-1.5 shadow-xl relative group-hover:scale-105 transition-transform duration-500">
                                           <div className="w-full h-full bg-[#1a1a1a] rounded-md flex overflow-hidden relative">
                                              
                                              {/* Left: The Screen Area */}
                                              <div className="flex-1 bg-charcoal relative">
                                                 {/* Screen Glow & Scanlines */}
                                                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
                                                 <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                                                 
                                                 {/* Abstract Color Bars Hint (Very subtle) */}
                                                 <div className="absolute inset-x-0 top-0 h-[2px] flex">
                                                    <div className="flex-1 h-full bg-red-500/10" />
                                                    <div className="flex-1 h-full bg-blue-500/10" />
                                                    <div className="flex-1 h-full bg-green-500/10" />
                                                 </div>

                                                 <div className="w-full h-full flex items-center justify-center">
                                                    <Tv className="w-6 h-6 text-white/20 group-hover:text-white/40 transition-colors duration-500" />
                                                 </div>
                                              </div>

                                              {/* Right: The Controls Panel */}
                                              <div className="w-6 h-full bg-wood/80 border-l border-black/20 flex flex-col items-center py-2 gap-2">
                                                 <div className="w-2 h-2 rounded-full bg-charcoal/40 shadow-inner" />
                                                 <div className="w-2 h-2 rounded-full bg-charcoal/40 shadow-inner" />
                                                 <div className="flex-1" />
                                                 <div className="w-1.5 h-1.5 rounded-full bg-red-700/60 animate-pulse" />
                                              </div>
                                           </div>
                                        </div>

                                        {/* Stylistic Antennas */}
                                        <div className="absolute -top-4 left-1/3 flex gap-4 pointer-events-none transition-transform duration-500 group-hover:-translate-y-1">
                                           <div className="w-[1.5px] h-6 bg-wood/30 origin-bottom rotate-[25deg]" />
                                           <div className="w-[1.5px] h-6 bg-wood/30 origin-bottom -rotate-[25deg]" />
                                        </div>

                                        {/* TV Stand/Legs */}
                                        <div className="absolute -bottom-1 left-4 right-4 flex justify-between px-2">
                                           <div className="w-1.5 h-1.5 bg-wood/60 rounded-sm rotate-[15deg]" />
                                           <div className="w-1.5 h-1.5 bg-wood/60 rounded-sm -rotate-[15deg]" />
                                        </div>
                                     </div>

                                     <div className="relative z-10 flex-1 flex flex-col">
                                        <h4 className="text-3xl font-serif text-wood mb-4 leading-tight">{item.title}</h4>
                                        <p className="text-charcoal/40 text-[11px] leading-relaxed italic">{item.headline}</p>
                                     </div>
                                     <div className="relative z-10 flex items-center justify-between mt-8">
                                        <div className="w-8 h-px bg-wood/20" />
                                        <ArrowRight className="w-4 h-4 text-wood/30 group-hover:text-wood group-hover:translate-x-2 transition-all" />
                                     </div>
                                  </div>
                               </motion.div>
                             ))}
                          </div>
                       </div>
                    </div>
                  )}
                  {/* CONTACT SECTION */}
                  {activeTab === 'contact' && (
                    <div className="p-12 md:p-24 flex flex-col items-center justify-center min-h-full">
                       <div className="max-w-4xl w-full text-center space-y-16">
                          <div className="space-y-6">
                            <h2 className="text-4xl md:text-6xl font-serif text-charcoal leading-tight">
                              Ready for the <br />
                              <span className="text-wood italic font-normal underline decoration-wood/20 underline-offset-8">Next Chapter.</span>
                            </h2>
                            <p className="text-charcoal/60 text-lg font-serif italic">
                              쌓아온 기록들 너머, 함께 만들어갈 다음 페이지.
                            </p>
                          </div>


                          <div className="flex flex-col items-center gap-12">
                             <a 
                               href="mailto:haeun03056@naver.com"
                               className="px-12 py-5 bg-charcoal text-white rounded-full font-black tracking-[0.4em] text-[10px] uppercase shadow-2xl hover:bg-wood transition-all duration-500 flex items-center gap-4 group"
                             >
                                <span className="text-2xl">📮</span> SEND AN EMAIL <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                             </a>
                             <h3 className="font-sans text-[10px] font-black text-wood/60 tracking-[0.3em] uppercase">
                               Looking forward to creating new value together
                             </h3>
                          </div>
                       </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
