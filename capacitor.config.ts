import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'cl.ciisa.evu3.todo',
  appName: 'EVU3 TODO',
  webDir: 'dist',
  bundledWebRuntime: false,

  server: {
    cleartext: true,
    androidScheme: 'http'
  }
};

export default config;
