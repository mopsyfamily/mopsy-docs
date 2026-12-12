# Launch a token

You launch on https://mopsy.family/create with any Elysium wallet. A launch is one transaction, and it costs only
network gas, plus your creator buy if you make one. Everything you choose is fixed once it lands.

## 1. Name, symbol and links

- **Name and symbol** are the ERC-20's, and can't change.
- **Links:** a website, X, Telegram, up to five extra links, a description and an image. They are written into the
  launch transaction itself and can't be edited later. The image is pinned to IPFS and recorded with its SHA-256, so
  apps can check they show the original.

## 2. Launch mode

| Choose | If you want |
|---|---|
| **Bonding curve** | A price discovery phase on the curve, then an automatic move into a Uniswap v4 pool at about $50,000 market cap. Supply is 1,000,000,000 tokens, and the start is about $3,000 |
| **Direct** | A Uniswap v4 pool from the first block, at an opening valuation you pick: $3,000, $5,000 or $10,000. Supply is 1B, 10B or 100B tokens, or a custom amount |

Both are explained in [launch mechanics](../concepts/launch-mechanics.md). A bonding launch is possible only while
the protocol's reference start market cap is less than 7 days old. The wizard tells you if it isn't.

## 3. Trading fee

Pick a tier for buys and one for sells: 1%, 2%, 3% or 5%. Of every trade, 0.4% goes to the protocol. The rest is
yours to direct. Pool swaps also pay Uniswap's 1% LP fee, which goes to the protocol. See [fees](../concepts/fees.md).

## 4. Where your fee share goes

Send your side of the fee to one of these at 100%, or split it between two:

- **your wallet**, as the creator wallet;
- **your holders**, as [holder rewards](../concepts/holder-rewards.md) in WHYPE;
- **one recipient:** another wallet, or a GitHub account that can claim later
  ([social fee recipients](../concepts/social-fees.md)).

The split is permanent.

## 5. Your creator buy (optional)

Send HYPE with the launch to buy your own token first, at the same price and fees as anyone. It is capped at 10% of
supply. You can lock any share of it for 1 day to 4 years. Nothing unlocks before the end date, everything does at
it, and nobody can change the lock. See [creator buy and token locks](../concepts/token-locks.md).

## 6. Review and launch

The wizard shows your choices and your creator buy's cost before you sign. After the launch your token has its own
page, `https://mopsy.family/token/<address>`, with its price chart, trading, fees and creator buy.

## After launch

- **Your fee share** builds up in the hook, and anyone can trigger its payout with `distribute`. Fees for a GitHub
  recipient wait in the social vault until the account owner claims them.
- **Your locks** are under Portfolio → My locks. Each shows a countdown, and you release it there once it expires.
- **Nothing can be changed:** not the supply, the fees, the split, the lock or the links. Plan them before you sign.

## See also

- [Fees](../concepts/fees.md), [Liquidity](../concepts/liquidity.md)
- [Contract architecture](../developers/architecture.md), for what the protocol can and can't do
