# Liquidity

Every MOPSY pool's launch liquidity is one Uniswap v4 position, owned by
[ProtocolLPLocker](../developers/addresses.md) from the moment it is minted. Nobody can take it out: not the creator,
not MOPSY.

## What the locker can't do

- **No exit functions.** It has no withdraw, transfer, approve or unlock function, and no upgrade path.
- **No permits.** It has no `isValidSignature`, so no permit can act for it, and no `onERC721Received`, so a position
  sent to it by mistake bounces.
- **Two actions only.** The factory registers each position once, when it is minted. The collector collects the 1%
  pool fee with a zero-liquidity decrease, which can't move principal.
- **The owner's powers.** The Owner Safe can replace the collector and the fee recipient. Nothing else.
  `renounceOwnership` is disabled.

## The position

| | Direct launch | Graduated bonding launch |
|---|---|---|
| Opened | In the launch transaction | In the graduating buy |
| Contents | The whole supply, single-sided at the opening price | The 19.68% of supply left on the curve, and the WHYPE the curve raised |
| Opening price | The creator's valuation | The curve's last price |

A Direct pool starts with tokens only. Its WHYPE side is exactly what buyers have put in, so the WHYPE a seller can
take out is bounded by real buys. Depth grows with trading.

The pool fee the position earns (1% of every pool swap) is protocol revenue: see [fees](fees.md#the-pool-fee).

## Other liquidity

The hook doesn't restrict liquidity. Anyone can add their own position to a MOPSY pool and earn its fees as usual,
and remove it again. Only the launch position is locked.

## See also

- [Launch mechanics](launch-mechanics.md), [Fees](fees.md)
- [Contract architecture](../developers/architecture.md)
