# Creator buy and token locks

## The creator buy

A creator can buy their own token in the launch transaction, in either mode, by sending HYPE with it:

- **Same terms as anyone.** It pays the same price and fees as any buyer at that moment. For a Direct launch it is a
  swap in the new pool; for a bonding launch, a buy on the curve.
- **Capped.** It can take at most 10% of the supply. A larger buy reverts the whole launch (`BuyTooLarge`).
- **Slippage-checked.** The launch reverts unless the buy returns at least the creator's minimum.
- **First, but not early.** Nobody can trade before it, because the pool or curve exists only inside the launch
  transaction until it lands.

## Locks

Any share of the creator buy, up to all of it, can be locked in [VestingVault](../developers/addresses.md):

- **Duration:** 1 day to 4 years (1,460 days).
- **All at once.** Nothing unlocks before the end date, and everything unlocks at it.
- **Beneficiary:** the wallet that sent the launch. It can't be changed.
- **Write-once.** The vault has no early exit, owner or setter. Nobody, MOPSY included, can shorten, extend or
  redirect a lock.
- **Release:** after the end date, anyone can call `release(id)`, and the tokens always go to the beneficiary.
- **No rewards while locked.** The vault is excluded from holder rewards. Released tokens earn like anyone's from
  then on.

There is no lock without a creator buy, no lock over 100% of it, and no duration outside the limits (`BadLock`).

## Seeing locks

- **On a token page:** mopsy.family shows the creator buy, the locked amount and the unlock date.
- **Your own locks:** Portfolio → My locks lists each lock with a countdown, and releases it once it expires.
- **On chain:** `getLaunch(id)` gives `lockedTokens`, `lockScheduleId` and `lockUntil`. `VestingVault.getSchedule(id)`
  and `releasable(id)` give the lock itself. The `InitialBuy` and `ScheduleCreated` events record both.

## See also

- [Launch a token](../creators/launch-a-token.md)
- [Fees: the creator buy's fees](fees.md#the-creator-buys-fees)
