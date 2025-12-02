import React, { createContext, useContext, useEffect, useState } from 'react';

const MetaMaskContext = createContext();

export const useMetaMask = () => {
  const context = useContext(MetaMaskContext);
  if (!context) {
    throw new Error('useMetaMask must be used within a MetaMaskProvider');
  }
  return context;
};

export const MetaMaskProvider = ({ children }) => {
  const [wallet, setWallet] = useState({
    isConnected: false,
    address: null,
    chainId: null,
    error: null
  });

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined';
  };

  // Connect to MetaMask
  const connectWallet = async () => {
    try {
      if (!isMetaMaskInstalled()) {
        throw new Error('MetaMask is not installed');
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      const chainId = await window.ethereum.request({
        method: 'eth_chainId'
      });

      setWallet({
        isConnected: true,
        address: accounts[0],
        chainId: parseInt(chainId, 16),
        error: null
      });
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      setWallet(prev => ({
        ...prev,
        error: error.message || 'Failed to connect wallet'
      }));
    }
  };

  // Disconnect wallet
const disconnectWallet = async () => {
  try {
    if (window.ethereum) {
      // Revoke permissions to properly disconnect from MetaMask
      await window.ethereum.request({
        method: 'wallet_revokePermissions',
        params: [{
          eth_accounts: {}
        }]
      });
    }
  } catch (error) {
    console.warn('Failed to revoke permissions:', error);
  } finally {
    // Clear local state regardless of whether revoking permissions succeeded
    setWallet({
      isConnected: false,
      address: null,
      chainId: null,
      error: null
    });
  }
};

  // Format wallet address (shortened)
  const shortenAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  // Check for supported networks
  const isSupportedNetwork = (chainId) => {
    // Commonly supported networks
    const supportedNetworks = [1, 3, 4, 5, 42, 11155111]; // Mainnet, Ropsten, Rinkeby, Goerli, Kovan, Sepolia
    return supportedNetworks.includes(chainId);
  };

  // Handle account changes
  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      // Disconnected from MetaMask
      disconnectWallet();
    } else {
      // Account changed
      setWallet(prev => ({
        ...prev,
        address: accounts[0]
      }));
    }
  };

  // Handle chain changes
  const handleChainChanged = (chainId) => {
    const numericChainId = parseInt(chainId, 16);
    setWallet(prev => ({
      ...prev,
      chainId: numericChainId
    }));
  };

  // Set up event listeners
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      // Check if already connected
      window.ethereum.request({ method: 'eth_accounts' })
        .then(accounts => {
          if (accounts.length > 0) {
            window.ethereum.request({ method: 'eth_chainId' })
              .then(chainId => {
                setWallet({
                  isConnected: true,
                  address: accounts[0],
                  chainId: parseInt(chainId, 16),
                  error: null
                });
              });
          }
        })
        .catch(console.error);

      // Cleanup
      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  return (
    <MetaMaskContext.Provider
      value={{
        ...wallet,
        connectWallet,
        disconnectWallet,
        shortenAddress,
        isMetaMaskInstalled: isMetaMaskInstalled(),
        isSupportedNetwork: isSupportedNetwork(wallet.chainId)
      }}
    >
      {children}
    </MetaMaskContext.Provider>
  );
};