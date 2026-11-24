// raon.uy/.well-known/security.txt (RFC 9116): a quién avisarle si alguien encuentra un problema de seguridad.
// Se genera al publicar; la fecha de vencimiento se renueva con cada publicación.

import { contenidoSecurityTxt } from "@/aplicacion/seguridad";

export const dynamic = "force-static";

export function GET() {
  return new Response(contenidoSecurityTxt(new Date()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
