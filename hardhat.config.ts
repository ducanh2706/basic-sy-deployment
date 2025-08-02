import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from 'dotenv';
dotenv.config();

const DEPLOYER = process.env.DEPLOYER_PRIVATE_KEY!;


const config: HardhatUserConfig = {
  defaultNetwork: "hardhat",
  mocha: {
    timeout: 600000 // 10 minutes
  },
  networks: {
    hardhat: {
      chainId: 8453,
      forking: {
        url: "https://base.llamarpc.com"
      },
      accounts: [
        {
          privateKey: DEPLOYER,
          balance: "10000000000000000000000" // 10,000 ETH
        }
      ],
      gas: 30000000,
      blockGasLimit: 30000000,
      allowUnlimitedContractSize: true
    },
    base: {
      chainId: 8453,
      url: "https://base.llamarpc.com",
      accounts: [DEPLOYER],
      gasMultiplier: 1.5,
      gas: 30000000
    },
    ethereum: {
      chainId: 1,
      url: "https://rpc.ankr.com/eth",
      accounts: [DEPLOYER],
      gasMultiplier: 1.5,
      gas: 30000000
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
      viaIR: true,
      evmVersion: "london"
    }
  },
  paths: {
    sources: "./contracts",
  }
};

export default config;
