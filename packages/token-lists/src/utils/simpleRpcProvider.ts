import { ethers } from "ethers";

const RPC_URL = "https://bsc-dataseed.bnbchain.org";

const simpleRpcProvider = new ethers.providers.StaticJsonRpcProvider(RPC_URL, 56);

export default simpleRpcProvider;
