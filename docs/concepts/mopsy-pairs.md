# MOPSY pairs (V3)

> **Not deployed yet.** MOPSY V3 is built and tested on a fork of Elysium mainnet but is **not deployed**. It has no
> addresses, and mopsy.family can't launch or trade MOPSY pairs until it is. Every live launch today pairs with WHYPE,
> as the rest of these docs describe, and that is unchanged. The figures below are the V3 design, not on-chain facts.

V3 launches pair a token with **MOPSY**, the official MOPSY token, instead of WHYPE: TOKEN/MOPSY instead of
TOKEN/WHYPE. It is a second, separate factory and hook next to V2, not a change to V2. V2's contracts, pools and
launches stay exactly as they are.

## How it works

| | V2 (live) | V3 (not deployed) |
|---|---|---|
| Pools | TOKEN/WHYPE | TOKEN/MOPSY |
| Contracts | FairLaunchFactory, FairLaunchHook, BondingCurve, SocialFeeVault | Their own factory, hook, bonding curve, social vault, LP locker and vesting vault |
| Modes | Direct and bonding curve | Direct and bonding curve |
| Creator buy | Paid in HYPE | Paid in MOPSY: approve, then launch |
| Fees taken and paid in | WHYPE | MOPSY |
| Holder rewards paid in | WHYPE | MOPSY |
| Bonding start | The Owner Safe's reference, about $3,000 in WHYPE | Fixed at 10M MOPSY |

The V3 hook is the same code as V2's, deployed with MOPSY as its quote. The trading-fee tiers, fee split, creator-buy
cap, lock options and permanently locked LP all work as in V2. The V3 factory has no owner: there is no quote list
and no bonding reference to set. ProtocolFeeVault and the [TokenLocker](token-locks.md#the-locker) are shared with
V2; locked V3 tokens keep earning their MOPSY holder rewards.

### Direct

The creator picks the opening market cap in MOPSY: mopsy.family offers 10M, 30M or 100M MOPSY, or a custom value.
That MOPSY figure is what the creator signs. The site shows a USD value beside it only as an estimate; the contracts
never read a USD price, so moving MOPSY's price before a launch changes the estimate, not the launch.

### Bonding curve

Every V3 bonding launch opens at a fixed **10M MOPSY** market cap for its 1B supply. Nobody sets it and it never
needs renewing. The curve and its graduation are V2's: it graduates at 16.67× its start, about **166.7M MOPSY**,
after raising about **32.8M MOPSY**, all of which goes into the launch's permanently locked pool. Because the sizes
are in MOPSY, their USD value moves with MOPSY's price.

## Fees

The fee rates are V2's ([fees](fees.md)): the launch's tier on curve trades and pool swaps, plus the 1% pool fee on
pool swaps. In V3 both are charged in MOPSY.

**Paying with HYPE stacks fees.** All HYPE enters and leaves V3 through the MOPSY/WHYPE pool, a live V2 pool with its
own fees. A HYPE buy of a V3 token pays MOPSY's buy fee and pool fee, then the token's tier and pool fee: about **4%
or more** before price impact. A sell to HYPE pays about **5% or more**, because MOPSY's sell tier is 2%. Paying with
MOPSY directly pays only the V3 token's own fees.

**Bonding buys from HYPE are two steps.** The bonding curve can't be called from inside a Uniswap v4 swap, so a
route can't go HYPE → MOPSY → curve in one swap. During bonding, buy MOPSY first, then buy on the curve with it.
After graduation, a single route through both pools works.

## Protocol revenue

The protocol's 0.4% of each trade goes through the shared ProtocolFeeVault to the Treasury Safe, and the 1% pool fee
of V3 pools goes to the Treasury Safe directly, both in MOPSY. No contract converts, buys back or burns it. The
Treasury Safe manages it by hand, and selling it would move MOPSY's price.

## Social fee recipients

GitHub recipients work as in V2 ([social fees](social-fees.md)) through V3's own social vault, paid in MOPSY. The
outflow limit is 20% of what the vault owes in any rolling 24 hours, or **5M MOPSY** if that is more, so the 20%
limit only bites above 25M MOPSY owed. The guardian's pause and attester veto are unchanged.

## Risks

- **Thin pools.** A graduated V3 pool starts with about 32.8M MOPSY of quote, a few hundred dollars at today's MOPSY
  price. Small trades move the price a lot.
- **MOPSY reflexivity.** Every V3 token's price in HYPE is TOKEN/MOPSY × MOPSY/HYPE. A MOPSY sell-off reprices every
  V3 token at once, and the single MOPSY/WHYPE pool limits how much HYPE can move in or out. Large MOPSY holders can
  move every V3 pair.
- **MOPSY locked for good.** Each graduation locks about 32.8M MOPSY, about 3.3% of MOPSY's supply, in a permanent LP
  position, out of circulation forever. That is a mechanical effect, not a promise about price.
- **Aggregators and trackers** may not list pairs that aren't quoted in the native coin. Don't assume a V3 token
  shows up on them.

## See also

- [Launch mechanics](launch-mechanics.md), [Fees](fees.md), [Liquidity](liquidity.md)
- [Addresses](../developers/addresses.md): V3 has none yet
