import type {SignerWithAddress} from "@nomicfoundation/hardhat-ethers/signers"
import {IStandardizedYield, PendleL2LRTUpgSY, TransparentUpgradeableProxy} from "../typechain-types"
import {deploy, deployTransparentUpgradableProxy} from "./utils/helper";
import {PARAMS} from "./utils/params";

const SY_NAME = "PendleL2LRTUpgSY";
const constructorParams = [
    "0xB6fe221Fe9EeF5aBa221c348bA20A1Bf5e73624c", // Rocket Pool ETH (rETH)
    "0x0000000000000000000000000000000000000000",
    18
];

const initializeParams = [
    "SY Rocket Pool ETH",
    "SY-rETH",
    "0xd8DaA686DE90bF52225628E238B7B392FA1c4744",
    PARAMS.owner
];

export async function deploySY(deployer: SignerWithAddress) {
    const proxyAdmin = PARAMS.proxyAdmin;
    if (proxyAdmin === "") {
        throw new Error("Proxy Admin address is not set in PARAMS. Please set / deploy the Proxy Admin contract first.");
    }

    // Deploy SY Implementation
    console.log("[DEPLOYING] Start deploying SY Implementation Contract\n\n");
    const sy = await deploy<PendleL2LRTUpgSY>(deployer, SY_NAME, constructorParams);
    
    // Deploy Transparent Upgradeadble Proxy
    console.log("[DEPLOYING] Start deploying Proxy SY Contract\n\n");
    const proxy = await deployTransparentUpgradableProxy<PendleL2LRTUpgSY>(
        deployer,
        SY_NAME,
        await sy.getAddress(),
        proxyAdmin,
        initializeParams
    );

    return proxy as unknown as IStandardizedYield;
}

