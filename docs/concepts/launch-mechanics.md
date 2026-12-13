# Launch mechanics

Every MOPSY launch creates a fixed-supply ERC-20 in one transaction from
[FairLaunchFactory](../developers/addresses.md). There are two launch modes. They differ in where trading starts.

| | Direct | Bonding curve |
|---|---|---|
| Where trading starts | A Uniswap v4 pool, opened in the launch transaction | The MOPSY bonding curve |
| Supply | 1 to 10^15 tokens; mopsy.family offers 1B, 10B, 100B or a custom amount | 1,000,000,000 tokens, always |
| Opening price | The creator's opening valuation | The protocol's reference start market cap |
| Uniswap v4 pool | From the first block | At graduation |
| Contract call | `launch(params)` | `launchBonding(params, minStartMcap, maxStartMcap)` |

Both modes quote in WHYPE (wrapped HYPE) and use the same trading-fee tiers, fee split, creator buy and token lock
options. The token is identical: no mint, no transfer tax, no pause, no blacklist, 18 decimals.

## Direct

The launch transaction deploys the token and opens its Uniswap v4 pool with the MOPSY hook. It mints the whole supply
into that pool as one position, single-sided at the opening price, and locks the position forever
([liquidity](liquidity.md)). Trading starts in the same block.

The opening price comes from the creator's opening valuation, the fully diluted value at launch. mopsy.family offers
three presets, $3,000, $5,000 and $10,000, priced in HYPE from a HYPE/USD price that two independent sources must
agree on. If they don't, the presets switch off and the creator enters the valuation in HYPE.

## Bonding curve

The token trades on the MOPSY bonding curve first, then graduates into a Uniswap v4 pool.

**The curve.** It is a constant-product curve on virtual reserves (q, t), where q is quote and t is tokens, and the
price is q / t. Every operation rounds against the trader, so q × t never falls. Buys add quote and take tokens.
Sells do the reverse, limited to the tokens the curve has actually sold.

**The start.** The curve opens at the factory's reference start market cap, `refStartMcap`. The Owner Safe sets it in
WHYPE to match $3,000 at a validated HYPE/USD price. The creator can't choose a different start. Its limits:

- **Bounds:** 0.01 to 1,000,000 WHYPE.
- **Change rate:** at most 2× up or down per update, and at least 24 hours between updates.
- **Expiry:** bonding launches are refused while the reference is unset or more than 7 days old. Direct launches are
  unaffected.
- **Your range:** `launchBonding` takes a minimum and a maximum start market cap. It reverts unless the reference at
  execution is inside that range. mopsy.family passes exactly the value it showed you, so a reference update between
  signing and execution cancels the launch, and the creator buy with it.

**Graduation.** The curve graduates when the market cap reaches 16.67× its start: about $50,000 at the HYPE price of
the start. By then 80.32% of the supply has been sold on the curve. The remaining 19.68% and all the quote the curve
raised open the Uniswap v4 pool at exactly the curve's last price, so there is no jump to arbitrage. The position is
locked forever, like a Direct launch's.

The curve is fixed in HYPE when it opens. If HYPE/USD moves afterwards, the USD value of the graduation point moves
with it.

Graduation happens inside the buy that reaches it:

- That buy takes exactly the tokens left, pays only for those, and gets the rest of its input back.
- It needs 1,500,000 gas left at that point, or it reverts whole, so a low gas limit can't defer graduation.
- If graduation fails anyway, the buy still stands, the curve pauses as *graduation pending*, and anyone can finish
  it with `BondingCurve.graduate(token)`.

**Before graduation** the token is a normal ERC-20 that can be transferred anywhere. Pools on other venues don't
affect the curve, which prices only from its own accounting. Only the factory can open the MOPSY pool.

## Launch metadata

The token's description, website, X, Telegram, extra links and image are written into the launch transaction itself:
compact JSON appended to the calldata, after the arguments. They are fixed at launch. Apps read them from the
transaction and must validate them, since a creator can write anything. The format is in
[mopsy-integrations](https://github.com/mopsyfamily/mopsy-integrations/blob/main/guides/gmgn.md#token-metadata).

## See also

- [Fees](fees.md), [Liquidity](liquidity.md), [Token locks](token-locks.md)
- [Launch a token](../creators/launch-a-token.md), the creator's walkthrough
- [MOPSY pairs](mopsy-pairs.md), TOKEN/MOPSY launches (V3, not deployed yet)
