"use client";
import { useEffect, useMemo, useState } from "react";
import {
  TransactionMessage,
  VersionedTransaction,
  sendAndConfirmTransaction,
  SystemProgram,
  PublicKey,
} from "@solana/web3.js";
import toast from "react-hot-toast";
import { Copy, ExternalLink, ImagePlus, Info, Search } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  useAnchorWallet,
  useConnection,
  useWallet,
} from "@solana/wallet-adapter-react";
import { createToken, FEE_AMOUNT, PLATFORM_FEE_PUBKEY } from "@/lib/utils";
import { WalletButton } from "@/components/solana/solana-provider";
import { getRequest } from "../api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export interface TokenInfo {
  name: string
  symbol: string
  decimals: number
  mintAuthority: string
  updateAuthority: string
  freezeAuthority: string
  tokenType: "SPL Standard Token" | "SPL Token 2022"
  imageUri: string
  supply: string
  currentFeePercent: number
}

export default function CreateToken() {
  const { publicKey, sendTransaction, signTransaction, connected } = useWallet();
  const [freezeIsChecked, setFreezeIsChecked] = useState<boolean>(false);
  const [mintIsChecked, setMintIsChecked] = useState<boolean>(false);
  const [updateIsChecked, setUpdateIsChecked] = useState<boolean>(false);
  const [tokenAddress, setTokenAddress] = useState("")
  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null)
  const [activeTab, setActiveTab] = useState("token-data")
  const [distributionFee, setDistributionFee] = useState("0")
  const [burnFee, setBurnFee] = useState("0")
  const [ownerFee, setOwnerFee] = useState("0")
  const [rewardTokenType, setRewardTokenType] = useState("SOL")
  const [timeInterval, setTimeInterval] = useState("1")
  const [ownerFeeWallet, setOwnerFeeWallet] = useState("")
  const [minHoldingAmount, setMinHoldAmount] = useState("")

  useEffect(() => {
    if (isValidPublicKey(tokenAddress)) {
      handleFetchToken()
    }
  }, [tokenAddress])

  const handleFetchToken = async () => {
    if (!tokenAddress) {
      toast.error("Please enter a token address")
      return
    }

    const dummyTokenInfo = await getRequest(`/token/${tokenAddress}`)
    setTokenInfo(dummyTokenInfo)
    // TODO: Implement token fetching logic
    toast.success("Token fetched successfully")
  }

  const handleCreateCoin = async () => {
    
  };

  const renderTokenInfo = () => {
    if (!tokenInfo) return null

    return (
      <div className="mt-8 w-full md:w-[90%] mx-auto">
       
        <Tabs value={activeTab} onValueChange={setActiveTab} className="text-center m-auto" >
          <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-[#1a1a1a] p-1 text-white m-auto">
            <TabsTrigger
              value="token-data"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-cyan-400 data-[state=active]:text-black data-[state=active]:shadow-sm"
            >
              Token Information
            </TabsTrigger>
            <TabsTrigger
              value="advanced-features"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-cyan-400 data-[state=active]:text-black data-[state=active]:shadow-sm"
            >
              Advanced Feature
            </TabsTrigger>
          </TabsList>
          <TabsContent value="token-data" className="text-left">
            <div className="bg-[#1a1a1a] rounded-lg p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-cyan-400 mb-4">Token Information</h2>
                <div className="flex items-center space-x-2">
                  <button className="p-2 bg-cyan-700 rounded-full hover:bg-cyan-600 transition-colors">
                    <Copy className="w-5 h-5 text-white" />
                  </button>
                  <button className="p-2 bg-cyan-700 rounded-full hover:bg-cyan-600 transition-colors">
                    <ExternalLink className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 bg-[#242424] rounded-lg p-4">
                    <img
                      src={tokenInfo.imageUri || "/placeholder.svg"}
                      alt="Token"
                      className="w-16 h-16 rounded-full"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-white">{tokenInfo.name}</h3>
                      <p className="text-cyan-400">{tokenInfo.symbol}</p>
                    </div>
                  </div>
                  <div className="bg-[#242424] rounded-lg p-4">
                    <p className="text-sm text-gray-400">Total Supply</p>
                    <p className="text-xl font-bold text-white">{tokenInfo.supply}</p>
                  </div>
                  <div className="bg-[#242424] rounded-lg p-4">
                    <p className="text-sm text-gray-400">Decimals</p>
                    <p className="text-xl font-bold text-white">{tokenInfo.decimals}</p>
                  </div>
                </div>
                <div className="space-y-4">                  
                  <div className="bg-[#242424] rounded-lg p-4">
                    <p className="text-sm text-gray-400">Token Type</p>
                    <p className="text-xl font-bold text-white">{tokenInfo.tokenType}</p>
                  </div>
                  <div className="bg-[#242424] rounded-lg p-4">
                    <p className="text-sm text-gray-400">Mint Authority</p>
                    <p className="text-xs font-medium text-white truncate">{tokenInfo.mintAuthority}</p>
                  </div>
                  <div className="bg-[#242424] rounded-lg p-4">
                    <p className="text-sm text-gray-400">Update Authority</p>
                    <p className="text-xs font-medium text-white truncate">{tokenInfo.updateAuthority}</p>
                  </div>
                  <div className="bg-[#242424] rounded-lg p-4">
                    <p className="text-sm text-gray-400">Freeze Authority</p>
                    <p className="text-xs font-medium text-white truncate">{tokenInfo.freezeAuthority}</p>
                  </div>
                </div>
              </div>
              
            </div>
          </TabsContent>
          <TabsContent value="advanced-features" className="text-left">
          <div className="bg-[#1a1a1a] rounded-lg p-6 shadow-lg">
              <h2 className="text-3xl font-bold text-cyan-400 mb-4">Advanced Features</h2>
              {tokenInfo && tokenInfo.tokenType === "SPL Token 2022" ? (
                <>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Left side: Current all data */}
                    <div className="space-y-6">
                      <div className="bg-[#242424] rounded-lg p-4">
                        <p className="text-sm text-gray-400">Current Fee Percent</p>
                        <p className="text-xl font-bold text-white">{tokenInfo.currentFeePercent}%</p>
                      </div>
                      <div>
                        <div className="flex space-x-1">
                          <label htmlFor="distribution-fee" className="block text-sm font-medium text-gray-400 mb-1">
                            Distribution Fee (%)
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <button className="text-gray-400 hover:text-white transition-colors" style={{"marginTop": "-5px", "marginLeft": "2px"}}>
                                <Info className="w-4 h-4" />
                              </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 bg-[#242424] text-white border-gray-700">
                              <h4 className="font-semibold mb-2">{"Distribution Fee"}</h4>
                              <p className="text-sm text-gray-300">{"The fee distribution feature allows you to set up automatic fee collection and distribution for your token. This can be used to reward holders, fund development, or support community initiatives."}</p>
                            </PopoverContent>
                          </Popover>
                        </div>
                        <Input
                          id="distribution-fee"
                          type="number"
                          value={distributionFee}
                          onChange={(e) => setDistributionFee(e.target.value)}
                          className="bg-[#242424] border-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                        />
                      </div>
                      {Number(distributionFee) > 0 && (
                        <div>
                          <label htmlFor="owner-fee-wallet" className="block text-sm font-medium text-gray-400 mb-1">
                            Minimum holding amount
                          </label>
                          <Input
                            id="owner-fee-wallet"
                            type="text"
                            value={minHoldingAmount}
                            onChange={(e) => setMinHoldAmount(e.target.value)}
                            className="bg-[#242424] border-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                            placeholder="Enter wallet address"
                          />
                        </div>
                      )}
                      <div>
                        <div className="flex space-x-1">
                          <label htmlFor="distribution-fee" className="block text-sm font-medium text-gray-400 mb-1">
                          Burn Fee (%)
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <button className="text-gray-400 hover:text-white transition-colors" style={{"marginTop": "-5px", "marginLeft": "2px"}}>
                                <Info className="w-4 h-4" />
                              </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 bg-[#242424] text-white border-gray-700">
                              <h4 className="font-semibold mb-2">{"Distribution Fee"}</h4>
                              <p className="text-sm text-gray-300">{"The fee distribution feature allows you to set up automatic fee collection and distribution for your token. This can be used to reward holders, fund development, or support community initiatives."}</p>
                            </PopoverContent>
                          </Popover>
                        </div>
                      
                        <Input
                          id="distribution-fee"
                          type="number"
                          value={distributionFee}
                          onChange={(e) => setDistributionFee(e.target.value)}
                          className="bg-[#242424] border-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                        />
                      </div>
                      <div>
                        <div className="flex space-x-1">
                          <label htmlFor="owner-fee" className="block text-sm font-medium text-gray-400 mb-1">
                            Owner Fee (%)
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <button className="text-gray-400 hover:text-white transition-colors" style={{"marginTop": "-5px", "marginLeft": "2px"}}>
                                <Info className="w-4 h-4" />
                              </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 bg-[#242424] text-white border-gray-700">
                              <h4 className="font-semibold mb-2">{"Owner Fee"}</h4>
                              <p className="text-sm text-gray-300">{"The owner fee is a percentage of each transaction that goes directly to the token owner or designated wallet. This can be used to generate revenue or fund ongoing project development."}</p>
                            </PopoverContent>
                          </Popover>
                        </div>
                        
                        <Input
                          id="owner-fee"
                          type="number"
                          value={ownerFee}
                          onChange={(e) => setOwnerFee(e.target.value)}
                          className="bg-[#242424] border-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                        />
                      </div>
                      {Number(ownerFee) > 0 && (
                        <div>
                          <label htmlFor="owner-fee-wallet" className="block text-sm font-medium text-gray-400 mb-1">
                            Owner Fee Wallet Address
                          </label>
                          <Input
                            id="owner-fee-wallet"
                            type="text"
                            value={ownerFeeWallet}
                            onChange={(e) => setOwnerFeeWallet(e.target.value)}
                            className="bg-[#242424] border-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                            placeholder="Enter wallet address"
                          />
                        </div>
                      )}
                      <div>
                        <div className="flex space-x-1">
                          <label htmlFor="time-interval" className="block text-sm font-medium text-gray-400 mb-1">
                            Time Interval (minutes)
                          </label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <button className="text-gray-400 hover:text-white transition-colors" style={{"marginTop": "-5px", "marginLeft": "2px"}}>
                                <Info className="w-4 h-4" />
                              </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 bg-[#242424] text-white border-gray-700">
                              <h4 className="font-semibold mb-2">{"Time Interval"}</h4>
                              <p className="text-sm text-gray-300">{"Set the frequency of reward distribution. This determines how often holders receive their share of the collected fees. Shorter intervals provide more frequent rewards, while longer intervals may reduce transaction costs."}</p>
                            </PopoverContent>
                          </Popover>
                        </div>                      
                        <Input
                          id="time-interval"
                          type="number"
                          value={timeInterval}
                          onChange={(e) => setTimeInterval(e.target.value)}
                          className="bg-[#242424] border-gray-700 text-white focus:border-cyan-500 focus:ring-cyan-500"
                        />
                      </div>
                      <div>
                        <div className="flex space-x-1">
                          <label className="block text-sm font-medium text-gray-400 mb-2">Reward Token Type</label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <button className="text-gray-400 hover:text-white transition-colors" style={{"marginTop": "-5px", "marginLeft": "2px"}}>
                                <Info className="w-4 h-4" />
                              </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 bg-[#242424] text-white border-gray-700">
                              <h4 className="font-semibold mb-2">{"Distribution Fee"}</h4>
                              <p className="text-sm text-gray-300">{"The fee distribution feature allows you to set up automatic fee collection and distribution for your token. This can be used to reward holders, fund development, or support community initiatives."}</p>
                            </PopoverContent>
                          </Popover>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { symbol: "SOL", icon: "/images/sol.png" },
                            { symbol: "USDT", icon: "/images/usdt.png" },
                            { symbol: "WBNB", icon: "/images/wbtc.png" },
                          ].map((token) => (
                            <button
                              key={token.symbol}
                              className={`flex items-center justify-center space-x-2 p-3 text-white rounded-lg border ${
                                rewardTokenType === token.symbol
                                  ? "bg-cyan-500 border-cyan-600"
                                  : "bg-[#242424] border-gray-700 hover:border-cyan-500"
                              }`}
                            >
                              <img className="text-2xl" width={40} src={token.icon} />
                              <span className="font-medium">{token.symbol}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="w-full text-center">
                        <Button
                          onClick={handleCreateCoin}
                          className="w-full md:w-[200px] bg-gradient-to-r from-pink-400 to-pink-600 text-white font-bold py-2 px-4 rounded-lg hover:from-pink-500 hover:to-pink-700 transition-all duration-200"
                        >
                          Start
                        </Button>
                      </div>
                    </div>

                    {/* Right side: Detailed explanations */}
                    <div className="space-y-6">
                      
                      <div className="bg-[#242424] rounded-lg p-6">
                        <h3 className="text-2xl font-semibold text-cyan-400 mb-3">How It Works</h3>
                        <ol className="list-decimal pl-5 space-y-2 text-gray-300">
                          <li>Set the distribution fee and owner fee percentages.</li>
                          <li>Choose the reward token type (SOL, USDT, or WBNB).</li>
                          <li>Set the time interval for fee collection and distribution.</li>
                          <li>Specify the minimum holding amount for reward eligibility.</li>
                          <li>The system automatically collects fees during token transfers.</li>
                          <li>At each interval, collected fees are processed and distributed.</li>
                          <li>Holders receive rewards proportional to their token holdings.</li>
                        </ol>
                      </div>
                      <div className="bg-[#242424] rounded-lg p-6">
                        <h3 className="text-2xl font-semibold text-cyan-400 mb-3">Benefits</h3>
                        <ul className="list-disc pl-5 space-y-2 text-gray-300">
                          <li>Incentivizes long-term holding and community engagement.</li>
                          <li>Provides a steady stream of rewards to token holders.</li>
                          <li>Allows for token burning to potentially increase scarcity and value.</li>
                          <li>Flexible reward system with multiple token options.</li>
                          <li>Efficient gas usage by setting minimum holding thresholds.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-white text-lg">
                  Advanced features are only available for SPL Token 2022. Please ensure you have selected the correct
                  token type.
                </p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  const isValidPublicKey = (address: string): boolean => {
    try {
      new PublicKey(address)
      return true
    } catch {
      return false
    }
  }

  const renderAdvancedOptions = () => {
    if (!tokenInfo) return null
    return (      
      <div className="mt-10 w-full md:w-[90%] mx-auto">
        <h3 className="text-lg font-medium text-white mb-2">Revoke Authorities</h3>
        <p className="text-sm text-gray-400 mb-4">
          Solana Token has 3 authorities: Freeze Authority, Mint Authority, and Update Authority. Revoke them to attract
          more investors.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "Revoke Freeze",
              description: "Freeze Authority allows you to freeze token accounts of holders.",
              state: freezeIsChecked,
              setState: setFreezeIsChecked,
            },
            {
              title: "Revoke Mint",
              description: "Mint Authority allows you to mint more supply of your token.",
              state: mintIsChecked,
              setState: setMintIsChecked,
            },
            {
              title: "Revoke Update",
              description: "Update Authority allows you to update the token metadata.",
              state: updateIsChecked,
              setState: setUpdateIsChecked,
            },
          ].map((item) => (
            <div key={item.title} className="bg-[#1a1a1a] border border-gray-700 rounded-xl p-4">
              <h4 className="text-sm font-medium text-white mb-2">{item.title}</h4>
              <p className="text-xs text-gray-400 mb-4">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">+0.1 SOL</span>
                <Switch checked={item.state} onCheckedChange={item.setState} />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="w-full mx-4 lg:w-[80%] lg:mx-auto lg:mt-28 xl:mt-4 pt-12 pb-10 px-6 rounded-xl bg_glass backdrop-blur-sm">
      <h1 className="text-4xl font-bold text-center text-cyan-400 mb-4">Manage Token</h1>
      <p className="text-center text-gray-400 mb-8">
        Manage your token fee reflection here.
      </p>
      {/* Beautiful Token Address Input */}
      <div className="mb-12 max-w-2xl mx-auto">
        <div className="relative">
          <Input
            type="text"
            placeholder="Enter token address"
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
            className="w-full py-4 pl-5 pr-12 text-lg bg-[#1a1a1a] border-2 border-cyan-400 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500"
          />
        </div>
      </div>         
       {/* Token Information Section */}
       {renderTokenInfo()}
       {renderAdvancedOptions()}
        <div className="mt-10 flex justify-center">
          {connected && tokenInfo && (
            <button
              onClick={() => handleCreateCoin()}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-cyan-600 text-white font-bold"
            >
              Revoke
            </button>
          )}
          {!connected && <WalletButton className="flex bg-purple-600 hover:bg-purple-700" />}
        </div>
        <div className="w-full md:w-[90%] mt-10 rounded-xl space-y-8 mx-auto bg-[#242424] rounded-lg p-6">
          <h3 className="text-2xl font-semibold text-cyan-400 mb-3">Advanced Token Features</h3>
          <p className="text-base text-gray-300 mb-4">
            Our SPL Token 2022 implementation offers advanced features to enhance your token's functionality
            and provide benefits to token holders.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>
              <strong>Fee Claim and Distribution:</strong> Fees are collected at regular intervals and
              distributed to the owner and for token burning.
            </li>
            <li>
              <strong>Reward Distribution:</strong> The distribution fee is swapped for the chosen reward
              token type and distributed to holders based on their holding amount.
            </li>
            <li>
              <strong>Liquidity Pool Integration:</strong> The fee mechanism is activated after the Liquidity
              Pool (LP) is created, with an initial fee of 0.1 SOL.
            </li>
            <li>
              <strong>Minimum Holding Threshold:</strong> To optimize gas costs, rewards are only sent to
              holders with a minimum token amount.
            </li>
          </ul>
        </div>
      {/* <div className="w-full md:w-[90%] mt-10 rounded-xl space-y-8 mx-auto">
        <h1 className="text-gradient text-3xl lg:text-4xl font-bold text-center text-white">
          How to use Solana Token Creator
        </h1>
        <div className="flex flex-col lg:flex-row items-stretch gap-8">
          <div className="w-full bg_glass rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-white">Follow these simple steps:</h2>
            <ol className="list-decimal space-y-3 text-gray-300 pl-5">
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
        <div className="bg_glass rounded-xl p-6 lg:p-8 text-gray-300 text-sm space-y-4">
          <p>
            The cost of creating the Token is <span className="text-gradient font-bold">0.1 SOL</span>, which includes
            all fees needed for the SPL Token creation.
          </p>
          <p>
            The creation process will start and will take some seconds. After that, you will receive the total supply of
            the token in the wallet you chose.
          </p>
          <p>
            Check here a whole blog post about{" "}
            <a href="#" className="text-gradient underline">
              how to create a Solana Token
            </a>
          </p>
        </div>
      </div> */}
    </div>
  )
}
