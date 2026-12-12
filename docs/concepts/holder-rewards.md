# Holder rewards

A creator can send part or all of the creator side of the trading fee to the token's holders. The rewards are paid
in WHYPE by the token contract itself.

## How they accrue

- **Streamed over an hour.** Each fee is added to a stream that pays out evenly over the next hour, pro rata to
  balance and time held.
- **Nothing for a moment's holding.** Tokens held for an instant, flash-borrowed ones included, earn nothing.
- **Every route counts.** Trades through any router, aggregator or multi-hop path credit holders the same way. So do
  curve trades.
- **Paused when nobody holds.** If eligible supply drops below 0.0001% of the total while a stream runs, the stream
  pauses. When someone holds again, the unstreamed rest resumes over the time it had left. Nothing is lost, and
  nothing is paid for the paused time.

## Who is eligible

- **Never eligible:** pool reserves (the PoolManager), the PositionManager, the factory, the vesting vault, the LP
  locker, the hook and the dead address. The list is fixed when the token is deployed.
- **Everyone else is eligible, contracts included.** Some contracts never claim: other DEX pools, bridges, exchange
  wallets. Their share stays in the token contract and is not redistributed. So in practice claiming holders receive
  somewhat less than the full holder share when such contracts hold the token.

## When the holder share goes to the creator wallet

| Case | Why |
|---|---|
| The launch has no holder share | Rewards are off |
| Eligible supply is under 0.0001% of the total at the time of the trade | Right after launch almost everything sits in the pool. Streaming to a few tokens would hand them the whole share |

The creator buy is always such a trade, so its holder share goes to the creator wallet.

## Claiming

- **On mopsy.family:** the token page and your portfolio show what you can claim.
- **On chain:** `claimable(holder)` on the token shows the amount, and `claimRewards()` pays the caller all of it.
- **Automatic payouts:** anyone can push rewards to holders with `payout(holders, minAmount)`. An optional keeper
  can do this automatically.

The amount grows every second while a stream runs. A claim pays what has streamed so far; the rest keeps streaming.

## See also

- [Fees](fees.md)
- The full rules and their risks: [REWARDS.md in the core repository](https://github.com/mopsyfamily/mopsy-fairlaunch/blob/main/docs/REWARDS.md)
