# IntentVault iOS wrapper

This branch adds a Capacitor iOS shell around the existing deployed IntentVault web app.

## Architecture

- Native container: Capacitor 8 / iOS WKWebView.
- App identifier: `com.tamimalahad.intentvault`.
- Web app: `https://intent-vault.vercel.app`.
- Authentication, API routes, Supabase, and Gemini remain on the existing hosted Next.js backend.
- The wrapper requires an internet connection and does not provide offline application functionality.

## Build

The GitHub Actions workflow `.github/workflows/ios-ipa.yml` runs on the `codex/ios-capacitor-wrapper` branch or via manual dispatch. It generates the Xcode project on a macOS runner and uploads an unsigned IPA artifact.

## Signing requirement

The workflow currently creates an **unsigned** IPA. It is a build artifact, not directly installable on an iPhone. Installation requires signing with an Apple development/distribution certificate and a matching provisioning profile, or re-signing through a supported sideloading tool. No Apple credentials or signing secrets are included in this repository.

## Important limitations

- This is a web-backed iOS shell, not a native rewrite.
- The hosted site must remain available and its domain must stay the same, or the Capacitor server URL must be updated.
- Google OAuth and other external identity-provider flows need real-device testing inside the iOS WebView.
- Before App Store distribution, the app needs a proper privacy review, native value beyond a basic website wrapper, icons, launch screen, and Apple signing configuration.
