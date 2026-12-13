<p align="center">
  <a href="https://mopsy.family"><img src="assets/banner.png" width="100%" alt="MOPSY Docs: how the MOPSY launchpad on Elysium works"></a>
</p>

<p align="center">
  <a href="https://mopsy.family"><b>mopsy.family</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/mopsyfamily/mopsy-fairlaunch">Contracts</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/mopsyfamily/mopsy-sdk">SDK</a>
  &nbsp;·&nbsp;
  <a href="https://x.com/mopsyfamily">X</a>
  &nbsp;·&nbsp;
  <a href="https://t.me/mopsyfamily">Telegram</a>
</p>

<p align="center">
  <a href="https://github.com/mopsyfamily/mopsy-docs/actions/workflows/ci.yml"><img alt="Facts checked on chain" src="https://img.shields.io/github/actions/workflow/status/mopsyfamily/mopsy-docs/ci.yml?branch=main&style=flat-square&label=facts%20checked%20on%20chain&labelColor=111113&color=3b3f46"></a>
  <img alt="Elysium chain 99901" src="https://img.shields.io/badge/Elysium-chain%2099901-3b3f46?style=flat-square&labelColor=111113">
</p>

How MOPSY works: the token launchpad on Elysium at [mopsy.family](https://mopsy.family). This covers launching,
trading, fees, liquidity, locks, holder rewards and the contracts behind them.

## Start here

| I want to | Read |
|---|---|
| Launch a token | [Launch a token](docs/creators/launch-a-token.md) |
| Trade MOPSY tokens | [Trading](docs/traders/trading.md) |
| Build on MOPSY | [Build on MOPSY](docs/developers/integrate.md) |

## How it works

| Topic | |
|---|---|
| [Launch mechanics](docs/concepts/launch-mechanics.md) | Direct and bonding-curve launches, graduation, launch metadata |
| [Fees](docs/concepts/fees.md) | The trading fee, the pool fee, the creator side and its destinations |
| [Liquidity](docs/concepts/liquidity.md) | The permanently locked LP position, and what the locker can and can't do |
| [Creator buy and token locks](docs/concepts/token-locks.md) | Buying at launch, the 10% cap, locks from 1 day to 4 years |
| [Holder rewards](docs/concepts/holder-rewards.md) | WHYPE streamed to holders, who is eligible, claiming |
| [Social fee recipients](docs/concepts/social-fees.md) | Paying fees to a GitHub account, and how it claims them |
| [MOPSY pairs (V3)](docs/concepts/mopsy-pairs.md) | TOKEN/MOPSY launches: not deployed yet. Design, fees and risks |

## Developers

| | |
|---|---|
| [Contract architecture](docs/developers/architecture.md) | The seven contracts, roles and their limits, what is immutable |
| [Addresses](docs/developers/addresses.md) | Every contract, role, and Uniswap v4 address on Elysium |
| [Build on MOPSY](docs/developers/integrate.md) | The SDK, the indexer, the integration guides, and the five calls to know |

## Kept true by CI

CI reads every protocol figure these pages state from the contracts on Elysium mainnet. That covers the
creator-buy cap, lock limits, the bonding supply, reference bounds and expiry, pool parameters, the protocol fee,
graduation gas, the reward stream and the social vault's limits. It also checks that each page still states them.
CI also checks that every address on the addresses page has code from its stated block, that the roles hold their
roles, and that every link and heading anchor resolves. The checks use Node and plain JSON-RPC, with no dependencies.

```sh
npm test            # links, anchors, addresses, the curve's figures
npm run test:facts  # every stated figure, read from mainnet
```

## MOPSY repositories

| Repository | |
|---|---|
| [mopsy-fairlaunch](https://github.com/mopsyfamily/mopsy-fairlaunch) | Contracts, the mopsy.family app, keeper |
| [mopsy-sdk](https://github.com/mopsyfamily/mopsy-sdk) | TypeScript SDK |
| [mopsy-indexer](https://github.com/mopsyfamily/mopsy-indexer) | Event indexer with SQLite and a small HTTP API |
| [mopsy-integrations](https://github.com/mopsyfamily/mopsy-integrations) | ABIs, addresses, events and guides for integrators |
| **mopsy-docs** | This documentation |

## License

No license has been chosen yet, so all rights are reserved for now.
