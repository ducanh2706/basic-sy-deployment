import hre from "hardhat";
import { deploySY } from "./deploySY"; 
async function main() {
    console.log("[START] Deploying Standardized Yield (SY) contract...\n\n");

    const [deployer] = await hre.ethers.getSigners();
    console.log(`[DEPLOYER] Using deployer address: ${deployer.address}\n\n`);
    const sy = await deploySY(deployer);

    console.log(`[DEPLOYED SUCCESS] SY contract at address: ${await sy.getAddress()}\n\n`);
}


main().catch((error) => {
    console.log(error);
    process.exitCode = 1;
})