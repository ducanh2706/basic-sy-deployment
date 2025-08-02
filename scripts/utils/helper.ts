import hre from "hardhat";
import type {SignerWithAddress} from "@nomicfoundation/hardhat-ethers/signers"
import type {BaseContract} from "ethers";
import type { TransparentUpgradeableProxy } from "../../typechain-types";

async function verify(contractAddress: string, constructorParams: any[]) {
    try {
        await hre.run("verify:verify", {
            address: contractAddress,
            constructorArguments: constructorParams
        });
    } catch (error: any) {
        console.log(`[ERROR]: ${error} (If the contract is already verified, you can ignore this error.)\n\n`);
    }
}

export async function deploy<CType extends BaseContract>(deployer: SignerWithAddress, contractName: string, constructorParams: any[]): Promise<CType> {
    console.log(`[START] deploying contract ${contractName}\n\n`);
    const contractFactory = await hre.ethers.getContractFactory(contractName);

    const deployedContract = await contractFactory.connect(deployer).deploy(...constructorParams, {
        gasLimit: 5000000
    });
    await deployedContract.waitForDeployment();

    console.log(`[DEPLOYED] ${contractName} at address ${await deployedContract.getAddress()}\n\n`);

    console.log("[WAITING] 10 seconds before verifying contract...");
    await new Promise(resolve => setTimeout(resolve, 10000));
    console.log(`[VERIFYING] ${contractName}\n\n`);
    await verify(await deployedContract.getAddress(), constructorParams);

    return deployedContract as CType;
}

export async function deployTransparentUpgradableProxy<CType extends BaseContract>(deployer: SignerWithAddress, contractName: string, implAddress: string, proxyAdmin: string, initializeParams: any[]) {
    const factory = await hre.ethers.getContractFactory(contractName);
    
    // Check if the contract has an initialize function
    const hasInit = factory.interface.hasFunction("initialize");
  
    const initializeData = hasInit
        ? factory.interface.encodeFunctionData("initialize", initializeParams)
        : "0x";

    const constructorParams = [
        implAddress,
        proxyAdmin,
        initializeData
    ];

    return await deploy<TransparentUpgradeableProxy>(deployer, "TransparentUpgradeableProxy", constructorParams);
}