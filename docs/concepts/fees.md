# Fees

Launching on MOPSY costs nothing but network gas. Two fees apply to trades.

| Fee | Rate | Charged on | Paid in | Goes to |
|---|---|---|---|---|
| **Trading fee** | The launch's tier, set separately for buys and sells: 1%, 2%, 3% or 5% | Curve trades and pool swaps | WHYPE | 0.4% of the trade to the protocol; the rest is the creator side, split as below |
| **Pool fee** | 1%, the Uniswap v4 LP fee | Pool swaps only | HYPE on buys, the token on sells | The locked LP position, collected as protocol revenue |

The token itself has no transfer tax.

## What a trader pays

On the curve, a trader pays only the trading fee. In the pool, the two fees compound: the trading fee comes off
first, then the pool fee off what is left. Before price impact, that is `1 − (1 − tier) × (1 − 1%)`:

| Tier | Curve | Pool |
|---|---|---|
| 1% | 1% | 1.99% |
| 2% | 2% | 2.98% |
| 3% | 3% | 3.97% |
| 5% | 5% | 5.95% |

The trading fee is always taken in WHYPE: from what goes in on a buy, and from what comes out on a sell. It is
charged only on amounts that actually trade. A graduating buy's refund pays no fee.

## The creator side

Of each trade, 0.4% goes to the protocol whatever the tier. The rest, 0.6%, 1.6%, 2.6% or 4.6% of the trade, is the
creator side. At launch the creator sends it to one destination, or splits it between two:

| Destination | |
|---|---|
| **Creator wallet** | The launch's fee recipient |
| **Holder rewards** | Streamed to the token's holders, in WHYPE ([holder rewards](holder-rewards.md)) |
| **One recipient** | A wallet, or a GitHub account paid through the social fee vault ([social fees](social-fees.md)) |

The rules:
- One destination at 100%, or two with any split. Never all three.
- Nothing is left unallocated, and the split can't change after launch.
- The recipient wallet can't be the creator wallet.
- If a launch's holder share can't be paid, because almost no supply is held outside the pool, that part goes to
  the creator wallet.

Fees build up in the hook and are paid out by `distribute`, which anyone can call. The protocol's part is swept to
`ProtocolFeeVault`, which can forward it only to the protocol treasury.

## The pool fee

The 1% pool fee accrues to the launch's locked LP position. Only the locker's collector can collect it, and only to
the locker's fee recipient. It is protocol revenue, never paid to creators. Curve trades don't pay it; it starts at
graduation.

## The creator buy's fees

A creator buy is charged like any buy. At that moment nobody else holds the token, so any holder share of its fee
goes to the creator wallet. The protocol's 0.4% is always charged.

## See also

- [Holder rewards](holder-rewards.md), [Social fees](social-fees.md), [Liquidity](liquidity.md)
- The exact split, rounding included: [FEES.md in the core repository](https://github.com/mopsyfamily/mopsy-fairlaunch/blob/main/docs/FEES.md)
