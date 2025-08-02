import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from 'dotenv';
dotenv.config();

const DEPLOYER = process.env.DEPLOYER_PRIVATE_KEY!;


const config: HardhatUserConfig = {
  defaultNetwork: "hardhat",
  networks: {
    hardhat: {
      chainId: 8453,
      forking: {
        url: "https://base.llamarpc.com"
      }
    },
    base: {
      chainId: 8453,
      url: "https://base.llamarpc.com",
      accounts: [DEPLOYER],
      gasMultiplier: 1.5
    },
    ethereum: {
      chainId: 1,
      url: "https://rpc.ankr.com/eth",
      accounts: [DEPLOYER],
      gasMultiplier: 1.5
    }
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY!
  },
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 1000000
      },
      viaIR: true
    }
  },
  paths: {
    sources: "./contracts",
  }
};

export default config;
