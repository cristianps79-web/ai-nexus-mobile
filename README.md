# Lykaon para iPhone

App web instalable (PWA) para iPhone, complemento de **Lykaon** (antes AI NEXUS), mi herramienta de escritorio para auditorías de seguridad en laboratorio.

**Abrir la app:** https://cristianps79-web.github.io/ai-nexus-mobile/
En Safari: Compartir → *Agregar a pantalla de inicio*.

## Qué hace
- **Consola multi-IA:** la misma pregunta a ChatGPT, Claude y Gemini, con tokens y costo por respuesta. Modo *sin API* que abre la app de tu plan con la pregunta escrita.
- **Historial** con búsqueda y gasto del mes en USD y CLP.
- **Mi notebook:** control remoto de Lykaon vía Tailscale: estado de las VMs del laboratorio (Kali, Ubuntu, Rocky), batería de pruebas ResguardoRed (RPO, RTO, inmutabilidad, alerta por señuelo) e informe PDF.

## Seguridad
- Las API keys quedan solo en el dispositivo; este repositorio no contiene claves ni datos.
- El notebook escucha únicamente en `127.0.0.1` y se publica solo dentro de la red privada Tailscale del usuario, con token de 256 bits, bloqueo por intentos fallidos y operaciones predefinidas (sin comandos arbitrarios). Todo queda en la bitácora de auditoría.

## Créditos
- Tipografías: Lykaon Filo (propia) y Tektur (OFL, ver `fonts/`).
- Lector QR: [jsQR](https://github.com/cozmo/jsQR) (Apache-2.0, ver `jsQR-LICENSE.txt`).

© 2026 Cristian Pereira Salas
