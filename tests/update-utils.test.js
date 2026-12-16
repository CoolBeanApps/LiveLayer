import test from "node:test";
import assert from "node:assert/strict";
import { cleanVersion, compareVersions, releaseStatus } from "../lib/update-utils.js";

test("compares GitHub release versions", () => {
  assert.equal(cleanVersion("v0.10.0"), "0.10.0");
  assert.equal(compareVersions("0.10.1", "0.10.0"), 1);
  assert.equal(compareVersions("v0.10.0", "0.10.0"), 0);
  assert.equal(compareVersions("0.9.9", "0.10.0"), -1);
});

test("selects the LiveLayer ZIP from a GitHub release", () => {
  const status = releaseStatus({
    tag_name: "v0.11.0",
    name: "LiveLayer v0.11.0",
    html_url: "https://github.com/CoolBeanApps/LiveLayer/releases/tag/v0.11.0",
    assets: [
      { name: "source.zip", browser_download_url: "https://example.com/source.zip" },
      { name: "LiveLayer-Sports-Overlay.zip", browser_download_url: "https://example.com/livelayer.zip" }
    ]
  }, "0.10.0");
  assert.equal(status.available, true);
  assert.equal(status.latestVersion, "0.11.0");
  assert.equal(status.downloadUrl, "https://example.com/livelayer.zip");
});
