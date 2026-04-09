const walletService = require('../services/walletService');

exports.createWallet = async (req, res) => {
    try {
        const chains = ['BTC', 'ETH', 'SOL', 'XRP'];
        const wallets = {};

        for (const chain of chains) {
            const wallet = await walletService.generateWallet(chain);
            wallets[chain] = wallet;
        }

        res.json({ wallets });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.importAccount = async (req, res) => {
    const { privateKey } = req.body;
    const chains = ['BTC', 'ETH', 'SOL', 'XRP'];
    const importedWallets = {};

    try {
        for (const chain of chains) {
            let wallet;
            wallet = await walletService.importWalletWithPrivateKey(chain, privateKey);
            importedWallets[chain] = wallet;
        }
        res.json({ wallets: importedWallets });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.importWallet = async (req, res) => {
    const { seedPhrase } = req.body;
    const chains = ['BTC', 'ETH', 'SOL', 'XRP'];
    const importedWallets = {};

    try {
        for (const chain of chains) {
            let wallet;
            wallet = await walletService.importWallet(chain, seedPhrase);
            importedWallets[chain] = wallet;
        }
        res.json({ wallets: importedWallets });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};