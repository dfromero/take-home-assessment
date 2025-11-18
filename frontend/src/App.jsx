import { useState } from 'react';
import HealthController from './components/HealthController';
import BalanceController from './components/BalanceController';
import TransactionController from './components/TransactionController';
import BlockController from './components/BlockController';
import WalletController from './components/WalletController';
import GasController from './components/GasController';
import NetworkController from './components/NetworkController';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('health');

  const tabs = [
    { id: 'health', name: 'Health', icon: '🏥' },
    { id: 'balance', name: 'Balance', icon: '💰' },
    { id: 'transaction', name: 'Transaction', icon: '📝' },
    { id: 'block', name: 'Block', icon: '🧱' },
    { id: 'wallet', name: 'Wallet', icon: '👛' },
    { id: 'gas', name: 'Gas', icon: '⛽' },
    { id: 'network', name: 'Network', icon: '🌐' },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔗 Web3 Backend Dashboard</h1>
        <p>Interact with Ethereum blockchain through the backend API</p>
      </header>

      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-name">{tab.name}</span>
          </button>
        ))}
      </nav>

      <main className="main-content">
        {activeTab === 'health' && <HealthController />}
        {activeTab === 'balance' && <BalanceController />}
        {activeTab === 'transaction' && <TransactionController />}
        {activeTab === 'block' && <BlockController />}
        {activeTab === 'wallet' && <WalletController />}
        {activeTab === 'gas' && <GasController />}
        {activeTab === 'network' && <NetworkController />}
      </main>
    </div>
  );
}

export default App;

