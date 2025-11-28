/**
 * uvUtils: helper functions for UV index interpretation and skin burn estimation.
 *
 * Notes & disclaimers:
 * - This tool provides estimations only and is not medical advice.
 * - Users should follow official public-health guidance (CDC, WHO, dermatologists) for sun protection.
 */

/**
 * Fitzpatrick skin type mapping:
 * 1 (very fair) ... 6 (very dark)
 * We use a conservative model mapping skin type to approximate baseline minutes-to-burn at UV index 1.
 * These baseline minutes are approximate and for estimation only.
 */
const SKIN_TYPE_BASE_MINUTES = {
  1: 67,   // very fair
  2: 100,
  3: 200,
  4: 300,
  5: 400,
  6: 500
};

/**
 * estimateTimeToBurn:
 * Estimate minutes until sunburn without protection given UV index and skin type.
 *
 * Simplified model:
 * - timeToBurn ≈ baseMinutes / UVindex
 * - e.g., UV 5 and skin type 2 -> 100 / 5 = 20 minutes
 *
 * Returns minutes (float).
 */
export function estimateTimeToBurn(uvIndex, skinType){
  if(!uvIndex || uvIndex <= 0) return Infinity;
  const base = SKIN_TYPE_BASE_MINUTES[skinType] || 200;
  return base / uvIndex;
}

/**
 * recommendSPF:
 * Return recommended SPF level to extend time-to-burn to at least 60 minutes,
 * using a simple approximation where SPF multiplies protection time.
 *
 * e.g., neededSPF = ceil( targetMinutes / unprotectedMinutes )
 */
export function recommendSPF(uvIndex, skinType, targetMinutes=60){
  const unprotected = estimateTimeToBurn(uvIndex, skinType);
  if(!isFinite(unprotected)) return 30;
  const needed = Math.ceil(targetMinutes / Math.max(unprotected, 1));
  // round to common SPF buckets
  const buckets = [15,30,50,70,100];
  for(let b of buckets){
    if(needed <= b) return b;
  }
  return 100;
}

/**
 * uvCategory: string based on UV index
 */
export function uvCategory(uv){
  if(uv < 3) return 'Low';
  if(uv < 6) return 'Moderate';
  if(uv < 8) return 'High';
  if(uv < 11) return 'Very High';
  return 'Extreme';
}
