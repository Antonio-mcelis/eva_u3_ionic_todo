export type GeoPoint = {
  lat: number;
  lng: number;
};

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string; // ISO
  location?: GeoPoint;
  photoPath?: string; // local file path / uri
  remoteId?: string; // id remoto si ya fue sincronizada
  dirty?: boolean; // pendiente de sync
};

export type UserProfile = {
  uid: string;
  email: string;
};
