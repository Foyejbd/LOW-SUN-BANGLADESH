// Device-based graphics profile. Hardware hints choose a safe starting point;
// the live FPS controller in main.js can lower or cautiously raise render scale.
const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
const touch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
const ram = typeof navigator !== 'undefined' ? Number(navigator.deviceMemory || 0) : 0;
const cores = typeof navigator !== 'undefined' ? Number(navigator.hardwareConcurrency || 0) : 0;
const knownEntryGpu = /Adreno\\s*6[0-1]0|Mali-G5[12]|PowerVR\\s*GE/i.test(ua);
const weakPhone = /2201117TG|Redmi Note 11|SM-A0[1-5]/i.test(ua);
const low = touch && (weakPhone || knownEntryGpu || (ram > 0 && ram <= 4) || (cores > 0 && cores <= 4));
const high = touch && !low && ram >= 8 && cores >= 8;
export const DEVICE_QUALITY = Object.freeze(!touch ? {
  tier: 'desktop', startScale: 1, minScale: 1, maxDimension: 1920, trafficDetail: 26, maxCarBoxes: 900,
  maxBoxes: 9000, maxPalms: 420, maxPeople: 1400, maxCards: 2000, max3DPeople: 96, shadowMap: 1536
} : low ? {
  tier: 'low', startScale: 6, minScale: 4, maxDimension: 640, trafficDetail: 5, maxCarBoxes: 140,
  maxBoxes: 2200, maxPalms: 90, maxPeople: 160, maxCards: 260, max3DPeople: 8, shadowMap: 128
} : high ? {
  tier: 'high', startScale: 2, minScale: 1, maxDimension: 1200, trafficDetail: 16, maxCarBoxes: 560,
  maxBoxes: 7200, maxPalms: 340, maxPeople: 900, maxCards: 1500, max3DPeople: 64, shadowMap: 512
} : {
  tier: 'balanced', startScale: 4, minScale: 2, maxDimension: 900, trafficDetail: 9, maxCarBoxes: 280,
  maxBoxes: 4200, maxPalms: 180, maxPeople: 340, maxCards: 560, max3DPeople: 18, shadowMap: 256
});
