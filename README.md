# GasMeUp!

GasMeUp! is a Stellar-based swapping dApp that solves the classic gas-bootstrap problem: users can perform a token swap **without holding any XLM** in their wallet. The swap executes using an **atomic multi-operation transaction** combined with Stellar’s **fee-bump feature**, so the user never needs to acquire gas beforehand.

The goal of the project is simple: let anyone exchange assets on-chain **even when their wallet balance is zero**, while preserving full trustlessness, atomicity, and native Stellar guarantees.

## Key Idea

Stellar supports multi-operation transactions with multiple source accounts. This allows us to place both sides of the trade in a single transaction:

- **Operation 1:** the dApp sends XLM to the user  
- **Operation 2:** the user sends USDC (or any other asset) back to the dApp  

Both operations are wrapped together and submitted as one **atomic transaction**. If one fails, everything fails. There are no partial outcomes and no trust assumptions.

To remove the gas requirement for the user, the backend wraps the transaction in a **fee-bump transaction**. Stellar allows a third-party fee payer, so the dApp pays the fee instead of the user.

**Result:** users can start swapping even when their XLM balance is zero.

## How It Works

1. The backend creates a transaction containing both swap operations.  
2. The backend signs the transaction for its part.  
3. The partially-signed transaction is sent to the frontend.  
4. The user’s wallet signs the transaction with their key.  
5. The backend creates a fee-bump transaction and submits it.  
6. If the transaction succeeds, both asset transfers occur simultaneously.

There are no custodians, no pre-funding steps, and no separate approval transactions.

## Features

- No XLM required in the user’s wallet  
- Trustless atomic swap  
- Fee-bump execution for gas sponsorship  
- Fully non-custodial architecture  
- Works with standard Stellar wallets and SDKs  
- Designed for a clean, simple, “single-action” UX  

## Why Stellar?

Stellar provides a native set of features that make this pattern clean and safe:

- Multi-source accounts  
- Atomic multi-operation transactions  
- Fee-bump transactions (third-party fee sponsorship)  
- Predictable, low fees  
- Mature wallet ecosystem  

This allows us to solve the gas bootstrap in a **protocol-level way**, not with centralized workarounds.

## Components

- **Backend:** builds and signs swap transactions, performs fee-bump submission  
- **Frontend:** displays balances and swap UI, requests user signature from their wallet  
- **Wallet integration:** any wallet that supports signing XDR transactions  

## Flow

```plaintext
Backend ── builds inner atomic tx ──> Frontend
Backend ◀─ signed inner tx ─── Wallet signs
Backend ── wraps as fee-bump ──> Stellar Network
```

Everything is non-custodial and enforced by the protocol.

## Status

This project is in active development. Most of the functionality is yet to be implemented.
