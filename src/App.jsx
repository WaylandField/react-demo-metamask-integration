import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react';
import { MetaMaskProvider } from './components/MetaMaskContext';
import MetaMaskWallet from './components/MetaMaskWallet';
import './App.css';

function App() {
  return (
    <MetaMaskProvider>
      <div className="App">
        <MetaMaskWallet />
      </div>
    </MetaMaskProvider>
  );
}

export default App
