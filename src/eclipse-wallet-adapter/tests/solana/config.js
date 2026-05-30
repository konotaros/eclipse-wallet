const { SOLANA } = require('../../constants/platforms');

const MNEMONIC = process.env.TEST_MNEMONIC || 'test test test test test test test test test test test junk';
const PUBLIC_KEY = process.env.TEST_PUBLIC_KEY || '';
const PRIVATE_KEY = process.env.TEST_PRIVATE_KEY || '';
const TOKEN_ADDRESS = 'Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr';
const NFT_ADDRESS = 'HBcZBEESoDJkwNkvciNMzyuZ2UrE5Q6RSH6mpqTAsHvV';

const NETWORK_DEVNET = {
  id: 'solana-devnet',
  blockchain: SOLANA,
  environment: 'devnet',
  name: 'Solana Devnet',
  icon: 'https://assets-cdn.trustwallet.com/blockchains/solana/info/logo.png',
  config: {
    nodeUrl: `https://api.devnet.solana.com`,
  },
};

const NETWORK_MAINNET = {
  id: 'solana-mainnet',
  blockchain: SOLANA,
  environment: 'mainnet',
  name: 'Solana main',
  icon: 'https://assets-cdn.trustwallet.com/blockchains/solana/info/logo.png',
  config: {
    nodeUrl: `https://api.mainnet-beta.solana.com`,
  },
};

module.exports = {
  MNEMONIC,
  PUBLIC_KEY,
  PRIVATE_KEY,
  TOKEN_ADDRESS,
  NETWORK_DEVNET,
  NETWORK_MAINNET,
  NFT_ADDRESS,
};
