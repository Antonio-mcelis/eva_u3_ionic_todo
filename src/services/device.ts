import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';

export async function takePhoto(): Promise<string | undefined> {
  const img = await Camera.getPhoto({
    resultType: CameraResultType.Uri,
    source: CameraSource.Camera,
    quality: 70
  });
  return img.webPath ?? img.path;
}

export async function getCurrentLocation(): Promise<{ lat: number; lng: number } | undefined> {
  const perm = await Geolocation.checkPermissions();
  if (perm.location === 'denied') {
    await Geolocation.requestPermissions();
  }
  const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 10000 });
  return { lat: pos.coords.latitude, lng: pos.coords.longitude };
}
