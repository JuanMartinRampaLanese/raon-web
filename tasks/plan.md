# Plan de implementación: vitrina de automatizaciones y migración a Netlify

Fuente: especificación adjunta del 1 de diciembre de 2026.

## Panorama

Rehacer `/automatizacion` como una vitrina de productos dirigida por datos, conservar la arquitectura por capas y el sistema visual de RAON, y actualizar la documentación y la política de privacidad para reflejar Netlify como hosting de la web principal.

## Decisiones de arquitectura y diseño

- Tipo de página: software; se mantiene el sistema oscuro noche/plata/cobre ya definido en `docs/PLAN-DISENO.md`.
- Una única lista en `src/datos/productos.ts` decide qué tarjetas llevan demo y cuáles aparecen en “Otras automatizaciones”.
- La capa de aplicación prepara enlaces de demo y contacto; presentación no importa datos.
- Las tarjetas con demo forman una grilla de dos columnas desde 1024 px; el resto usa tres columnas y todo se apila en celular.
- No se agregan dependencias, iframes, JavaScript cliente, colores ni animaciones.

## Tareas

1. Crear el dominio y los datos de productos, con validación de URLs y separación estable.
2. Preparar productos en aplicación y actualizar el contrato de `PaginaAutomatizacion`.
3. Rehacer `/automatizacion`, sus estilos responsive y los enlaces accesibles.
4. Eliminar la ilustración y los estilos de cobranza que queden sin uso.
5. Actualizar privacidad, README, arquitectura, plan de diseño, SPEC y `.gitignore` para Netlify.
6. Ampliar pruebas de dominio, datos y aplicación.
7. Ejecutar `npm run verificar`, `npm run auditoria` y revisar visualmente producción a 1440 y 390 px.

## Riesgos y mitigaciones

- Estilos compartidos con ciberseguridad: comprobar cada selector antes de eliminarlo.
- CSP estricta: usar únicamente enlaces externos; no tocar la política.
- Altura variable de tarjetas: usar grillas con tarjetas estiradas y áreas internas flexibles.
- Regresiones en portada y ciberseguridad: inspeccionarlas junto con `/automatizacion` en producción.

## Preguntas abiertas

Ninguna: la especificación adjunta fija textos, orden, enlaces y criterios de aceptación.
