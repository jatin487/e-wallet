import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, Settings, Copy, ArrowUpRight, ArrowDownLeft, Shield, ArrowRight, Loader2, Check, Lock, Eye, EyeOff, LogOut, AlertTriangle } from 'lucide-react'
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
    <div className="flex flex-col items-center justify-center p-10 text-center space-y-8 h-full bg-white text-black relative">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-100/50 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 w-28 h-28 bg-[#0D0A1A] rounded-[32px] flex items-center justify-center shadow-2xl border border-white/10 group hover:scale-110 transition-transform overflow-hidden">
        <img src="/sentinel-logo.png" className="w-full h-full object-cover p-3" alt="L" />
      </div>
      
      <div className="relative z-10">
        <h1 className="text-4xl font-black tracking-tighter mb-3 italic">SentinelFi</h1>
        <p className="text-gray-400 text-sm font-bold leading-relaxed max-w-[260px] mx-auto uppercase tracking-wide opacity-80">
          Defense for the decentralized world.
        </p>
      </div>

      <button 
        onClick={() => navigate('/auth')} 
        className="relative z-10 w-full py-4 text-white bg-[#5C45FF] hover:bg-[#4A38E6] rounded-2xl font-black transition-all flex items-center justify-center gap-3 shadow-2xl shadow-purple-500/20 active:scale-95"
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
      setError("Auth failed. Using fallback...");
      setTimeout(() => {
        setUser({ displayName: "Sentinel Hacker", photoURL: "https://www.svgrepo.com/show/475656/google-color.svg" });
        navigate('/setup');
      }, 1000);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-10 text-center space-y-8 h-full bg-white">
      <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center shadow-sm">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-10 h-10" alt="G" />
      </div>
      <div>
        <h2 className="text-3xl font-black tracking-tight mb-3 italic">Connect ID</h2>
        <p className="text-gray-400 text-sm font-bold">Securely map your wallet using Firebase identity.</p>
      </div>
      
      {error && <p className="text-[10px] text-red-500 font-black uppercase tracking-widest">{error}</p>}

      <button onClick={handleAuth} disabled={loading} className="w-full py-4 bg-black text-white rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl disabled:opacity-50">
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign in with Google"}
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
      setWalletState({ address: randomWallet.address, privateKey: randomWallet.privateKey, mnemonic: randomWallet.mnemonic?.phrase || "" });
      setLoading(false);
      navigate('/password');
    }, 500);
  }

  return (
    <div className="flex flex-col p-10 h-full justify-center space-y-4 bg-white">
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-purple-50 rounded-[28px] flex items-center justify-center mx-auto mb-6 transform -rotate-3">
           <Wallet className="w-10 h-10 text-purple-600" />
        </div>
        <h2 className="text-3xl font-black tracking-tight mb-3">Setup</h2>
        <p className="text-gray-400 text-sm font-bold">Generate a fresh identity.</p>
      </div>
      <button onClick={generateWallet} disabled={loading} className="w-full p-6 bg-black text-white rounded-[32px] flex items-center gap-6 group shadow-2xl active:scale-95 transition-all">
        <div className="bg-white/10 p-3 rounded-2xl">{loading ? <Loader2 className="animate-spin" /> : <Shield />}</div>
        <div className="text-left font-black tracking-tight">Create Wallet</div>
      </button>
    </div>
  )
}

function PasswordSetup() {
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  
  const handleSetup = () => {
    if (pw.length < 8) { alert("Min 8 chars"); return; }
    if (pw !== confirmPw) { alert("No match"); return; }
    navigate('/recovery');
  }

  return (
    <div className="flex flex-col p-10 h-full justify-center space-y-6 bg-white">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
           <Lock />
        </div>
        <h2 className="text-3xl font-black tracking-tight mb-2">Secure</h2>
        <p className="text-gray-400 text-sm font-bold">Local master encryption.</p>
      </div>
      <input type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} className="w-full p-4 bg-gray-50 rounded-2xl font-black outline-none focus:bg-gray-100 transition-all border-none" />
      <input type="password" placeholder="Confirm" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} className="w-full p-4 bg-gray-50 rounded-2xl font-black outline-none focus:bg-gray-100 transition-all border-none" />
      <button onClick={handleSetup} className="w-full py-4 bg-black text-white rounded-2xl font-black shadow-xl">Lock Device</button>
    </div>
  )
}

function RecoveryPhrase({ walletState }: { walletState: WalletState }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col p-10 h-full bg-white">
      <h2 className="text-3xl font-black tracking-tight mb-6 text-purple-600">Recovery</h2>
      <div className="grid grid-cols-2 gap-3 mb-10 overflow-y-auto">
        {walletState.mnemonic.split(' ').map((word, i) => (
          <div key={i} className="bg-gray-50 rounded-xl py-4 px-4 flex gap-3 border border-gray-100">
            <span className="text-gray-300 text-[10px] font-black">{i + 1}</span>
            <span className="text-sm font-black tracking-tight">{word}</span>
          </div>
        ))}
      </div>
      <button onClick={() => navigate('/dashboard')} className="w-full py-4 bg-[#5C45FF] text-white rounded-2xl font-black shadow-xl">I Saved It</button>
    </div>
  )
}

function Dashboard({ user, wallet }: { user: any, wallet: WalletState }) {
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
      } catch (err) { console.error(err); }
      setFetching(false);
    }
    getBalance();
  }, [wallet]);

  return (
    <div className="h-full flex flex-col pt-10 pb-6 px-8 bg-white text-black relative">
      <div className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0D0A1A] flex items-center justify-center shadow-xl border border-white/10 overflow-hidden">
             {user?.photoURL ? <img src={user.photoURL} alt="U" className="w-full h-full object-cover" /> : <img src="/sentinel-logo.png" className="w-6 h-6" alt="S" />}
          </div>
          <div className="font-black text-lg tracking-tight italic">{user?.displayName || "Sentinel"}</div>
        </div>
        <button className="text-gray-300 hover:text-black transition-colors"><Settings /></button>
      </div>

      <div className="flex flex-col items-center mb-12">
        <div className="text-gray-300 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Total Balance</div>
        <div className="text-6xl font-black mb-8 tracking-tighter flex items-center gap-2">
           {fetching ? <Loader2 className="animate-spin text-purple-600" /> : balance}
           <span className="text-2xl text-gray-300 italic">ETH</span>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 py-2 px-4 rounded-full border border-gray-100">
           <span className="text-[11px] font-black font-mono text-gray-400">
              {wallet?.address ? `${wallet.address.slice(0,6)}...${wallet.address.slice(-4)}` : "0x..."}
           </span>
           <Copy className="w-3 h-3 text-gray-300" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => setShowSendModal(true)} className="py-5 bg-black text-white rounded-[32px] font-black flex flex-col items-center gap-1 shadow-2xl active:scale-95 transition-all">
          <ArrowUpRight className="w-7 h-7" />
          <span className="text-[10px] uppercase tracking-widest">Send</span>
        </button>
        <button className="py-5 bg-white text-black border-2 border-black rounded-[32px] font-black flex flex-col items-center gap-1 shadow-sm active:scale-95 transition-all">
          <ArrowDownLeft className="w-7 h-7" />
          <span className="text-[10px] uppercase tracking-widest">Recv</span>
        </button>
      </div>

      {showSendModal && <SendModal wallet={wallet} close={() => setShowSendModal(false)} />}
    </div>
  )
}

function SendModal({ wallet, close }: { wallet: WalletState, close: () => void }) {
  const [toAddress, setToAddress] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [scenario, setScenario] = useState<"IDLE" | "DANGER" | "SAFE">("IDLE");

  const runScenario = () => {
    if (!toAddress) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setScenario(toAddress.endsWith("0000") ? "DANGER" : "SAFE");
    }, 1500);
  }

  return (
    <div className="absolute inset-0 bg-white z-50 p-10 flex flex-col h-full animate-in slide-in-from-bottom-full duration-500">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-black tracking-tighter">Send</h2>
        <button onClick={close} className="text-gray-300 hover:text-black"><LogOut /></button>
      </div>
      
      <div className="space-y-6 flex-1">
        <div className="relative">
           <label className="text-[10px] font-black uppercase text-gray-300 tracking-[0.3em] mb-3 block">Recipient</label>
           <input type="text" placeholder="0x..." value={toAddress} onChange={(e) => { setToAddress(e.target.value); setScenario("IDLE"); }} className="w-full p-5 bg-gray-50 border-none rounded-2xl text-[13px] font-black font-mono focus:bg-gray-100 outline-none" />
           <p className="text-[10px] text-gray-400 mt-2 font-bold px-1">Tip: Address ending in '0000' triggers security block.</p>
        </div>

        {scenario === "DANGER" && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-red-50 rounded-[32px] border-2 border-red-200">
             <div className="flex items-center gap-3 text-red-600 mb-2">
                <AlertTriangle className="w-6 h-6" />
                <span className="font-black text-lg">DANGER DETECTED</span>
             </div>
             <p className="text-xs text-red-600/70 font-bold leading-relaxed">Malicious signature intercepted. This contract matches known drainer heuristics. Signing blocked for your safety.</p>
          </motion.div>
        )}

        {scenario === "SAFE" && (
           <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-green-50 rounded-[32px] border-2 border-green-200">
             <div className="flex items-center gap-3 text-green-600 mb-2">
                <Check className="w-6 h-6" />
                <span className="font-black text-lg">ANALYSIS SAFE</span>
             </div>
             <p className="text-xs text-green-600/70 font-bold leading-relaxed">No malicious patterns found. Proceed with standard security practices.</p>
          </motion.div>
        )}
      </div>

      <div className="mt-auto space-y-4">
        {scenario === "IDLE" ? (
          <button onClick={runScenario} disabled={!toAddress || analyzing} className="w-full py-5 bg-black text-white rounded-3xl font-black text-xl shadow-2xl flex items-center justify-center gap-3">
             {analyzing ? <Loader2 className="animate-spin" /> : <Shield />}
             {analyzing ? "Analyzing Security..." : "Analyze Transaction"}
          </button>
        ) : scenario === "SAFE" ? (
          <button onClick={close} className="w-full py-5 bg-green-600 text-white rounded-3xl font-black text-xl shadow-2xl">
             Submit to Network
          </button>
        ) : (
          <button disabled className="w-full py-5 bg-red-100 text-red-300 rounded-3xl font-black text-xl border-2 border-red-200">
             Action Blocked
          </button>
        )}
      </div>
    </div>
  )
}

function ExtensionWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  if (location.pathname === '/') return <>{children}</>;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FAF9FF] selection:bg-purple-200">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-[360px] h-[600px] relative overflow-hidden bg-white border border-gray-100 shadow-[0_40px_100px_-12px_rgba(0,0,0,0.15)] flex flex-col font-sans rounded-[48px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
             key={location.pathname}
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -30 }}
             transition={{ type: "spring", damping: 25, stiffness: 200 }}
             className="absolute inset-0 w-full h-full"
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
