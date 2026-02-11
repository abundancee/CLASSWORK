import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const CELOSEPOLIA_URL = process.env.CELOSEPOLIA_URL || "";
const CELOSEPOLIA_PRIVATE_KEY = process.env.PRIVATE_KEY || "";


const config: HardhatUserConfig = {
  solidity: "0.8.28",
    networks: {
    celoSepolia: {
      url: `${CELOSEPOLIA_URL}`,
      accounts: [`${CELOSEPOLIA_PRIVATE_KEY}`],
    },
    
  },
};

export default config;