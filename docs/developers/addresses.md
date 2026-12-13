# Addresses

Elysium mainnet, chain id 99901. RPC `https://rpc.elysium.kinetiq.xyz`, explorer https://elysium.kinetiq.xyz.
CI checks every address on this page against the chain.

## MOPSY V2

| Contract | Address | Created in block |
|---|---|---|
| FairLaunchFactory | [`0xfB8DE533F6cc442803ff9C37187fc03cB15e07FF`](https://elysium.kinetiq.xyz/address/0xfB8DE533F6cc442803ff9C37187fc03cB15e07FF) | 18,384,266 |
| BondingCurve | [`0x82Dfaf0230C7519cC3E956A77B1E43a252F35Af6`](https://elysium.kinetiq.xyz/address/0x82Dfaf0230C7519cC3E956A77B1E43a252F35Af6) | 18,384,266 |
| FairLaunchHook | [`0x957ce558D0A73CfbbDF928f1f75EFA45b303a0Cc`](https://elysium.kinetiq.xyz/address/0x957ce558D0A73CfbbDF928f1f75EFA45b303a0Cc) | 18,384,260 |
| ProtocolLPLocker | [`0x7f2a563Cfc263EFC5e8dF416F4782544E5445231`](https://elysium.kinetiq.xyz/address/0x7f2a563Cfc263EFC5e8dF416F4782544E5445231) | 18,384,266 |
| VestingVault | [`0x8B13421b6312C43Ba018fddFc3f0e779CA5Fc751`](https://elysium.kinetiq.xyz/address/0x8B13421b6312C43Ba018fddFc3f0e779CA5Fc751) | 18,384,266 |
| SocialFeeVault | [`0x501DF02868F7264c6f7Bd15c3BDBdd3ed64dB7F7`](https://elysium.kinetiq.xyz/address/0x501DF02868F7264c6f7Bd15c3BDBdd3ed64dB7F7) | 18,384,255 |
| ProtocolFeeVault | [`0x2c354090d175b35871d32545E629306D95240E7b`](https://elysium.kinetiq.xyz/address/0x2c354090d175b35871d32545E629306D95240E7b) | 15,923,179 |
| TokenLocker | [`0x4189914ddb43e4C8377742aBF400ff7F2818C321`](https://elysium.kinetiq.xyz/address/0x4189914ddb43e4C8377742aBF400ff7F2818C321) | 23,535,503 |
| TokenLock | [`0xBfCF095aad821AFdD390a245e1da07a6E034211C`](https://elysium.kinetiq.xyz/address/0xBfCF095aad821AFdD390a245e1da07a6E034211C) | 23,535,503 |

The first launch is in block 19,216,147.

TokenLocker is the standalone [token locker](../concepts/token-locks.md#the-locker). TokenLock is the implementation
every lock is a clone of; each lock's own address comes from its `LockCreated` event.

## MOPSY V3

Not deployed. [MOPSY pairs](../concepts/mopsy-pairs.md) have no addresses yet; they will be listed here once deployed.

## Roles

| Role | Address |
|---|---|
| Owner Safe | `0x13734839c1EBbBe483cF725328517C3613260218` |
| Guardian (Treasury Safe) | `0xe6F196fB4f618eB9F951c9E60Edf8662c2Ead843` |

## Quote asset and Uniswap v4

| | Address |
|---|---|
| WHYPE | `0xbA876237B0F021A6c6D852d6c26E107997cC5E81` |
| PoolManager | `0xE2e105d3F7209A9DA11f83cCf3E7398a753823F1` |
| PositionManager | `0x1d1C51b9d07fD27d36412A2b66CC23D19Eb3E518` |
| StateView | `0x27eD73aE0652fdCf71d6793412A7525f32bE9dfE` |
| V4Quoter | `0x379F556c5a748BD7Cc9baF0F7A344094Ac1814f5` |
| Universal Router 2.2.0 | `0x1B341FDD55d56F8E08409A2C25DDFad93Eb03C1a` |
| Permit2 | `0x000000000022D473030F116dDEE9F6B43aC78BA3` |

ABIs, every event topic and a machine-readable copy of this page are in
[mopsy-integrations](https://github.com/mopsyfamily/mopsy-integrations).
