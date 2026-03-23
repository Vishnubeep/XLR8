import { network } from "hardhat";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  const privateKey = process.env.PRIVATE_KEY || "";

  if (!/^0x[a-fA-F0-9]{64}$/.test(privateKey)) {
    throw new Error("PRIVATE_KEY in .env must be a 0x-prefixed 64-byte hex string");
  }

  const { ethers } = await network.connect("shardeumTestnet");
  const campusCoinFactory = await ethers.deployContract("CampusCoinFactory");
  await campusCoinFactory.waitForDeployment();

  console.log("CampusCoinFactory deployed to:", await campusCoinFactory.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
