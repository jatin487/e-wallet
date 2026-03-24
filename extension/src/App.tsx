import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, Settings, Copy, ArrowUpRight, ArrowDownLeft, Shield, ArrowRight, Loader2, Check, Lock, Eye, EyeOff, LogOut } from 'lucide-react'
import { signInWithGoogle } from './firebase'
import { ethers } from 'ethers'
import LandingPage from './pages/LandingPage'

interface WalletState {
  address: string;
  privateKey: string;
  mnemonic: string;
}

function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 flex-1 h-full bg-white text-black relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-purple-50 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 w-24 h-24 bg-black rounded-3xl flex items-center justify-center shadow-2xl mb-4 border-2 border-white/20 transform hover:scale-105 transition-transform overflow-hidden">
        <img src="/sentinel-logo.png" className="w-full h-full object-cover p-2" alt="Sentinel Logo" />
      </div>
      
      <div className="relative z-10">
        <h1 className="text-4xl font-black tracking-tighter mb-2 italic">SentinelFi</h1>
        <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-[240px] mx-auto">
          The smartest DeFi guard. Protect your assets from drainers before you sign.
        </p>
      </div>

      <button 
        onClick={() => navigate('/auth')} 
        className="relative z-10 w-full mt-10 py-4 px-4 bg-black text-white hover:bg-gray-800 rounded-2xl font-black transition-all flex items-center justify-center gap-2 border border-black shadow-xl"
      >
        Get Started <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}

function Auth({ setUser }: { setUser: (u: any) => void }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await signInWithGoogle();
      setUser(user);
      navigate('/setup');
    } catch (err: any) {
      setError("Auth failed, continuing with Demo Account...");
      setTimeout(() => {
        setUser({ 
          displayName: "Sentinel Hacker", 
          photoURL: "https://www.svgrepo.com/show/475656/google-color.svg" 
        });
        navigate('/setup');
      }, 1500);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 flex-1 h-full bg-white text-black">
      <div className="p-4 border border-gray-100 rounded-full shadow-sm mb-2">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-8 h-8" alt="Google" />
      </div>
      <div>
        <h2 className="text-2xl font-black tracking-tight mb-2">Connect Identity</h2>
        <p className="text-gray-400 text-sm font-medium">Link your secure identity using Firebase to map your new wallet address.</p>
      </div>
      
      {error && <p className="text-xs text-red-500 mt-2 font-bold uppercase tracking-widest">{error}</p>}

      <button 
        onClick={handleAuth}
        disabled={loading}
        className="w-full mt-8 py-4 px-4 bg-white text-black border-2 border-black rounded-2xl font-black hover:bg-gray-50 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-sm"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin text-purple-600" /> : "Sign in with Google"}
      </button>
    </div>
  )
}

function SetupWallet({ setWalletState }: { setWalletState: (w: WalletState) => void }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const generateWallet = async () => {
    setLoading(true);
    setTimeout(() => {
      const randomWallet = ethers.Wallet.createRandom();
      setWalletState({
        address: randomWallet.address,
        privateKey: randomWallet.privateKey,
        mnemonic: randomWallet.mnemonic?.phrase || ""
      });
      setLoading(false);
      navigate('/password');
    }, 500);
  }

  return (
    <div className="flex flex-col p-6 h-full justify-center space-y-4 bg-white text-black">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
           <Wallet className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-black tracking-tight mb-2">Wallet Setup</h2>
        <p className="text-gray-400 text-sm font-medium">Choose how you want to manage your crypto identity today.</p>
      </div>
      <button onClick={generateWallet} disabled={loading} className="w-full p-6 bg-white border border-gray-100 shadow-sm rounded-3xl hover:border-black transition-all text-left flex items-center gap-5 group disabled:opacity-50">
        <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 group-hover:bg-black group-hover:text-white transition-colors">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shield className="w-5 h-5" />}
        </div>
        <div>
          <h3 className="font-black text-lg">Create a New Wallet</h3>
          <p className="text-xs text-gray-400 font-medium mt-0.5">Generate a fresh 12-word recovery phrase.</p>
        </div>
      </button>
    </div>
  )
}

function PasswordSetup() {
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  
  const handleSetup = () => {
    if (pw.length < 8) { alert("Core Security: Password must be at least 8 characters"); return; }
    if (pw !== confirmPw) { alert("Core Security: Passwords do not match!"); return; }
    navigate('/recovery');
  }

  return (
    <div className="flex flex-col p-8 h-full justify-center space-y-4 bg-white text-black">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-black text-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
           <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black tracking-tight mb-2">Protect Device</h2>
        <p className="text-gray-400 text-sm font-medium">Create a master password to encrypt your Private Keys locally.</p>
      </div>
      <div className="space-y-3">
        <input 
          type="password" placeholder="New Password (8+ characters)" 
          value={pw} onChange={(e) => setPw(e.target.value)}
          className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-black font-bold outline-none focus:border-black transition-all" 
        />
        <input 
          type="password" placeholder="Confirm Password" 
          value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)}
          className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-black font-bold outline-none focus:border-black transition-all" 
        />
      </div>
      <div className="flex-1"></div>
      <button onClick={handleSetup} className="w-full py-4 px-4 bg-black hover:bg-gray-800 text-white rounded-2xl font-black shadow-xl transition-all border border-black flex items-center justify-center gap-2">
        <Lock className="w-5 h-5" /> Secure Device
      </button>
    </div>
  )
}

function RecoveryPhrase({ walletState }: { walletState: WalletState }) {
  const navigate = useNavigate();
  const words = walletState.mnemonic.split(' ');

  return (
    <div className="flex flex-col p-8 h-full bg-white text-black">
      <div className="text-center mb-8 mt-4">
        <h2 className="text-2xl font-black tracking-tight mb-2 leading-none text-purple-600">Recovery Phrase</h2>
        <p className="text-gray-400 text-sm font-medium">Write down these 12 words in order. Never share them.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-8">
        {words.map((word, i) => (
          <div key={i} className="bg-gray-50 rounded-xl py-3 px-4 flex gap-3 border border-gray-100 items-center">
            <span className="text-gray-300 text-[10px] font-black w-4">{i + 1}</span>
            <span className="text-sm font-bold tracking-tight">{word}</span>
          </div>
        ))}
      </div>
      <div className="flex-1"></div>
      <button onClick={() => navigate('/dashboard')} className="w-full py-4 px-4 bg-[#5C45FF] text-white hover:bg-[#4A38E6] rounded-2xl font-black shadow-xl transition-all flex items-center justify-center gap-2">
        I've saved it
      </button>
    </div>
  )
}

function Dashboard({ user, wallet }: { user: any, wallet: WalletState }) {
  const navigate = useNavigate();
  const [balance, setBalance] = useState<string>("0.00");
  const [fetching, setFetching] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);

  useEffect(() => {
    async function getBalance() {
      if (!wallet?.address) return;
      setFetching(true);
      try {
        const provider = new ethers.JsonRpcProvider("https://rpc.sepolia.org");
        const balanceWei = await provider.getBalance(wallet.address);
        setBalance(ethers.formatEther(balanceWei).substring(0, 6));
      } catch (err) {
        console.error("Balance error", err);
      }
      setFetching(false);
    }
    getBalance();
  }, [wallet]);

  return (
    <div className="h-full flex flex-col pt-8 pb-4 px-6 bg-white text-black relative">
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-black flex items-center justify-center shadow-lg border-2 border-white/20 transform hover:scale-110 transition-transform overflow-hidden">
             {user?.photoURL ? <img src={user.photoURL} alt="U" className="w-full h-full object-cover" /> : <Shield className="w-6 h-6 text-white" />}
          </div>
          <div>
            <div className="font-black text-sm tracking-tight">{user?.displayName || "Sentinel"}</div>
            <div className="text-[10px] text-green-600 font-black uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Sepolia
            </div>
          </div>
        </div>
        <button className="text-gray-300 hover:text-black transition-colors bg-gray-50 p-2.5 rounded-2xl border border-gray-100">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-col items-center mb-10">
        <div className="text-gray-300 text-xs font-black uppercase tracking-[0.2em] mb-2">Total Balance</div>
        <div className="text-5xl font-black mb-6 tracking-tighter flex items-baseline gap-2">
          {fetching ? <Loader2 className="w-8 h-8 animate-spin text-purple-600" /> : balance}
          <span className="text-2xl text-gray-300 italic">ETH</span>
        </div>
        <button className="flex items-center gap-2 bg-gray-50 border border-gray-100 py-2 px-4 rounded-2xl">
          <span className="text-xs font-black font-mono text-gray-500">
             {wallet?.address ? `${wallet.address.slice(0,6)}...${wallet.address.slice(-4)}` : "0x..."}
          </span>
          <Copy className="w-3 h-3 text-gray-300" />
        </button>
      </div>

      <div className="flex gap-4">
        <button onClick={() => setShowSendModal(true)} className="flex-1 py-4 bg-black text-white hover:bg-gray-800 rounded-3xl font-black flex flex-col items-center gap-1 shadow-xl group">
          <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          <span className="text-xs uppercase tracking-widest">Send</span>
        </button>
        <button className="flex-1 py-4 bg-white text-black border-2 border-black rounded-3xl font-black flex flex-col items-center gap-1 shadow-sm hover:bg-gray-50 group">
          <ArrowDownLeft className="w-6 h-6 group-hover:-translate-x-1 group-hover:translate-y-1 transition-transform" />
          <span className="text-xs uppercase tracking-widest">Receive</span>
        </button>
      </div>

      {showSendModal && <SendModal wallet={wallet} close={() => setShowSendModal(false)} />}
    </div>
  )
}

function SendModal({ wallet, close }: { wallet: WalletState, close: () => void }) {
  const [toAddress, setToAddress] = useState("");
  return (
    <div className="absolute inset-0 bg-white z-50 p-8 flex flex-col h-full animate-in slide-in-from-bottom-full duration-300">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-black tracking-tighter">Send Assets</h2>
        <button onClick={close} className="text-sm font-black text-gray-300 hover:text-black">Cancel</button>
      </div>
      <div className="space-y-6 flex-1">
        <div>
           <label className="text-[10px] font-black uppercase text-gray-300 tracking-[0.2em] mb-2 block">Recipient Address</label>
           <input type="text" placeholder="0x..." value={toAddress} onChange={(e) => setToAddress(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-[13px] font-black font-mono focus:border-black outline-none transition-all" />
        </div>
      </div>
      <div className="mt-auto">
        <button onClick={close} className="w-full py-5 bg-[#5C45FF] text-white rounded-3xl font-black text-xl shadow-2xl hover:scale-[1.02] transition-transform">
           Broadcasting...
        </button>
      </div>
    </div>
  )
}

function ExtensionWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  if (location.pathname === '/') return <>{children}</>;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#FAF9FF] selection:bg-purple-200">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-[360px] h-[600px] relative overflow-hidden bg-white border border-gray-100 shadow-[0_32px_96px_-12px_rgba(0,0,0,0.1)] flex flex-col font-sans rounded-[40px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
             key={location.pathname}
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
             className="absolute inset-0"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

function App() {
  const [user, setUser] = useState<any>(null);
  const [wallet, setWallet] = useState<WalletState | null>(null);

  return (
    <ExtensionWrapper>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/auth" element={<Auth setUser={setUser} />} />
        <Route path="/setup" element={<SetupWallet setWalletState={setWallet} />} />
        <Route path="/password" element={<PasswordSetup />} />
        <Route path="/recovery" element={wallet ? <RecoveryPhrase walletState={wallet} /> : <Welcome />} />
        <Route path="/dashboard" element={wallet ? <Dashboard user={user} wallet={wallet} /> : <Welcome />} />
      </Routes>
    </ExtensionWrapper>
  )
}

export default App
