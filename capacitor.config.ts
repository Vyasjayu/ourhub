
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.ourhub.services",
  appName: "OurHub Services",
  webDir: "public",

  server: {
  androidScheme: "https",
  url: "https://ourhubservices.com",
  cleartext: false,
},

  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 2000,
    },
  },
};

export default config;
