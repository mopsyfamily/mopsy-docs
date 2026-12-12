# Social fee recipients

A creator can send the recipient part of their fee split to a GitHub account instead of a wallet. The account's
owner doesn't need to do anything before the launch, or even know about it. The fees wait in
[SocialFeeVault](../developers/addresses.md) until they claim them.

## Launching with a GitHub recipient

- **Name the account.** mopsy.family resolves the GitHub username to its numeric user id, and the launch records the
  id. It refuses organizations, which nobody can sign in as, and accounts that don't exist or are suspended.
- **Renames don't matter.** The fees follow the id. If someone else later takes the old username, they get a
  different id and can't claim.
- **WHYPE only.** Social recipients need a WHYPE-quoted launch, because the vault pays WHYPE. WHYPE is the only
  quote asset the factory accepts today.

## Claiming

1. The account owner opens https://mopsy.family/claim and signs in with GitHub. The sign-in asks for no permissions;
   it only proves who they are.
2. They connect a wallet and sign a message naming the account and the wallet.
3. MOPSY's attester signs a claim authorization, valid for 10 minutes.
4. The wallet sends the claim to the vault. The vault checks the signature, a single-use nonce and that the wallet
   sending it is the one paid. It then pays everything owed, in WHYPE.

There is no other way out of the vault. It has no sweep, admin withdrawal or expiry. A balance waits until its
owner claims it, for as long as that takes.

## Limits and safeguards

- **Outflow limit.** In any rolling 24 hours, all claims together pay at most 20% of what the vault owes, or 10 WHYPE
  if that is more. A claim above the limit pays what fits; the rest stays owed for a later claim.
- **Pausing.** The Owner Safe and the guardian can pause claims; only the guardian can resume them. Neither can move a
  balance.
- **Attester changes.** A new attester takes effect only 48 hours after the Owner Safe proposes it, and the guardian
  can cancel it in that time.

## What you trust

The attester is a server key. It decides who may claim, so a leaked attester key could authorize claims to the wrong
wallet. The outflow limit caps that at one day's budget until claims are paused. GitHub itself is trusted the same
way: whoever controls a GitHub account can claim its balance.

## X accounts

The contracts reserve a second provider for X accounts. X claims are not enabled: mopsy.family offers no X
recipients and no X sign-in, so no launch pays an X account today.

## See also

- [Fees](fees.md)
- The full design and threat model: [V2.md in the core repository](https://github.com/mopsyfamily/mopsy-fairlaunch/blob/main/docs/V2.md#phase-2-social-fee-recipients-socialfeevault)
