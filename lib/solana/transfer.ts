import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";

type SendTransaction = (
  transaction: Transaction,
  connection: Connection
) => Promise<string>;

/**
 * Transfer SOL from sender to recipient
 *
 * @param connection - Solana connection
 * @param sender - Sender's wallet public key
 * @param recipient - Recipient's wallet public key
 * @param amount - Amount in SOL (e.g., 0.5 for 0.5 SOL)
 * @param sendTransaction - Wallet adapter's sendTransaction function
 * @returns Transaction signature
 */
export async function transferSOL(
  connection: Connection,
  sender: PublicKey,
  recipient: PublicKey,
  amount: number,
  sendTransaction: SendTransaction
): Promise<string> {
  // Convert SOL to lamports (1 SOL = 1 billion lamports)
  const lamports = Math.floor(amount * LAMPORTS_PER_SOL);

  // Create transfer instruction
  const instruction = SystemProgram.transfer({
    fromPubkey: sender,
    toPubkey: recipient,
    lamports,
  });

  // Create transaction
  const transaction = new Transaction();

  // Get latest blockhash for transaction
  const { blockhash, lastValidBlockHeight } =
    await connection.getLatestBlockhash();
  transaction.recentBlockhash = blockhash;
  transaction.lastValidBlockHeight = lastValidBlockHeight;
  transaction.feePayer = sender;

  // Add instruction
  transaction.add(instruction);

  // Send transaction via wallet adapter
  const signature = await sendTransaction(transaction, connection);

  // Wait for confirmation
  await connection.confirmTransaction({
    signature,
    blockhash,
    lastValidBlockHeight,
  });

  return signature;
}
