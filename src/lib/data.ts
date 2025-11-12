export const syllabus = `
Unit 1: Introduction to Cryptocurrency
- History of digital money
- Basics of cryptography (hash functions, public-key cryptography)
- Introduction to Bitcoin: How it works
- Wallets, transactions, and the blockchain

Unit 2: Blockchain Technology
- Distributed ledger technology
- Consensus mechanisms (Proof of Work, Proof of Stake)
- Smart contracts and decentralized applications (DApps)
- Ethereum and its ecosystem

Unit 3: Cryptocurrency Markets
- Major cryptocurrencies (Bitcoin, Ethereum, etc.)
- Altcoins and tokens
- Cryptocurrency exchanges and trading
- Initial Coin Offerings (ICOs) and token sales

Unit 4: Security and Regulation
- Common security threats and best practices
- Wallet security
- Regulatory landscape and legal considerations
- Anonymity and privacy in cryptocurrencies

Unit 5: The Future of Blockchain
- Scalability solutions (e.g., Lightning Network)
- Interoperability between blockchains
- Decentralized Finance (DeFi)
- Non-Fungible Tokens (NFTs)
- Web3 and the decentralized internet
`;

export type Student = {
  id: number;
  name: string;
  avatar: string;
  points: number;
};

export const leaderboardData: Student[] = [
  { id: 1, name: 'Alex Johnson', avatar: 'https://picsum.photos/seed/101/100/100', points: 1250 },
  { id: 2, name: 'Maria Garcia', avatar: 'https://picsum.photos/seed/102/100/100', points: 1180 },
  { id: 3, name: 'Chen Wei', avatar: 'https://picsum.photos/seed/103/100/100', points: 1100 },
  { id: 4, name: 'Samira Khan', avatar: 'https://picsum.photos/seed/104/100/100', points: 1050 },
  { id: 5, name: 'David Miller', avatar: 'https://picsum.photos/seed/105/100/100', points: 980 },
  { id: 6, name: 'Yuki Tanaka', avatar: 'https://picsum.photos/seed/106/100/100', points: 920 },
  { id: 7, name: 'Amara Okoro', avatar: 'https://picsum.photos/seed/107/100/100', points: 880 },
  { id: 8, name: 'Ben Carter', avatar: 'https://picsum.photos/seed/108/100/100', points: 810 },
];
