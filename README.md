# Basic Pendle Standardized Yield Contract Deployment

Basic example of deploying Proxy Standardized Yield (EIP-5115) contract with Hardhat.

## SET UP

### ENV & PARAMS
```bash
DEPLOYER_PRIVATE_KEY=""
ETHERSCAN_API_KEY=""
```

`scripts/utils/params.ts`
```javascript
export const PARAMS = {
    "proxyAdmin": "",
    "owner": ""
};
```

### Contract & Params preparation

#### SY Contract
`contracts/PendleL2LRTUpgSY.sol`
```solidity
// contracts/core/StandardizedYield/implementations/PendleL2LRTUpgSY.sol

contract PendleL2LRTUpgSY is SYBaseUpgV2 {
    using PMath for int256;

    address public exchangeRateOracle;
    address internal immutable underlyingAssetOnEthAddr;
    uint8 internal immutable underlyingAssetOnEthDecimals;

    constructor(
        address _token,
        address _underlyingAssetOnEthAddr,
        uint8 _underlyingAssetOnEthDecimals
    ) SYBaseUpgV2(_token) {
        underlyingAssetOnEthAddr = _underlyingAssetOnEthAddr;
        underlyingAssetOnEthDecimals = _underlyingAssetOnEthDecimals;
    }

    function initialize(
        string memory _name,
        string memory _symbol,
        address _exchangeRateOracle,
        address _owner
    ) external initializer {
        __SYBaseUpgV2_init(_name, _symbol, _owner);
        exchangeRateOracle = _exchangeRateOracle;
    }

    function setExchangeRateOracle(address newOracle) external onlyOwner {
        exchangeRateOracle = newOracle;
    }

    /*///////////////////////////////////////////////////////////////
                    DEPOSIT/REDEEM USING BASE TOKENS
    //////////////////////////////////////////////////////////////*/

    function _deposit(address, uint256 amountDeposited) internal pure override returns (uint256 /*amountSharesOut*/) {
        return amountDeposited;
    }

    function _redeem(
        address receiver,
        address tokenOut,
        uint256 amountSharesToRedeem
    ) internal override returns (uint256 /*amountTokenOut*/) {
        _transferOut(tokenOut, receiver, amountSharesToRedeem);
        return amountSharesToRedeem;
    }

    /*///////////////////////////////////////////////////////////////
                               EXCHANGE-RATE
    //////////////////////////////////////////////////////////////*/

    function exchangeRate() public view override returns (uint256) {
        return IPExchangeRateOracle(exchangeRateOracle).getExchangeRate();
    }

    /*///////////////////////////////////////////////////////////////
                MISC FUNCTIONS FOR METADATA
    //////////////////////////////////////////////////////////////*/

    function _previewDeposit(
        address,
        uint256 amountTokenToDeposit
    ) internal pure override returns (uint256 /*amountSharesOut*/) {
        return amountTokenToDeposit;
    }

    function _previewRedeem(
        address,
        uint256 amountSharesToRedeem
    ) internal pure override returns (uint256 /*amountTokenOut*/) {
        return amountSharesToRedeem;
    }

    function getTokensIn() public view override returns (address[] memory res) {
        return ArrayLib.create(yieldToken);
    }

    function getTokensOut() public view override returns (address[] memory res) {
        return ArrayLib.create(yieldToken);
    }

    function isValidTokenIn(address token) public view override returns (bool) {
        return token == yieldToken;
    }

    function isValidTokenOut(address token) public view override returns (bool) {
        return token == yieldToken;
    }

    function assetInfo() external view returns (AssetType assetType, address assetAddress, uint8 assetDecimals) {
        return (AssetType.TOKEN, underlyingAssetOnEthAddr, underlyingAssetOnEthDecimals);
    }
}
```

#### Params Preparation
`scripts/deploySY.ts`
```typescript
// SY-rETH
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
```

## Run script
```
npm install
npx hardhat clean
npx hardhat compile
npx hardhat run scripts/main.ts --network <YOUR-NETWORK-NAME>
```