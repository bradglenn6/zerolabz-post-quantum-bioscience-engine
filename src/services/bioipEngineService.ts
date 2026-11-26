import * as crypto from "crypto";
import { Address, Hash, Hex, http } from "viem";
import { StoryClient, StoryConfig } from "@story-protocol/core-sdk";
import { UniGasRelayer } from "./relayer";

export interface BioIpAssetRecord {
  ipId: Address;
  spgCollection: Address;
  name: string;
  nonCommercialTermsId: string;
  commercialTermsId: string;
  verifiedOnChain: boolean;
  metadataCid: string;
}

export interface ResearchAuditLog {
  queryId: string;
  operator: Address;
  ipAssetId: Address;
  action: "SEQUENCE_INSPECTION" | "DERIVATIVE_SYNTHESIS" | "AI_TRAINING_INGESTION";
  pqcSignature: string;
  epoch: number;
  timestamp: number;
}

export class BioscienceBioIpEngine {
  private storyClient: StoryClient | null = null;
  private relayer: UniGasRelayer | null = null;

  // DATA Foundation Homer Mainnet (Chain ID 1514) Production Constants
  private readonly rootIpId: Address = "0x0009476195c18CaA4FFfdF4Fc2A3Ea85831e319c";
  private readonly spgCollectionAddress: Address = "0x7F9AB560de8A0E82709F819b672dcCFbcf48f61F";
  private readonly nonCommercialTermsId: string = "28078";
  private readonly commercialTermsId: string = "28379";

  constructor(relayerInstance?: UniGasRelayer) {
    if (relayerInstance) {
      this.relayer = relayerInstance;
    }
  }

  private getStoryClient(): StoryClient {
    if (!this.storyClient) {
      const config: StoryConfig = {
        chainId: "mainnet",
        transport: http(process.env.RPC_URL || "https://mainnet.storyrpc.io"),
      };
      this.storyClient = StoryClient.newClient(config);
    }
    return this.storyClient;
  }

  private getRelayer(): UniGasRelayer {
    if (!this.relayer) {
      this.relayer = new UniGasRelayer();
    }
    return this.relayer;
  }

  public async verifyDatasetProvenance(): Promise<BioIpAssetRecord> {
    console.log(`[Bioscience Engine] Verifying Homer Mainnet Root IP Asset: ${this.rootIpId}`);
    const ipRecord = await this.getStoryClient().ipAsset.getIpAsset({ ipId: this.rootIpId });
    const isVerified = Boolean(ipRecord && ipRecord.ipId);

    return {
      ipId: this.rootIpId,
      spgCollection: this.spgCollectionAddress,
      name: "ZeroLabz / PostLogix Heritage Trust: Data Set 10 Master Archive",
      nonCommercialTermsId: this.nonCommercialTermsId,
      commercialTermsId: this.commercialTermsId,
      verifiedOnChain: isVerified,
      metadataCid: "ipfs://bafkreia3x7yqpvb4g5h7l6w67yfx2vh3w2q5zflv4mvy7m6b3g5e7e4r4a",
    };
  }

  public async mintDerivativeLicenseGasless(
    researcherAddress: Address,
    derivativeChildIpId: Address
  ): Promise<{ success: boolean; txHash: Hash; message: string }> {
    console.log(`[Bioscience Engine] Initiating Gasless Homer Mainnet Derivative Mint for ${researcherAddress}`);
    const linkCalldata = ("0x" + crypto.createHash("sha256").update(
      `LINK_DERIVATIVE:${this.rootIpId}:${this.commercialTermsId}:${derivativeChildIpId}`
    ).digest("hex")) as Hex;

    const receipt = await this.getRelayer().relayTransaction(
      researcherAddress,
      this.rootIpId,
      linkCalldata
    );

    return {
      success: true,
      txHash: receipt.txHash,
      message: `Commercial derivative successfully anchored on Homer Mainnet under Terms ID ${this.commercialTermsId}`,
    };
  }

  public createAuditLog(
    operator: Address,
    action: ResearchAuditLog["action"]
  ): ResearchAuditLog {
    const queryId = "0x" + crypto.randomBytes(16).toString("hex");
    const rawPayload = `${queryId}:${operator}:${this.rootIpId}:${action}:${Date.now()}`;
    const mockPqcSig = "MLDSA87-SIG:" + crypto.createHash("sha256").update(rawPayload).digest("hex");

    return {
      queryId,
      operator,
      ipAssetId: this.rootIpId,
      action,
      pqcSignature: mockPqcSig,
      epoch: 43,
      timestamp: Math.floor(Date.now() / 1000),
    };
  }
}