# Decision 0002: Ganache as the Local Blockchain

**Status:** Accepted  
**Date:** 28 November 2026

## 1. Context

I needed a local Ethereum blockchain to develop and test the UrbanMove smart contracts.

I considered the available development options and chose Ganache because it provides a local blockchain and an Ethereum JSON-RPC interface. This allows me to test contract interactions without using a public blockchain or real funds.

My lecturer confirmed by email that I could choose appropriate technologies for the assignment and that Ganache could be used locally. The lecturer also confirmed that Remix IDE was an acceptable alternative if I experienced difficulties with Ganache.

## 2. Decision

I decided to use **Ganache 7.9.2** as the local blockchain for this project.

I installed it as a development dependency using npm. I configured the local blockchain with the following settings:

| Setting                     | Value     |
| --------------------------- | --------- |
| Ganache version             | 7.9.2     |
| Host                        | 127.0.0.1 |
| RPC port                    | 8545      |
| Chain ID                    | 1337      |
| Available accounts          | 10        |
| Initial balance per account | 1,000 ETH |
| Hardfork                    | Shanghai  |

I used the following command to start Ganache:

```bash
npx ganache \
  --server.host 127.0.0.1 \
  --server.port 8545 \
  --wallet.totalAccounts 10 \
  --chain.chainId 1337
```

I bound the RPC server to `127.0.0.1` so that it listens on the local machine rather than exposing the development blockchain to an external network.

## 3. Validation

I tested the JSON-RPC interface using `curl`.

The following tests were successful:

| RPC method        | Expected result      | Actual result         |
| ----------------- | -------------------- | --------------------- |
| `eth_chainId`     | Chain ID 1337        | `0x539`               |
| `eth_accounts`    | 10 account addresses | 10 addresses returned |
| `eth_blockNumber` | Initial block number | `0x0`                 |

The hexadecimal value `0x539` represents decimal 1337.

All three tests passed. This confirms that the local RPC server is responding and that the configured chain ID and accounts are available.

## 4. Limitations and Risks

I identified two important limitations.

First, Ganache is no longer actively maintained. Its official GitHub repository was archived on 26 February 2024 (ConsenSys, 2024). This means I must consider its maintenance status when evaluating the development environment.

Second, Ganache displayed a µWS compatibility warning when running with my Node.js environment on macOS ARM64. It could not load the expected native binary and automatically switched to a JavaScript implementation. Ganache continued running, but performance may be lower (ConsenSys-archive, 2023).

I also reviewed the npm audit results. The reported vulnerabilities require careful evaluation because Ganache is installed as a development dependency and the reported dependency paths were inside Ganache's dependency tree. I will not treat these findings as evidence that the production application has the same vulnerabilities without further analysis.

## 5. Security Measures

I will use Ganache exclusively for local development and testing.

I will not:

- Connect this development blockchain to real financial services.
- Use real cryptocurrency or real user funds.
- Reuse Ganache test private keys or recovery phrases outside disposable local tests.
- Commit private keys, recovery phrases, or other credentials to Git.
- Expose the local RPC endpoint to external networks.

## 6. Alternatives

I considered Remix IDE as an alternative. My lecturer confirmed that it could be used if Ganache caused difficulties.

I decided to continue with Ganache because it is already installed and its local RPC interface is working.

I do not consider replacing it necessary at this stage. I will reassess this decision if compatibility problems prevent reliable development or testing.

## 7. References

ConsenSys (2023) 'Consensys announces the sunset of Truffle and Ganache and new Hardhat partnership'. Available at: https://consensys.io/blog/consensys-announces-the-sunset-of-truffle-and-ganache-and-new-hardhat (Accessed: 28 November 2026).

ConsenSys-archive (2024) _Ganache: A tool for creating a local blockchain for fast Ethereum development_. GitHub repository. Available at: https://github.com/ConsenSys-archive/ganache (Accessed: 28 November 2026).

Ethereum.org (n.d.) _JSON-RPC API_. Available at: https://ethereum.org/developers/docs/apis/json-rpc/ (Accessed: 28 November 2026).

npm (n.d.) _ganache_. Available at: https://www.npmjs.com/package/ganache (Accessed: 28 November 2026).
