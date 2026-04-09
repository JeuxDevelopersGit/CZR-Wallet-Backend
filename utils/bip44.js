const derivePath = (chain) => {
  switch (chain.toUpperCase()) {
    case 'BTC':
      return "m/44'/0'/0'/0/0";
    case 'ETH':
      return "m/44'/60'/0'/0/0";
    case 'SOL':
      return "m/44'/501'/0'/0'";
    case 'XRP':
      return "m/44'/144'/0'/0/0";
    default:
      throw new Error(`Unsupported chain: ${chain}`);
  }
};

module.exports = { derivePath };