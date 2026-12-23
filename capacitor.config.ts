import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.tamimalahad.intentvault",
  appName: "IntentVault",
  webDir: "www",
  server: {
    url: "https://intent-vault.vercel.app",
    cleartext: false,
    allowNavigation: [
      "intent-vault.vercel.app",
      "*.supabase.co",
      "accounts.google.com"
    ]
  },
  ios: {
    contentInset: "automatic"
  }
};

export default config;
