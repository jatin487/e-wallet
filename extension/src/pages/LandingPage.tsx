import { motion } from 'framer-motion'
import { Search, ChevronDown, Download, ArrowRight, Shield, Zap, Globe, Cpu } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#FAF9FF] text-[#1A1A1A] min-h-screen selection:bg-purple-200 overflow-x-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-xl z-50 flex items-center justify-between px-8 md:px-20 border-b border-gray-100">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-[#5C45FF] rounded-xl flex items-center justify-center shadow-lg shadow-purple-200 group-hover:rotate-12 transition-transform">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">sentinel</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-9 text-[15px] font-bold text-gray-500">
            <NavItem label="Features" />
            <NavItem label="Security" />
            <NavItem label="Learn" />
            <NavItem label="Support" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="p-2.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
            <Search className="w-5 h-5" />
          </button>
          <button 
            onClick={() => navigate('/welcome')}
            className="px-7 py-3 bg-[#5C45FF] text-white rounded-full font-black text-[15px] hover:scale-105 transition-all shadow-xl shadow-purple-100"
          >
            Download
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0D0A1A] rounded-[48px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl"
          >
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[140px]" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[140px]" />
            </div>

            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-5 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold mb-8 uppercase tracking-[0.2em] backdrop-blur-sm"
            >
              The safest home for your digital assets
            </motion.span>
            
            <h1 className="text-5xl md:text-8xl font-black mb-10 leading-[0.95] tracking-tighter">
              Trading <span className="text-purple-500 italic">redefined</span><br /> 
              by security
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-12">
              Join the next generation of DeFi users who sign with confidence. <br className="hidden md:block"/> 
              Sentinel protects you from drainers and high-risk interactions.
            </p>

            <button 
              onClick={() => navigate('/welcome')}
              className="px-10 py-5 bg-white text-black rounded-3xl font-black text-xl hover:scale-105 transition-all flex items-center gap-4 mx-auto shadow-2xl hover:shadow-white/20"
            >
              <Download className="w-7 h-7" /> Download Sentinel
            </button>

            {/* Simulated Desktop Preview */}
            <div className="mt-20 relative h-[100px] md:h-[150px]">
               <FloatingItem delay={0} label="Swap" className="left-[10%] top-0" />
               <FloatingItem delay={0.3} label="Stake" className="left-[40%] top-10" />
               <FloatingItem delay={0.6} label="Bridge" className="right-[10%] top-0" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-black mb-16 tracking-tight">
          Controlled by you,<br />
          <span className="text-purple-600">secured by us.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <FeatureCard 
             title="Instant Risk Scoring" 
             desc="Every call is analyzed against our AI-driven honeypot heuristics before you see the sign button."
             color="bg-purple-100"
             icon={<div className="bg-[#5C45FF] p-5 rounded-2xl text-white shadow-lg"><Shield strokeWidth={3} /></div>}
          />
          <FeatureCard 
             title="Zero-Knowledge Auth" 
             desc="Firebase identity mapping ensures your session is persistent without exposing sensitive metadata."
             color="bg-blue-50"
             icon={<div className="bg-blue-600 p-5 rounded-2xl text-white shadow-lg"><Zap strokeWidth={3} /></div>}
          />
          <FeatureCard 
             title="Visual Warnings" 
             desc="Stop signing blind. See exactly what assets are leaving your wallet and where they're going."
             color="bg-gray-50"
             icon={<div className="bg-black p-5 rounded-2xl text-white shadow-lg"><Globe strokeWidth={3} /></div>}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#5C45FF] py-32 px-8 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:40px_40px]" />
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter">
             Upgrade your <br /> 
             sentinel <span className="text-yellow-300 italic">today.</span>
          </h2>
          <button 
            onClick={() => navigate('/welcome')}
            className="px-12 py-6 bg-white text-[#5C45FF] rounded-full font-black text-2xl hover:scale-105 transition-all shadow-2xl flex items-center gap-4 mx-auto"
          >
            <Download className="w-9 h-9" /> Start Securely
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-8 md:px-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-[#5C45FF]" />
              <span className="text-2xl font-black italic">sentinel</span>
            </div>
            <p className="text-gray-400 font-medium max-w-xs">The world's first smart wallet that thinks before you sign.</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
            <FooterColumn title="Product" links={['Features', 'Security', 'Wallet']} />
            <FooterColumn title="Developers" links={['API', 'Docs', 'SDK']} />
            <FooterColumn title="Company" links={['About', 'Careers', 'Blog']} />
            <FooterColumn title="Security" links={['Audit', 'Responsible Disclosure']} />
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between text-gray-400 text-sm font-bold uppercase tracking-widest">
           <span>© 2026 Sentinel Labs Inc.</span>
           <div className="flex gap-8 mt-4 md:mt-0">
             <a href="#" className="hover:text-black transition-colors underline decoration-purple-200 underline-offset-4">Privacy</a>
             <a href="#" className="hover:text-black transition-colors underline decoration-purple-200 underline-offset-4">Terms</a>
           </div>
        </div>
      </footer>
    </div>
  )
}

function NavItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5 cursor-pointer hover:text-[#5C45FF] transition-colors group">
      {label} <ChevronDown className="w-4 h-4 text-gray-300 group-hover:text-[#5C45FF] transition-colors" />
    </div>
  )
}

function FloatingItem({ label, className, delay }: { label: string, className: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
      className={`absolute px-5 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 font-bold text-sm ${className}`}
    >
      {label}
    </motion.div>
  )
}

function FeatureCard({ title, desc, color, icon }: { title: string, desc: string, color: string, icon: any }) {
  return (
    <div className={`${color} rounded-[40px] p-12 text-left group hover:scale-[1.03] transition-all cursor-pointer shadow-sm hover:shadow-xl border border-transparent hover:border-white`}>
      <div className="mb-8">{icon}</div>
      <h3 className="text-3xl font-black leading-[1.1] mb-6 tracking-tight">{title}</h3>
      <p className="text-gray-500 text-lg font-medium leading-relaxed">{desc}</p>
    </div>
  )
}

function FooterColumn({ title, links }: { title: string, links: string[] }) {
  return (
    <div className="flex flex-col gap-6">
      <span className="font-bold text-gray-300 uppercase text-xs tracking-[0.2em]">{title}</span>
      {links.map(link => (
        <a key={link} href="#" className="font-bold text-[#1A1A1A] hover:text-[#5C45FF] transition-colors text-[15px]">{link}</a>
      ))}
    </div>
  )
}
