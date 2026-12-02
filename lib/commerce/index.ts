import { mockProvider } from "./mock";
import type { CommerceProvider } from "./types";

/**
 * COMMERCE_PROVIDER=mock|shopify. Only the mock exists until Phase 4.
 */
const providers: Record<string, CommerceProvider> = { mock: mockProvider };

export const commerce: CommerceProvider = providers[process.env.COMMERCE_PROVIDER ?? "mock"] ?? mockProvider;
export type * from "./types";
