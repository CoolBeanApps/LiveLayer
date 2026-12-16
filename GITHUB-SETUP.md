# GitHub release setup

The extension is configured to check public releases from:

`https://github.com/CoolBeanApps/LiveLayer`

The repository must be public for token-free update checks. Do not place a GitHub token in the extension.

## First push

1. Create the `CoolBeanApps/LiveLayer` repository.
2. Push this folder to its default branch.
3. Tag a tested release, for example `v0.10.0`.
4. Push the tag.

The included GitHub Actions workflow runs the tests, builds `LiveLayer-Sports-Overlay.zip`, and attaches it to a GitHub Release.

## What the extension does

LiveLayer checks the latest public GitHub Release daily. When a newer version exists, the toolbar badge shows `UP` and the popup provides a download button.

Chrome does not allow an unpacked extension to silently replace its own files. After downloading an update, extract it over the prior folder and choose **Reload** on `chrome://extensions` or `brave://extensions`.

For completely automatic installation, publish LiveLayer through the Chrome Web Store. Self-hosted silent updates on ordinary Windows Chrome installations are not supported.
