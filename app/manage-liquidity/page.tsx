export default function ManageLiquidity() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Revoke Authorities</h2>
        <p className="text-gray-400">
          Solana Token has 3 authorities: Freeze Authority, Mint Authority, and Update Authority. Revoke them to attract
          more investors.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {[
          {
            title: "Revoke Freeze",
            description: "Freeze Authority allows you to freeze token accounts of holders.",
          },
          {
            title: "Revoke Mint",
            description: "Mint Authority allows you to mint more supply of your token.",
          },
          {
            title: "Revoke Update",
            description: "Update Authority allows you to update the token metadata.",
          },
        ].map((authority, index) => (
          <div key={index} className="bg-[#1a1a1a] rounded-lg p-6">
            <h3 className="text-lg font-medium mb-2">{authority.title}</h3>
            <p className="text-sm text-gray-400 mb-4">{authority.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-cyan-400">+0.1 SOL</span>
              <input type="checkbox" className="form-checkbox h-5 w-5 text-cyan-500" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1a1a1a] rounded-lg p-6">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6">How to use Solana Token Creator</h2>
        <div className="space-y-4">
          <h3 className="font-medium">Follow these simple steps:</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-300">
            <li>Connect your Solana wallet.</li>
            <li>Write the name you want for your Token.</li>
            <li>Indicate the symbol (max 8 characters).</li>
            <li>Select the decimals quantity (0 for Whitelist Token, 6 for utility token).</li>
            <li>Write the description you want for your SPL Token.</li>
            <li>Upload the image for your token (PNG).</li>
            <li>Put the supply of your Token.</li>
            <li>Click on "Create," accept the transaction, and wait until your token is ready.</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

