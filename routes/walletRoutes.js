const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');

router.post('/create-wallet', walletController.createWallet);
router.post('/import-wallet', walletController.importWallet);
router.post('/import-account', walletController.importAccount);
router.get('/balance/:chain/:address', walletController.getBalance);
router.get('/token-balance/:chain/:address/:tokenAddress', walletController.getTokenBalance);

module.exports = router;