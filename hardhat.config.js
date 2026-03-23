import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import dotenv from "dotenv";
import { defineConfig } from "hardhat/config";

dotenv.config();

const { PRIVATE_KEY } = process.env;
const isValidPrivateKey = /^0x[a-fA-F0-9]{64}$/.test(PRIVATE_KEY || "");

export default defineConfig({
  plugins: [hardhatEthers],
  solidity: "0.8.24",
  paths: {
    sources: "./contracts",
    scripts: "./scripts",
  },
  networks: {
    shardeumTestnet: {
      type: "http",
      chainType: "l1",
      url: "https://api-mezame.shardeum.org",
      chainId: 8119,
      accounts: isValidPrivateKey ? [PRIVATE_KEY] : [],
    },
  },
});
