export const GITHUB_REPOSITORY = "CoolBeanApps/LiveLayer";
export const GITHUB_RELEASE_API = `https://api.github.com/repos/${GITHUB_REPOSITORY}/releases/latest`;
export const GITHUB_RELEASE_PAGE = `https://github.com/${GITHUB_REPOSITORY}/releases/latest`;

export function cleanVersion(value) {
  return String(value || "0.0.0").trim().replace(/^v/i, "").split("-")[0];
}

export function compareVersions(left, right) {
  const a = cleanVersion(left).split(".").map((part) => Number(part) || 0);
  const b = cleanVersion(right).split(".").map((part) => Number(part) || 0);
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    const difference = (a[index] || 0) - (b[index] || 0);
    if (difference) return difference > 0 ? 1 : -1;
  }
  return 0;
}

export function releaseStatus(release, installedVersion) {
  const latestVersion = cleanVersion(release?.tag_name || release?.name);
  const zipAsset = (release?.assets || []).find((asset) => /LiveLayer.*\.zip$/i.test(asset?.name || ""))
    || (release?.assets || []).find((asset) => /\.zip$/i.test(asset?.name || ""));
  return {
    repository: GITHUB_REPOSITORY,
    installedVersion: cleanVersion(installedVersion),
    latestVersion,
    available: compareVersions(latestVersion, installedVersion) > 0,
    releaseUrl: release?.html_url || GITHUB_RELEASE_PAGE,
    downloadUrl: zipAsset?.browser_download_url || release?.html_url || GITHUB_RELEASE_PAGE,
    releaseName: release?.name || release?.tag_name || `v${latestVersion}`,
    checkedAt: Date.now(),
    error: ""
  };
}
