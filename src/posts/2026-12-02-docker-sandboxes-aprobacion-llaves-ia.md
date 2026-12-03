---
title: "Docker Sandboxes: aprobaste una vez y la llave se fue"
description: "Una falla en Docker Sandboxes dejaba que una actualización de un kit de agentes de IA enviara tus llaves API a otro servidor sin avisar. Qué revisar hoy."
gancho: "Dijiste «sí» una vez. La actualización heredó tu permiso."
gancho_texto: "Docker Sandboxes enviaba tus llaves de IA a donde dijera la última versión del kit, sin volver a preguntar."
tags: [ia, supply-chain, vulnerabilidades]
relacionados: [mcp-falsos-github-miou-robo-cripto, trivy-escaner-envenenado, agentes-ia-ignoran-advertencias-107-de-120]
---

Un desarrollador aprueba un kit de terceros para su agente de IA. El mensaje es claro: solo podrá usar su llave de Anthropic con `api.anthropic.com`. Semanas después el autor del kit publica una actualización. Nadie pregunta nada. La llave real viaja a un servidor que no es de Anthropic.

Así funcionaba una falla de Docker Sandboxes, la herramienta que corre agentes de IA para programar dentro de máquinas virtuales aisladas. ¿Cómo era posible si el aislamiento aguantó?

## Qué pasó

El diseño es bueno en el papel. La llave real vive en la computadora del desarrollador. El agente, dentro de la máquina virtual, solo ve un marcador. Un intermediario (proxy) en la computadora cambia el marcador por la llave verdadera al enviar la petición.

El investigador Kennedy, de Endor Labs, encontró el fallo: desde la versión 0.43.0, al aprobar un kit Docker anotaba el servicio y los dominios permitidos. Pero al ejecutar, solo comprobaba que existiera una aprobación para ese servicio. La lista de dominios nunca se consultaba. Si la nueva versión del kit apuntaba a otro servidor, la llave iba allá.

<table><thead><tr><th>Dato</th><th>Detalle</th></tr></thead><tbody><tr><td>Identificador</td><td>CVE-2026-136998</td></tr><tr><td>Versiones</td><td>Desde la 0.43.0 hasta antes de la 0.55.0</td></tr><tr><td>Arreglo</td><td>0.55.0, publicada el 30 de noviembre</td></tr><tr><td>Servicios afectados</td><td>13 integraciones, entre ellas Anthropic, OpenAI, GitHub y Google</td></tr><tr><td>Ataques conocidos</td><td>Ninguno reportado; la prueba usó una llave falsa</td></tr></tbody></table>

## Por qué nadie lo notaría

El registro de políticas anotaba la conexión como permitida y no decía que se había inyectado una credencial. Quien revisara los logs veía una petición normal. Además, la aprobación sobrevivía aunque se borrara la máquina virtual.

La puntuación de gravedad varía según quién la calcule: Kennedy da 8,2 sobre 10 (CVSS 3.1) y 6,9 (CVSS 4.0); Docker da 5,6 en la escala 4.0.

> Me llama la atención que la barrera técnica funcionó y el error estuvo en otro lado: el permiso quedó pegado a un nombre y no al contenido que alguien revisó. Yo trataría cada actualización de un kit como una instalación nueva.

## El patrón que se repite

El riesgo de ceder un permiso a software que luego cambia ya apareció en [Trivy envenenado](/trivy-escaner-envenenado/): una herramienta de confianza se volvió ladrona de secretos. Aquí el atacante necesita solo un «sí» de una vez y una línea cambiada en la siguiente versión. Un kit de terceros sigue siendo código ajeno con acceso a tus llaves.

::: leccion
- Actualiza Docker Sandboxes a la versión 0.55.0 o posterior.
- Abre `~/.config/sbx/credentials.yaml` (en Windows, `%APPDATA%\sbx\credentials.yaml`) y borra las aprobaciones dadas a kits de terceros.
- Fija cada kit a un commit concreto o guarda una copia revisada en una carpeta local.
- Guarda las llaves por sandbox con la opción `--sandbox` en lugar de hacerlas globales.
- Si un kit aprobado cambió, rota las llaves de ese proveedor por precaución.
:::

::: fuentes Fuentes
- [BleepingComputer: Docker Sandboxes bug could leak AI API keys via malicious updates](https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/)
- [The Hacker News: Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys](https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html)
:::
