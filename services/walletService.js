const bip39 = require('bip39');
const bip32 = require('bip32');
const { derivePath } = require('../utils/bip44');

// In-memory storage for demo; replace with secure storage in production
const walletStore = {};

exports.generateWallet = async (chain) => {
  const mnemonic = bip39.generateMnemonic();
  const seed = await bip39.mnemonicToSeed(mnemonic);
  const node = bip32.fromSeed(seed);
  const path = derivePath(chain);
  const child = node.derivePath(path);
  
  const privateKey = child.privateKey.toString('hex');

  // For demo, store mnemonic (seed phrase) in memory
  walletStore[privateKey] = { mnemonic, chain };

  return { seedPhrase: mnemonic, privateKey };
};

exports.importWallet = async (chain, seedPhrase) => {
  const seed = await bip39.mnemonicToSeed(seedPhrase);
  const node = bip32.fromSeed(seed);
  const path = derivePath(chain);
  const child = node.derivePath(path);
  const privateKey = child.privateKey.toString('hex');

  return { privateKey, seedPhrase };
};

exports.importWalletWithPrivateKey = async (chain, privateKey) => {
  // For demo purposes, just return the private key
  return { privateKey };
};