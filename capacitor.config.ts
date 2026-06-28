import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 've.laguaira.redmesh',
  appName: 'Red Mesh La Guaira',
  // Carpeta que produce `vite build`. Capacitor copia este contenido dentro
  // del proyecto nativo en cada `npx cap sync`.
  webDir: 'dist',
};

export default config;
