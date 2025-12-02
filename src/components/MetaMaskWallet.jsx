import React from 'react';
import { useMetaMask } from './MetaMaskContext';

const MetaMaskWallet = () => {
  const {
    isConnected,
    address,
    chainId,
    error,
    connectWallet,
    disconnectWallet,
    shortenAddress,
    isMetaMaskInstalled,
    isSupportedNetwork
  } = useMetaMask();

  // Network names mapping
  const networkNames = {
    1: 'Ethereum Mainnet',
    3: 'Ropsten Testnet',
    4: 'Rinkeby Testnet',
    5: 'Goerli Testnet',
    42: 'Kovan Testnet',
    11155111: 'Sepolia Testnet'
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>MetaMask Wallet Integration</h2>

    <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <p><strong>Features Implemented:</strong></p>
        <ul>
          <li>Connect your MetaMask wallet</li>
          <li>View your wallet address (shortened format)</li>
          <li>Automatic detection of account changes</li>
          <li>Automatic detection of network changes</li>
          <li>Warning for unsupported networks</li>
        </ul>
      </div>

      
      {!isMetaMaskInstalled ? (
        <div style={{ backgroundColor: '#ffeeee', padding: '10px', borderRadius: '5px', marginBottom: '10px' }}>
          <p><strong>⚠️ MetaMask is not installed!</strong></p>
          <p>Please install MetaMask to use this demo: 
            <a href="https://metamask.io/" target="_blank" rel="noopener noreferrer">https://metamask.io/</a>
          </p>
        </div>
      ) : (
        <>
          {!isConnected ? (
            <div>
              <button 
                onClick={connectWallet}
                style={{
                  backgroundColor: '#f6851b',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}
              >
                Connect MetaMask Wallet
              </button>
              {error && (
                <div style={{ color: 'red', marginTop: '10px' }}>
                  Error: {error}
                </div>
              )}
            </div>
          ) : (
            <div style={{ border: '1px solid #ddd', borderRadius: '5px', padding: '15px', maxWidth: '400px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <h3 style={{ margin: 0 }}>Wallet Connected</h3>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <button 
                    onClick={() => {
                      // Note: This only clears our app's state.
                      // Actual disconnection from MetaMask must be done in the MetaMask extension.
                      disconnectWallet();
                    }}
                    style={{
                      backgroundColor: '#ff4d4d',
                      color: 'white',
                      border: 'none',
                      padding: '5px 10px',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                    title="Disconnect from this app (note: this doesn't disconnect from MetaMask extension)"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
              
              <div style={{ marginBottom: '10px' }}>
                <strong>Address:</strong> 
                <div>
                  {shortenAddress(address)}
                </div>
              </div>
              
              <div style={{ marginBottom: '10px' }}>
                <strong>Network:</strong> 
                <div>
                  {networkNames[chainId] || `Unknown Network (${chainId})`}
                </div>
              </div>
              
              {!isSupportedNetwork && (
                <div style={{ backgroundColor: '#fff3cd', color: '#000000', padding: '10px', borderRadius: '5px', marginBottom: '10px' }}>
                  <p><strong>⚠️ Warning: Unsupported Network</strong></p>
                  <p>This application may not be supported on this network.</p>
                </div>
              )}
              
              {error && (
                <div style={{ color: 'red', marginTop: '10px' }}>
                  Error: {error}
                </div>
              )}
            </div>
          )}
        </>
      )}
      
    </div>
  );
};

export default MetaMaskWallet;