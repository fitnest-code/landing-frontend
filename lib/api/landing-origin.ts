import "server-only";

const API_ORIGIN = new URL(process.env.API_BASE_URL ?? "https://api-dev.fitnest.az").origin;

export const LANDING_API = `${API_ORIGIN}/landing/v1`;

/** Copied gyms on dev have no photo files there. */
export const IS_DEV_API = /api-dev\.|fitnest-development/.test(API_ORIGIN);
