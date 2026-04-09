const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');

router.post('/create-wallet', walletController.createWallet);
router.post('/import-wallet', walletController.importWallet);
router.post('/import-account', walletController.importAccount);

module.exports = router;