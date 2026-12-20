/**
 * Client-specific configuration. The platform code stays shared; this file is
 * customized per client deployment. Never put private credentials here.
 */
export const tenantConfig = {
  tenantId: "rgv-auto-group",
  businessName: "RGV Auto Group",
  shortName: "RGV Auto",
  logoUrl: "https://dcdws.blob.core.windows.net/dws-29009436-105351-media/sites/105351/2026/01/cropped-Logo-210-x-80-px-2026-01-20T154944.908.png",
  accent: "#2d7df6",
  accentStrong: "#1764d7",
  locale: "en-US",
  currency: "USD",
  platformCredit: "Powered by LC Digital Studios",
  showPlatformCredit: true,
  locations: [
    { id: "pharr", name: "Pharr", address: "807 W U.S. Hwy 83, Pharr, TX 78577", phone: "(956) 322-7403" },
    { id: "sanjuan", name: "San Juan", address: "1003 N Raul Longoria Rd, San Juan, TX 78589", phone: "(956) 683-5418" },
    { id: "mcallen", name: "McAllen", address: "3101 S 23rd St, McAllen, TX 78501", phone: "(956) 450-0460" }
  ]
};
