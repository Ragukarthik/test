import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.db2ab97a10fc4aff86e2554e9e2f9a61',
  appName: 'SMJ',
  webDir: 'dist',
  server: {
    url: "https://db2ab97a-10fc-4aff-86e2-554e9e2f9a61.lovableproject.com?forceHideBadge=true",
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#D4AF37",
      showSpinner: false
    }
  }
};

export default config;