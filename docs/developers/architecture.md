# Contract architecture

MOPSY V2 is seven contracts on Elysium, plus one token contract per launch. None is upgradeable. All are
source-verified on the [Elysium explorer](https://elysium.kinetiq.xyz); addresses are in [addresses](addresses.md).

```mermaid
flowchart LR
    C([Creator]) -->|launch / launchBonding| F[FairLaunchFactory]
    F -->|deploys| T[LaunchToken]
    F -->|Direct: opens pool| P[(Uniswap v4 pool)]
    F -->|Bonding: opens curve| B[BondingCurve]
    B -->|graduation| F
    P --- H[FairLaunchHook]
    B -->|curve fees| H
    F -->|LP position| L[ProtocolLPLocker]
    F -->|creator lock| V[VestingVault]
    H -->|holder share| T
    H -->|GitHub share| S[SocialFeeVault]
    H -->|0.4%| PF[ProtocolFeeVault]
```

## The contracts

| Contract | Role |
|---|---|
| **FairLaunchFactory** | The launch registry. Deploys each token, opens its pool or curve, makes the creator buy and lock, and opens the pool at graduation. `launchIdOf(token)` and `getLaunch(id)` describe every launch |
| **LaunchToken** | One per launch. Fixed-supply ERC-20 with built-in holder rewards. No mint, transfer tax, pause or blacklist |
| **FairLaunchHook** | The Uniswap v4 hook on every MOPSY pool. Charges the trading fee on pool swaps and books curve fees the same way, then splits them: protocol, creator wallet, holders, recipient |
| **BondingCurve** | Holds every bonding launch's supply and quote until graduation. Buys, sells and quotes |
| **ProtocolLPLocker** | Owns every launch's LP position, forever. Its collector can collect the pool fee to its fee recipient |
| **VestingVault** | Creator token locks: write-once, releasable only at expiry, only to the beneficiary |
| **TokenLocker** | Standalone locks and linear vesting for any ERC-20: ownerless, no fees, one clone per lock. See [token locks](../concepts/token-locks.md#the-locker) |
| **SocialFeeVault** | Fees owed to GitHub accounts, paid out on claims authorized after a GitHub sign-in |
| **ProtocolFeeVault** | Receives the protocol's 0.4% and can forward it only to the protocol treasury |

MOPSY V3, a separate factory and hook for TOKEN/MOPSY pools, is not deployed yet. See [MOPSY pairs](../concepts/mopsy-pairs.md).

MOPSY builds on Uniswap v4 as deployed on Elysium: PoolManager, PositionManager, Universal Router, V4Quoter and
Permit2. Every pool has the key `(token, WHYPE, fee 10000, tickSpacing 200, hooks = FairLaunchHook)`.

## Who can do what

| Role | Holder | Can | Can't |
|---|---|---|---|
| Owner | The Owner Safe, a multisig | Set the bonding reference (within its bounds and cooldown); allow quote assets; replace the locker's collector and fee recipient; propose a new social attester; pause social claims | Touch launch liquidity, locks, balances owed or fee splits; change fees of existing launches; upgrade anything; renounce ownership |
| Guardian | The Treasury Safe, a multisig | Pause and resume social claims; cancel a proposed attester; hand on its role | Move any balance |
| Collector | A protocol wallet | Collect pool fees to the locker's fee recipient | Move liquidity |
| Attester | A server key | Sign claim authorizations, after the account owner signs in with GitHub on mopsy.family | Move funds itself; pay a wallet other than the one sending the claim; exceed the vault's outflow limit |
| Anyone | | Launch; trade; `distribute` fees; sweep protocol fees; release expired locks; finish a pending graduation; push holder rewards | |

Owner actions on the bonding reference are bounded on chain: 0.01 to 1,000,000 WHYPE, at most 2× per change, at least
24 hours apart. A creator's `launchBonding` also reverts if the reference moved outside the range the creator signed.

## What is immutable

- A launch's supply, fee tiers, fee split, recipients and lock are fixed when it lands.
- Each LaunchToken's reward-exclusion list is fixed at deployment.
- No contract has a proxy or an upgrade path.

## Security

The contracts have extensive Foundry tests: unit, fuzz, invariant and fork tests against Elysium mainnet. They have
had internal reviews. They have not had an external audit. Known limits and the disclosure process are in
[SECURITY.md in the core repository](https://github.com/mopsyfamily/mopsy-fairlaunch/blob/main/SECURITY.md).

## Source

[mopsy-fairlaunch](https://github.com/mopsyfamily/mopsy-fairlaunch) holds the contracts, their tests, the deployment
scripts and the deployment record. `script/Verify.s.sol` checks a live deployment's bytecode, wiring and ownership
without sending anything.
