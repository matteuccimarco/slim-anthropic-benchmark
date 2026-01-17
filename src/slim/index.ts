/**
 * SLIM - Structured Lightweight Interchange Markup
 *
 * Token-efficient data serialization for AI/LLM contexts.
 * Achieves 40-60% token reduction compared to JSON.
 *
 * @packageDocumentation
 */

export { encode } from './encoder.js';
export { decode } from './decoder.js';
export type { SlimValue, SlimObject, EncodeOptions, DecodeOptions } from './types.js';
export {
  SLIM_NULL,
  SLIM_UNDEFINED,
  SLIM_DEEP,
  SLIM_TRUE,
  SLIM_FALSE,
  SLIM_NAN,
  SLIM_INF,
  SLIM_NEG_INF,
} from './types.js';
