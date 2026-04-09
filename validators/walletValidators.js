exports.validateSeed = (seedPhrase) => {
  if (!seedPhrase)
    throw new Error("Seed phrase required");
};

exports.validatePrivateKey = (key) => {
  if (!key)
    throw new Error("Private key required");
};