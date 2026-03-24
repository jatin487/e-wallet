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
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 flex-1 h-full bg-white text-black">
      <div className="p-4 border-2 border-black rounded-full mb-4">
        <Shield className="w-10 h-10" strokeWidth={1.5} />
      </div>
      <div>
        <h1 className="text-3xl font-black tracking-tight mb-2">SentinelFi</h1>
        <p className="text-gray-500 text-sm leading-relaxed">The smartest DeFi extension.<br/>Protect your assets from malicious smart contracts before you sign.</p>
      </div>
      <button onClick={() => navigate('/auth')} className="w-full mt-10 py-3.5 px-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 border border-black shadow">
        Get Started <ArrowRight className="w-4 h-4" />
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
      <div className="p-4 border border-gray-200 rounded-full shadow-sm mb-2">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-8 h-8" alt="Google" />
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2 tracking-tight">Connect Identity</h2>
        <p className="text-gray-500 text-sm">We link your wallet using Firebase to create a secure mapping.</p>
      </div>
      
      {error && <p className="text-xs text-red-500 mt-2 font-medium">{error}</p>}

      <button 
        onClick={handleAuth}
        disabled={loading}
        className="w-full mt-8 py-3.5 px-4 bg-white text-black border-2 border-black rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
      >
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
        <Wallet className="w-10 h-10 mx-auto mb-4" strokeWidth={1} />
        <h2 className="text-2xl font-bold mb-2 tracking-tight">Wallet Setup</h2>
        <p className="text-gray-500 text-sm">Choose how you want to manage your crypto identity today.</p>
      </div>
      <button onClick={generateWallet} disabled={loading} className="w-full p-5 bg-white border border-gray-200 shadow-sm rounded-xl hover:border-black transition-all text-left flex items-center gap-4 group disabled:opacity-50">
        <div className="bg-gray-50 p-2 rounded-lg border border-gray-100 group-hover:bg-black group-hover:text-white transition-colors">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shield className="w-5 h-5" />}
        </div>
        <div>
          <h3 className="font-semibold">Create a New Wallet</h3>
          <p className="text-xs text-gray-500 mt-0.5">Generate a fresh 12-word recovery phrase.</p>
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
    <div className="flex flex-col p-6 h-full justify-center space-y-4 bg-white text-black">
      <div className="text-center mb-6">
        <Lock className="w-10 h-10 mx-auto text-black mb-4" strokeWidth={1} />
        <h2 className="text-2xl font-bold mb-2 tracking-tight">Protect Wallet</h2>
        <p className="text-gray-500 text-sm">Create a master password to encrypt your Private Keys locally.</p>
      </div>
      <div className="space-y-3">
        <input 
          type="password" placeholder="New Password (8+ characters)" 
          value={pw} onChange={(e) => setPw(e.target.value)}
          className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-black font-medium outline-none focus:border-black transition-all" 
        />
        <input 
          type="password" placeholder="Confirm Password" 
          value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)}
          className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-black font-medium outline-none focus:border-black transition-all" 
        />
      </div>
      <div className="flex-1"></div>
      <button onClick={handleSetup} className="w-full py-3.5 px-4 bg-black hover:bg-gray-800 text-white rounded-xl font-bold shadow-sm transition-all mt-4 border border-black flex items-center justify-center gap-2">
        <Lock className="w-4 h-4" /> Secure Device
      </button>
    </div>
  )
}

function RecoveryPhrase({ walletState }: { walletState: WalletState }) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const words = walletState.mnemonic.split(' ');

  const copyPhrase = () => {
    navigator.clipboard.writeText(walletState.mnemonic);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-col p-6 h-full bg-white text-black">
      <div className="text-center mb-6 mt-4">
        <h2 className="text-xl font-bold mb-1 tracking-tight">Secret Recovery Phrase</h2>
        <p className="text-gray-500 text-sm px-2">Write down these 12 words. Do not share them with anyone.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {words.map((word, i) => (
          <div key={i} className="bg-gray-50 rounded-lg py-2 px-3 flex gap-2 border border-gray-200 items-center">
            <span className="text-gray-400 text-xs w-4 font-mono">{i + 1}.</span>
            <span className="text-sm font-semibold">{word}</span>
          </div>
        ))}
      </div>
      <div className="flex-1"></div>
      <button onClick={() => navigate('/dashboard')} className="w-full py-3.5 px-4 bg-black text-white hover:bg-gray-800 rounded-lg font-semibold shadow transition-all flex items-center justify-center gap-2">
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
        console.error("Failed to fetch balance", err);
      }
      setFetching(false);
    }
    getBalance();
  }, [wallet]);

  return (
    <div className="h-full flex flex-col pt-6 pb-4 px-5 bg-white text-black relative">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="User" className="w-9 h-9 rounded-full border border-gray-200" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
          )}
          <div className="font-bold text-sm tracking-tight">{user?.displayName || "Anonymous"}</div>
        </div>
      </div>
      <div className="flex flex-col items-center mb-8">
        <div className="text-gray-500 text-sm font-medium mb-1">Total Balance</div>
        <div className="text-4xl font-black mb-4">{fetching ? "..." : balance} ETH</div>
        <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 py-1.5 px-3 rounded-full">
          <span className="text-xs font-mono">{wallet?.address ? `${wallet.address.slice(0,6)}...${wallet.address.slice(-4)}` : "0x..."}</span>
        </button>
      </div>
      <div className="flex gap-4 mb-auto">
        <button onClick={() => setShowSendModal(true)} className="flex-1 py-3 bg-black text-white hover:bg-gray-800 rounded-xl font-semibold flex flex-col items-center gap-1">
          <ArrowUpRight className="w-5 h-5" />
          <span className="text-xs">Send</span>
        </button>
      </div>
      {showSendModal && <SendModal wallet={wallet} close={() => setShowSendModal(false)} />}
    </div>
  )
}

function SendModal({ wallet, close }: { wallet: WalletState, close: () => void }) {
  const [toAddress, setToAddress] = useState("");
  return (
    <div className="absolute inset-0 bg-white z-50 p-6 flex flex-col h-full animate-in slide-in-from-bottom-full duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold tracking-tight">Send ETH</h2>
        <button onClick={close} className="text-sm font-medium text-gray-500">Cancel</button>
      </div>
      <input type="text" placeholder="0x..." value={toAddress} onChange={(e) => setToAddress(e.target.value)} className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-mono focus:border-black outline-none" />
      <div className="mt-auto">
        <button onClick={close} className="w-full py-3.5 bg-black text-white rounded-xl font-bold">Submit Transaction</button>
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
        className="w-[360px] h-[600px] relative overflow-hidden bg-white border border-gray-200 shadow-2xl flex flex-col font-sans rounded-2xl"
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
