import type { Ubicacion } from './types';

/** Pide la ubicacion al GPS del dispositivo (el navegador muestra el permiso). */
export function obtenerUbicacion(): Promise<Ubicacion> {
  return new Promise((resolver, rechazar) => {
    if (!window.isSecureContext) {
      rechazar(new Error('El GPS solo funciona en https:// o en localhost. Desde el celular usa "npm run celular".'));
      return;
    }
    if (!('geolocation' in navigator)) {
      rechazar(new Error('Este navegador no permite usar el GPS'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolver({
        lat: Math.round(pos.coords.latitude * 1e7) / 1e7,
        lng: Math.round(pos.coords.longitude * 1e7) / 1e7,
        precision: Math.round(pos.coords.accuracy),
      }),
      (error) => rechazar(new Error(
        error.code === error.PERMISSION_DENIED ? 'Permiso de ubicación denegado. Actívalo en el navegador.'
          : error.code === error.TIMEOUT ? 'El GPS tardó demasiado. Intenta de nuevo al aire libre.'
            : 'No se pudo obtener tu ubicación')),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  });
}
