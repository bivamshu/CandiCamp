
import { demoSite } from "./demoSite";

// Register every candidate website here.
const siteConfigs = {
  demo: demoSite,
};

type SiteId = keyof typeof siteConfigs;

// Read the selected website ID from the build environment.
const requestedSiteId = import.meta.env.VITE_SITE_ID;

if (!requestedSiteId) {
  throw new Error(
    "VITE_SITE_ID is missing. Please configure the website deployment."
  );
}

const selectedSite = siteConfigs[
  requestedSiteId as SiteId
];

if (!selectedSite) {
  throw new Error(
    `Unknown website configuration: ${requestedSiteId}`
  );
}

export const siteConfig = selectedSite;
