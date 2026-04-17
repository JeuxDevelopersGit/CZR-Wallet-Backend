const bip39 = require('bip39');
const bip32 = require('bip32');
const { derivePath } = require('../utils/bip44');
const { ethers } = require('ethers');
const { Connection, PublicKey } = require('@solana/web3.js');
const { getAssociatedTokenAddress, getAccount } = require('@solana/spl-token');
const axios = require('axios');
const xrpl = require('xrpl');

// In-memory storage for demo; replace with secure storage in production
const walletStore = {};

exports.generateWallet = async (chain) => {
  const mnemonic = bip39.generateMnemonic();
  const seed = await bip39.mnemonicToSeed(mnemonic);
  const node = bip32.fromSeed(seed);
  const path = derivePath(chain);
  const child = node.derivePath(path);
  const privateKey = child.privateKey.toString('hex');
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
  return { privateKey };
};
// get eth balance 
const provider = new ethers.JsonRpcProvider(process.env.ETH_RPC);
exports.getBalance = async (chain, address) => {
    switch (chain) {
        case 'ETH':
            const balance = await provider.getBalance(address);
            return ethers.formatEther(balance);

        default:
            throw new Error('Unsupported chain for now');
    }
};
exports.getTokenBalance = async (chain, address, tokenAddress) => {
    if (chain === 'ETH') {
        const abi = [
            "function balanceOf(address owner) view returns (uint256)",
            "function decimals() view returns (uint8)"
        ];

        const contract = new ethers.Contract(tokenAddress, abi, provider);

        const [balance, decimals] = await Promise.all([
            contract.balanceOf(address),
            contract.decimals()
        ]);

        return Number(balance) / (10 ** decimals);
    }

    throw new Error('Unsupported chain');
};

// get Solana balance
const solConnection = new Connection(process.env.SOL_RPC);
exports.getBalance = async (chain, address) => {
    if (chain === 'SOL') {
        const pubKey = new PublicKey(address);
        const balance = await solConnection.getBalance(pubKey);
        return balance / 1e9;
    }
};
exports.getTokenBalance = async (chain, address, tokenAddress) => {
    if (chain === 'SOL') {
        const owner = new PublicKey(address);
        const mint = new PublicKey(tokenAddress);
        const ata = await getAssociatedTokenAddress(mint, owner);
        const account = await getAccount(solConnection, ata);
        return Number(account.amount);
    }
};

// get BTC Balance
exports.getBalance = async (chain, address) => {
    if (chain === 'BTC') {
        const res = await axios.get(`https://blockchain.info/q/addressbalance/${address}`);
        return res.data / 1e8;
    }
};

// get XRP Balance
exports.getBalance = async (chain, address) => {
    if (chain === 'XRP') {
        const client = new xrpl.Client(process.env.XRP_RPC);
        await client.connect();

        const response = await client.request({
            command: "account_info",
            account: address,
            ledger_index: "validated"
        });

        await client.disconnect();

        return response.result.account_data.Balance / 1e6;
    }
};