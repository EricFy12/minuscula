export type ReservationPayload = {
  tipoExperiencia: string;
  nombre: string;
  telefonoEmail: string;
  fecha: string;
  hora: string;
  personas: string;
  interiorTerraza: string;
  tipoCelebracion: string;
  mensaje: string;
  alergiasObservaciones: string;
  origenPagina: string;
  fechaEnvio: string;
};

export async function sendReservationRequest(payload: ReservationPayload) {
  // Configure this in .env/.env.local:
  // VITE_FORMSPREE_RESERVATION_ENDPOINT=https://formspree.io/f/xxxxxxx
  const endpoint = import.meta.env.VITE_FORMSPREE_RESERVATION_ENDPOINT as string | undefined;

  if (!endpoint) {
    throw new Error('FORMSPREE_ENDPOINT_MISSING');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('FORMSPREE_REQUEST_FAILED');
  }
}
