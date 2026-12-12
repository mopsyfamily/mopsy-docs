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

## The Locker

TokenLocker [`0x4189914ddb43e4C8377742aBF400ff7F2818C321`](https://elysium.kinetiq.xyz/address/0x4189914ddb43e4C8377742aBF400ff7F2818C321) is a separate, standalone contract for locking tokens
outside a launch. The launch-time lock above keeps using VestingVault.

- **Any ERC-20,** MOPSY launch tokens included, before or after a launch, by anyone holding it.
- **Token lock or linear vesting.** A token lock releases everything at its unlock date. Linear vesting releases
  gradually from start to end, with an optional cliff before which nothing is claimable.
- **Any beneficiary.** The creator picks who can claim, and it can't be changed afterwards.
- **Up to 1,460 days.** No lock or vesting may end more than 4 years after it is created.
- **One contract per lock.** Each lock is its own minimal-proxy clone (EIP-1167) of TokenLock
  [`0xBfCF095aad821AFdD390a245e1da07a6E034211C`](https://elysium.kinetiq.xyz/address/0xBfCF095aad821AFdD390a245e1da07a6E034211C), so locks never share a balance.
- **Ownerless and free.** No owner, admin, setter or fee: only network gas. Nobody, MOPSY included, can withdraw a
  lock early, shorten it or redirect it.
- **Principal leaves only by claim.** The locked token moves out only through the beneficiary's `claim()`, and only
  what has vested.
- **Rewards and stray tokens go to the beneficiary.** A locked MOPSY token keeps earning WHYPE holder rewards;
  `claimRewards()` collects them for the beneficiary. `sweep(asset)` forwards any other token sent to the lock.
  Neither can touch the locked token.
- **Fee-on-transfer tokens** are recorded at the amount that actually arrives. **Rebasing tokens** vest whatever the
  lock holds: if the balance rebases, the total changes with it.

### Lock in the launch transaction

A wallet that can batch calls (EIP-5792 or EIP-7702) can launch and lock in one step: `launch` on the factory, then
`approve` the token address the launch will create, then `lockTokens` on the locker. The token address is predictable
because the factory deploys each token at its next contract address. If another launch lands first, the prediction
is wrong and the whole batch reverts, so nothing is half done. The launch's own lock option keeps using VestingVault.

## See also

- [Launch a token](../creators/launch-a-token.md)
- [Fees: the creator buy's fees](fees.md#the-creator-buys-fees)
