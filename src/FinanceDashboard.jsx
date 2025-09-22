import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { Eye, EyeOff, Send, Wallet, Star, Users, Trophy, Plus, Download, TrendingUp, TrendingDown, Moon, Sun, Bell, Settings, CreditCard, Target, Calendar, Gift, Zap, Crown, ChevronRight, Activity, DollarSign, ArrowUpRight, ArrowDownRight, Shield, Cpu, Layers, Hexagon, Menu, X } from 'lucide-react';

export default function QuantumFinanceDashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [darkMode, setDarkMode] = useState(true);
  const [showSendModal, setShowSendModal] = useState(false);
  const [sendAmount, setSendAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'credit', amount: 2500, description: 'Quantum Mining Reward', user: 'System', icon: '⚡', category: 'Mining', date: '2024-09-22' },
    { id: 2, type: 'debit', amount: 850, description: 'Sent to @alex_quantum', user: 'alex_quantum', icon: '🔮', category: 'Transfer', date: '2024-09-21' },
    { id: 3, type: 'credit', amount: 1200, description: 'Staking Rewards', user: 'System', icon: '💎', category: 'Staking', date: '2024-09-20' },
    { id: 4, type: 'debit', amount: 300, description: 'Quantum Boost', user: 'System', icon: '🚀', category: 'Upgrade', date: '2024-09-19' },
    { id: 5, type: 'credit', amount: 750, description: 'Received from @nova_trader', user: 'nova_trader', icon: '🌟', category: 'Transfer', date: '2024-09-18' }
  ]);

  const balance = useMemo(() => transactions.reduce((acc, t) => t.type === 'credit' ? acc + t.amount : acc - t.amount, 12500), [transactions]);
  
  const performanceData = [
    { day: 'Mon', value: 8200, volume: 4300 },
    { day: 'Tue', value: 9500, volume: 5200 },
    { day: 'Wed', value: 8800, volume: 4100 },
    { day: 'Thu', value: 11200, volume: 6800 },
    { day: 'Fri', value: 12500, volume: 7500 },
    { day: 'Sat', value: 15200, volume: 9200 },
    { day: 'Sun', value: 14800, volume: 8900 }
  ];

  const portfolioData = [
    { name: 'Quantum Mining', value: 5200, color: '#8B5CF6' },
    { name: 'Staking Pool', value: 3800, color: '#A855F7' },
    { name: 'DeFi Vault', value: 2100, color: '#C084FC' },
    { name: 'Liquidity', value: 1400, color: '#DDD6FE' }
  ];

  const [miningActive, setMiningActive] = useState(true);
  const [stakingActive, setStakingActive] = useState(true);
  const [boostActive, setBoostActive] = useState(false);
  const [notifications, setNotifications] = useState([
    'Mining reward received: +420 💎',
    'Staking pool updated',
    'New DeFi opportunity available',
    'Network hash rate increased',
    'Quantum boost available'
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSendCoins = () => {
    if (sendAmount && recipient) {
      setTransactions([{ id: Date.now(), type: 'debit', amount: parseFloat(sendAmount), description: `Sent to @${recipient}`, user: recipient, icon: '🔮', category: 'Transfer', date: new Date().toISOString().split('T')[0] }, ...transactions]);
      setSendAmount(''); setRecipient(''); setShowSendModal(false);
    }
  };

  const handleMining = () => {
    setMiningActive(!miningActive);
    const reward = Math.floor(Math.random() * 200) + 100;
    setTransactions([{ id: Date.now(), type: 'credit', amount: reward, description: miningActive ? 'Mining stopped' : 'Mining started', user: 'System', icon: '⚡', category: 'Mining', date: new Date().toISOString().split('T')[0] }, ...transactions]);
  };

  const handleStaking = () => {
    setStakingActive(!stakingActive);
    const reward = Math.floor(Math.random() * 300) + 200;
    setTransactions([{ id: Date.now(), type: 'credit', amount: reward, description: stakingActive ? 'Unstaked from vault' : 'Staked to vault', user: 'System', icon: '💎', category: 'Staking', date: new Date().toISOString().split('T')[0] }, ...transactions]);
  };

  const handleBoost = () => {
    if (!boostActive) {
      setBoostActive(true);
      const boostReward = Math.floor(Math.random() * 500) + 300;
      setTransactions([{ id: Date.now(), type: 'credit', amount: boostReward, description: 'Quantum Boost activated', user: 'System', icon: '🚀', category: 'Boost', date: new Date().toISOString().split('T')[0] }, ...transactions]);
      setTimeout(() => setBoostActive(false), 30000);
    }
  };

  const clearNotifications = () => {
    setNotifications([]);
    setShowNotifications(false);
  };

  const bgClass = darkMode ? 'bg-gray-950' : 'bg-gray-50';
  const cardBg = darkMode ? 'bg-gray-900/50' : 'bg-white';
  const textPrimary = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-600';

  return (
    <div className={`min-h-screen transition-all duration-300 ${bgClass} font-mono relative overflow-x-hidden`}>
      {/* Ambient Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <div className={`sticky top-0 z-40 ${cardBg} border-b border-purple-500/20 backdrop-blur-xl`}>
        <div className="px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="bg-gradient-to-r from-purple-600 to-violet-600 p-2 sm:p-3 rounded-xl shadow-lg shadow-purple-500/25">
                <Hexagon className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <h1 className={`text-lg sm:text-2xl font-black ${textPrimary} tracking-tight`}>QUANTUM VAULT</h1>
                <p className={`${textSecondary} text-xs uppercase tracking-widest hidden sm:block`}>Advanced Trading Interface</p>
              </div>
            </div>
            
            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              <div className={`flex items-center space-x-4 px-4 py-2 ${cardBg} rounded-lg border border-purple-500/20 shadow-lg`}>
                <div className="text-center">
                  <p className="text-xs text-purple-400 uppercase">APY</p>
                  <p className="font-bold text-purple-300">247.8%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-green-400 uppercase">24H</p>
                  <p className="font-bold text-green-400">+18.5%</p>
                </div>
              </div>
              
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/25 transition-all">
                {darkMode ? <Sun className="w-4 h-4 text-purple-400" /> : <Moon className="w-4 h-4 text-purple-600" />}
              </button>
              
              <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/25 transition-all relative">
                <Bell className="w-4 h-4 text-purple-400" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center animate-bounce">{notifications.length}</span>
                )}
              </button>
              
              <button onClick={() => setShowSendModal(true)} className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 font-bold text-sm shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all hover:scale-105">
                <Send className="w-4 h-4" />
                <span>TRANSFER</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30">
                {darkMode ? <Sun className="w-4 h-4 text-purple-400" /> : <Moon className="w-4 h-4 text-purple-600" />}
              </button>
              <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30">
                {showMobileMenu ? <X className="w-4 h-4 text-purple-400" /> : <Menu className="w-4 h-4 text-purple-400" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <div className={`mt-4 p-4 ${cardBg} rounded-xl border border-purple-500/20 lg:hidden space-y-3`}>
              <div className="flex items-center justify-between text-xs">
                <span className="text-purple-400 uppercase">APY: 247.8%</span>
                <span className="text-green-400 font-bold">24H: +18.5%</span>
              </div>
              <div className="flex space-x-2">
                <button onClick={() => setShowNotifications(!showNotifications)} className="flex-1 p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 flex items-center justify-center space-x-2">
                  <Bell className="w-4 h-4 text-purple-400" />
                  <span className="text-xs text-purple-400">Notifications ({notifications.length})</span>
                </button>
                <button onClick={() => setShowSendModal(true)} className="flex-1 bg-gradient-to-r from-purple-600 to-violet-600 text-white p-2 rounded-lg flex items-center justify-center space-x-2 text-xs font-bold">
                  <Send className="w-4 h-4" />
                  <span>TRANSFER</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Main Stats */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          <div className="xl:col-span-2">
            <div className="relative overflow-hidden rounded-2xl p-4 sm:p-8 bg-gradient-to-br from-purple-900 via-violet-900 to-purple-800 border border-purple-500/30 shadow-2xl shadow-purple-500/10">
              <div className="absolute top-0 right-0 w-32 h-32 sm:w-64 sm:h-64 bg-purple-500/10 rounded-full -translate-y-16 sm:-translate-y-32 translate-x-16 sm:translate-x-32"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 space-y-4 sm:space-y-0">
                  <div>
                    <p className="text-purple-300 text-xs uppercase tracking-widest mb-2">TOTAL BALANCE</p>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <h2 className="text-3xl sm:text-5xl font-black text-white">{showBalance ? balance.toLocaleString() : '••••••'}</h2>
                      <span className="text-2xl sm:text-3xl">💎</span>
                      <button onClick={() => setShowBalance(!showBalance)} className="text-purple-300 hover:text-white transition-colors">
                        {showBalance ? <EyeOff className="w-5 h-5 sm:w-6 sm:h-6" /> : <Eye className="w-5 h-5 sm:w-6 sm:h-6" />}
                      </button>
                    </div>
                    <div className="flex items-center space-x-2 mt-3">
                      <ArrowUpRight className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-bold text-sm">+32.7% THIS WEEK</span>
                    </div>
                  </div>
                  
                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <div className="bg-white/10 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-purple-400/20 shadow-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-purple-300" />
                        <span className="text-purple-300 font-bold text-xs sm:text-sm">QUANTUM TIER</span>
                      </div>
                      <p className="text-xs text-purple-200">LV 99 • INFINITY STATUS</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                  {[
                    { icon: Cpu, label: 'Mining Power', value: '1.2 TH/s', color: 'text-blue-400' },
                    { icon: Layers, label: 'Staked', value: '8,450 💎', color: 'text-purple-400' },
                    { icon: Zap, label: 'Rewards/Day', value: '+420 💎', color: 'text-yellow-400' },
                    { icon: Trophy, label: 'Global Rank', value: '#12', color: 'text-orange-400' }
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="bg-white/10 backdrop-blur-sm p-2 sm:p-3 rounded-xl mb-2 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                        <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 mx-auto ${stat.color}`} />
                      </div>
                      <p className="text-purple-300 text-xs mb-1 uppercase tracking-wider">{stat.label}</p>
                      <p className="font-black text-white text-xs sm:text-sm">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className={`${cardBg} rounded-2xl p-4 sm:p-5 border border-purple-500/20 shadow-lg`}>
              <h3 className={`font-black text-base sm:text-lg mb-4 ${textPrimary}`}>QUANTUM ACTIONS</h3>
              <div className="space-y-3">
                {[
                  { icon: Cpu, label: 'Mining', reward: '+150💎/hr', bg: 'from-blue-600 to-cyan-600', action: handleMining, active: miningActive },
                  { icon: Layers, label: 'Staking', reward: '+250💎/day', bg: 'from-purple-600 to-violet-600', action: handleStaking, active: stakingActive },
                  { icon: Zap, label: 'Boost', reward: '2x Rewards', bg: 'from-pink-600 to-purple-600', action: handleBoost, active: boostActive }
                ].map((action, i) => (
                  <button key={i} onClick={action.action} disabled={action.active && i === 2} className={`w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r ${action.bg} hover:scale-105 transition-all text-white shadow-lg hover:shadow-xl ${action.active && i !== 2 ? 'ring-2 ring-white/50' : ''} ${action.active && i === 2 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <div className="flex items-center space-x-3">
                      <action.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="font-bold text-xs sm:text-sm">
                        {i === 0 ? (miningActive ? 'Stop Mining' : 'Start Mining') : 
                         i === 1 ? (stakingActive ? 'Unstake' : 'Stake Vault') :
                         boostActive ? 'Boost Active' : action.label}
                      </span>
                    </div>
                    <span className="font-black text-xs">{action.reward}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={`${cardBg} rounded-2xl p-4 sm:p-5 border border-purple-500/20 shadow-lg`}>
              <h3 className={`font-black text-base sm:text-lg mb-4 ${textPrimary}`}>NETWORK STATUS</h3>
              <div className="space-y-3 text-sm">
                {[
                  { label: 'Network Hash', value: '847.2 TH/s', color: 'text-green-400' },
                  { label: 'Active Miners', value: '12,847', color: 'text-blue-400' },
                  { label: 'Block Height', value: '2,847,921', color: 'text-purple-400' },
                  { label: 'Next Reward', value: '00:47:12', color: 'text-orange-400' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className={textSecondary}>{item.label}</span>
                    <span className={`font-bold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 sm:gap-6">
          <div className="xl:col-span-3">
            <div className={`${cardBg} rounded-2xl border border-purple-500/20 overflow-hidden shadow-lg`}>
              {/* Tab Navigation */}
              <div className="flex border-b border-purple-500/20 overflow-x-auto">
                {['overview', 'portfolio', 'mining', 'defi'].map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-shrink-0 py-3 px-4 sm:px-6 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-purple-600 text-white' : `${textSecondary} hover:bg-purple-600/10`}`}>
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-4 sm:p-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <h3 className={`font-black text-lg sm:text-xl ${textPrimary} uppercase tracking-wide`}>Performance Analytics</h3>
                    <div className="w-full h-64 sm:h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={performanceData}>
                          <defs>
                            <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="day" stroke={darkMode ? '#6B7280' : '#9CA3AF'} fontSize={12} />
                          <YAxis stroke={darkMode ? '#6B7280' : '#9CA3AF'} fontSize={12} />
                          <Tooltip contentStyle={{backgroundColor: darkMode ? '#1F2937' : 'white', borderRadius: '12px', border: '1px solid #8B5CF6', fontSize: '12px'}} />
                          <Area type="monotone" dataKey="value" stroke="#8B5CF6" fill="url(#valueGradient)" strokeWidth={2} />
                          <Area type="monotone" dataKey="volume" stroke="#A855F7" fill="transparent" strokeWidth={1} strokeDasharray="5 5" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {activeTab === 'portfolio' && (
                  <div className="space-y-6">
                    <h3 className={`font-black text-lg sm:text-xl ${textPrimary} uppercase tracking-wide`}>Asset Distribution</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="h-64 sm:h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={portfolioData} cx="50%" cy="50%" outerRadius="80%" paddingAngle={8} dataKey="value">
                              {portfolioData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <Tooltip formatter={(value) => `${value.toLocaleString()} 💎`} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="space-y-3">
                        {portfolioData.map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border border-purple-500/20 rounded-lg hover:bg-purple-500/5 transition-all">
                            <div className="flex items-center space-x-3">
                              <div className="w-3 h-3 rounded-full shadow-lg" style={{backgroundColor: item.color}}></div>
                              <span className={`font-bold text-sm ${textPrimary}`}>{item.name}</span>
                            </div>
                            <span className="font-black text-purple-400">{item.value.toLocaleString()} 💎</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'mining' && (
                  <div className="space-y-6">
                    <h3 className={`font-black text-lg sm:text-xl ${textPrimary} uppercase tracking-wide`}>Mining Operations</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {[
                        { name: 'Quantum Rig Alpha', hashrate: '450 GH/s', status: 'ACTIVE', efficiency: '99.8%' },
                        { name: 'Quantum Rig Beta', hashrate: '380 GH/s', status: 'ACTIVE', efficiency: '97.2%' },
                        { name: 'Quantum Rig Gamma', hashrate: '420 GH/s', status: 'MAINTENANCE', efficiency: '0%' }
                      ].map((rig, i) => (
                        <div key={i} className="p-4 border border-purple-500/20 rounded-lg hover:bg-purple-500/5 transition-all shadow-lg hover:shadow-xl hover:scale-105">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className={`font-bold ${textPrimary} text-sm`}>{rig.name}</h4>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${rig.status === 'ACTIVE' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>{rig.status}</span>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className={textSecondary}>Hash Rate</span>
                              <span className="text-purple-400 font-bold">{rig.hashrate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className={textSecondary}>Efficiency</span>
                              <span className="text-blue-400 font-bold">{rig.efficiency}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'defi' && (
                  <div className="space-y-6">
                    <h3 className={`font-black text-lg sm:text-xl ${textPrimary} uppercase tracking-wide`}>DeFi Protocols</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {[
                        { protocol: 'Quantum Swap', tvl: '2.4M 💎', apy: '156.7%' },
                        { protocol: 'Infinity Pool', tvl: '1.8M 💎', apy: '203.5%' },
                        { protocol: 'Void Staking', tvl: '987K 💎', apy: '89.2%' }
                      ].map((defi, i) => (
                        <div key={i} className="p-4 bg-gradient-to-br from-purple-900/20 to-violet-900/20 rounded-lg border border-purple-500/30 hover:bg-purple-900/30 transition-all shadow-lg hover:shadow-xl hover:scale-105">
                          <h4 className={`font-bold mb-2 ${textPrimary}`}>{defi.protocol}</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className={textSecondary}>TVL</span>
                              <span className="text-purple-400 font-bold">{defi.tvl}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className={textSecondary}>APY</span>
                              <span className="text-green-400 font-bold">{defi.apy}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className={`${cardBg} rounded-2xl p-4 sm:p-5 border border-purple-500/20 shadow-lg`}>
            <h3 className={`font-black text-base sm:text-lg mb-4 ${textPrimary}`}>ACTIVITY FEED</h3>
            <div className="space-y-3 max-h-80 sm:max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-transparent">
              {transactions.map((t) => (
                <div key={t.id} className={`flex items-center justify-between p-3 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} rounded-lg hover:bg-purple-500/5 transition-all group hover:scale-105 shadow-sm hover:shadow-lg`}>
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${t.type === 'credit' ? 'bg-green-600/20' : 'bg-red-600/20'} group-hover:scale-110 transition-all`}>
                      <span className="text-sm">{t.icon}</span>
                    </div>
                    <div>
                      <p className={`font-bold text-xs sm:text-sm ${textPrimary}`}>{t.description}</p>
                      <p className={`${textSecondary} text-xs`}>@{t.user}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-black text-sm ${t.type === 'credit' ? 'text-green-400' : 'text-red-400'}`}>
                      {t.type === 'credit' ? '+' : '-'}{t.amount.toLocaleString()}
                    </p>
                    <p className={`${textSecondary} text-xs`}>{t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications Panel */}
        {showNotifications && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center z-50 p-4">
            <div className={`${cardBg} rounded-2xl p-4 sm:p-6 w-full max-w-md mt-20 border border-purple-500/30 shadow-2xl shadow-purple-500/20`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-black ${textPrimary} uppercase tracking-wide`}>Notifications</h3>
                <button onClick={() => setShowNotifications(false)} className={`text-2xl ${textSecondary} hover:text-red-400 transition-colors`}>×</button>
              </div>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {notifications.length > 0 ? notifications.map((notif, i) => (
                  <div key={i} className="p-3 border border-purple-500/20 rounded-lg hover:bg-purple-500/5 transition-all">
                    <p className={`text-sm ${textPrimary}`}>{notif}</p>
                  </div>
                )) : (
                  <p className={`text-center ${textSecondary} py-4`}>No notifications</p>
                )}
              </div>
              {notifications.length > 0 && (
                <button onClick={clearNotifications} className="w-full mt-4 py-2 bg-purple-600 text-white rounded-lg font-bold text-sm hover:bg-purple-700 transition-colors">
                  Clear All
                </button>
              )}
            </div>
          </div>
        )}

        {/* Transfer Modal */}
        {showSendModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className={`${cardBg} rounded-2xl p-4 sm:p-6 w-full max-w-sm border border-purple-500/30 shadow-2xl shadow-purple-500/20 animate-scale-in`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-lg font-black ${textPrimary} uppercase tracking-wide`}>Quantum Transfer</h3>
                <button onClick={() => setShowSendModal(false)} className={`text-2xl ${textSecondary} hover:text-red-400 transition-colors`}>×</button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-bold mb-2 ${textPrimary} uppercase tracking-widest`}>Recipient</label>
                  <input 
                    type="text" 
                    value={recipient} 
                    onChange={(e) => setRecipient(e.target.value)} 
                    placeholder="quantum_user" 
                    className={`w-full px-3 py-3 rounded-lg border border-purple-500/30 bg-purple-900/20 ${textPrimary} placeholder-purple-400 focus:border-purple-400 focus:outline-none text-sm font-mono focus:ring-2 focus:ring-purple-500/20 transition-all`} 
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold mb-2 ${textPrimary} uppercase tracking-widest`}>Amount</label>
                  <input 
                    type="number" 
                    value={sendAmount} 
                    onChange={(e) => setSendAmount(e.target.value)} 
                    placeholder="0" 
                    className={`w-full px-3 py-3 rounded-lg border border-purple-500/30 bg-purple-900/20 ${textPrimary} placeholder-purple-400 focus:border-purple-400 focus:outline-none font-mono focus:ring-2 focus:ring-purple-500/20 transition-all`} 
                  />
                  <p className={`text-xs mt-2 ${textSecondary}`}>Available: {balance.toLocaleString()} 💎</p>
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button 
                  onClick={() => setShowSendModal(false)} 
                  className={`flex-1 py-3 rounded-lg font-bold text-sm ${textSecondary} border border-purple-500/30 hover:bg-purple-500/10 transition-all`}
                >
                  CANCEL
                </button>
                <button 
                  onClick={handleSendCoins} 
                  disabled={!sendAmount || !recipient} 
                  className="flex-1 py-3 rounded-lg font-bold text-sm bg-gradient-to-r from-purple-600 to-violet-600 text-white disabled:opacity-50 hover:from-purple-700 hover:to-violet-700 transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
                >
                  SEND
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        .animate-scale-in {
          animation: scaleIn 0.2s ease-out;
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .scrollbar-thin {
          scrollbar-width: thin;
        }
        
        .scrollbar-thumb-purple-500 {
          scrollbar-color: #8B5CF6 transparent;
        }
        
        ::-webkit-scrollbar {
          width: 4px;
        }
        
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #8B5CF6;
          border-radius: 2px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #7C3AED;
        }
      `}</style>
    </div>
  );
}