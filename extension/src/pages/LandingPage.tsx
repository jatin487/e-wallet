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
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-lg hover:rotate-12 transition-transform overflow-hidden">
              <img src="/sentinel-logo.png" className="w-full h-full object-cover p-1" alt="L" />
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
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
              className="px-10 py-5 bg-white text-black rounded-3xl font-black text-xl hover:scale-105 transition-all flex items-center gap-4 mx-auto shadow-2xl hover:shadow-white/20 relative z-10"
            >
              <Download className="w-7 h-7" /> Download Sentinel
            </button>

            {/* Dashboard Mockup Image */}
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-20 -mb-24 md:-mb-48 relative mx-auto max-w-4xl rounded-3xl overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10"
            >
               <img src="/sentinel-mockup.png" className="w-full h-auto" alt="Dashboard Mockup" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Feature Section with Image */}
      <section className="py-40 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-20">
           <div className="flex-1 text-left">
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
                Controlled by you,<br />
                <span className="text-purple-600 font-serif italic">secured by us.</span>
              </h2>
              <p className="text-gray-500 text-xl font-medium mb-10">Our real-time risk engine analyzes every contract interaction, flagging malicious patterns before they can drain your wallet.</p>
              <button 
                onClick={() => navigate('/welcome')}
                className="px-8 py-4 bg-[#5C45FF] text-white rounded-2xl font-black flex items-center gap-3 hover:translate-x-2 transition-transform"
              >
                Start Secure Trading <ArrowRight className="w-5 h-5" />
              </button>
           </div>
           
           <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
              <ShortFeatureCard 
                icon={<Shield className="text-purple-600" />} 
                title="Risk Analysis" 
                color="bg-purple-50" 
              />
              <ShortFeatureCard 
                icon={<Zap className="text-blue-600" />} 
                title="Instant Swaps" 
                color="bg-blue-50" 
              />
              <ShortFeatureCard 
                icon={<Globe className="text-green-600" />} 
                title="Global Access" 
                color="bg-green-50" 
              />
              <ShortFeatureCard 
                icon={<Cpu className="text-orange-600" />} 
                title="DeFi Ready" 
                color="bg-orange-50" 
              />
           </div>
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
             sentinel <span className="text-yellow-300 italic font-serif">today.</span>
          </h2>
          <button 
            onClick={() => navigate('/welcome')}
            className="px-12 py-6 bg-white text-[#5C45FF] rounded-full font-black text-2xl hover:scale-105 transition-all shadow-2xl flex items-center gap-4 mx-auto"
          >
            <Download className="w-9 h-9" /> Start Securely
          </button>
        </motion.div>
      </section>

      {/* Real Footer */}
      <footer className="py-24 px-8 md:px-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-[#5C45FF]" />
              <span className="text-2xl font-black italic tracking-tighter">sentinel</span>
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
             <a href="#" className="hover:text-black transition-colors underline underline-offset-4">Privacy</a>
             <a href="#" className="hover:text-black transition-colors underline underline-offset-4">Terms</a>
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

function ShortFeatureCard({ icon, title, color }: { icon: any, title: string, color: string }) {
  return (
    <div className={`${color} p-8 rounded-3xl flex flex-col gap-4 border border-transparent hover:border-white hover:shadow-xl transition-all cursor-pointer`}>
       <div className="bg-white p-3 rounded-xl w-fit shadow-sm">{icon}</div>
       <h4 className="text-xl font-black">{title}</h4>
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
