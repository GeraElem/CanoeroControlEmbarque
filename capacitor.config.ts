import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ar.tur.canoeros.embarque',
  appName: 'Embarque Canoero',
  webDir: 'dist/CanoeroAppEmbarque/browser',
  // Enruta fetch/XMLHttpRequest por el canal NATIVO: evita el bloqueo de
  // contenido mixto (la app corre en https://localhost) y de CORS al llamar
  // al WebApi interno por HTTP. Angular HttpClient (XHR) también queda cubierto.
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
  },
};

export default config;
