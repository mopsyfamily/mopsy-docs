# Trading MOPSY tokens

Every MOPSY token trades in one place at a time:

- **On its bonding curve**, if it is a bonding launch that hasn't graduated yet.
- **In its Uniswap v4 pool**, after graduation, and from the first block for a Direct launch.

mopsy.family's token page picks the right one for you. You can trade with native HYPE or WHYPE; sells can pay out
either.

## What you pay

| Where | Trading fee | Pool fee |
|---|---|---|
| Bonding curve | The token's tier for your side: 1%, 2%, 3% or 5% | None |
| Uniswap v4 pool | The token's tier | 1% |

The token page shows both tiers. The token itself has no transfer tax, so a wallet sending it to another pays
nothing. Details: [fees](../concepts/fees.md).

## On the curve

- **Price moves with every trade.** The curve is constant-product: each buy raises the price, each sell lowers it.
- **Progress** is the share of the curve's sellable tokens already sold. At 100% the token graduates.
- **The graduating buy** takes exactly the tokens left. Whatever it doesn't spend comes back in the same transaction.
  The same transaction opens the pool, at the curve's last price.
- **Graduation pending.** If the pool step fails, the curve pauses and anyone can finish it with
  `graduate(token)`. Nothing is lost meanwhile.

## In the pool

Pool trades go through Uniswap's Universal Router. Buying with native HYPE needs no approval. Selling the token, or
paying in WHYPE, needs a one-time approval through Permit2 first; the token page walks you through the steps.

A Direct launch's pool starts with tokens only. Its WHYPE comes from buyers, so early on, a sell larger than the WHYPE
in the pool can't fill and reverts.

## Slippage and deadlines

Every trade carries a minimum output and a deadline, both checked on chain. If the price moves past your slippage
setting before the trade lands, it reverts and you keep your funds, less gas.

## Holder rewards

If the token's creator sends fees to holders, you earn WHYPE while you hold, streamed over the hour after each trade.
The token page and your portfolio show what you can claim. See [holder rewards](../concepts/holder-rewards.md).

## Before you buy

- **Check the creator's terms.** The token page shows the fee tiers, where the fees go, the creator buy and any lock,
  and the links the creator wrote at launch.
- **Links aren't endorsements.** The links are whatever the creator wrote. A link to a project or a social account
  doesn't mean its owner is involved.
- **Liquidity can't be pulled.** The launch liquidity is locked forever, but tokens held outside the pool, the
  creator's included, can be sold at any time unless they are locked.

## See also

- [Launch mechanics](../concepts/launch-mechanics.md)
- [MOPSY on mopsy.family](https://mopsy.family)
