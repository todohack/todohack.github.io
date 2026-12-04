---
title: "Chrome y P-256: 101 días para cambiar tu certificado"
description: "Chrome dejará de confiar en CA con llaves ECDSA P-256 el 15 de marzo de 2027. Qué se sabe, qué es rumor y cómo revisar la cadena de tu sitio."
gancho: "Chrome avisará en 101 días: ¿tu sitio usa P-256?"
gancho_texto: "Una regla de Chrome pondrá advertencias en sitios con ciertas CA. Aprende a revisar tu cadena."
tags: [cripto, web, vulnerabilidades]
relacionados: [bulo-apagon-17-noviembre]
---

El 15 de marzo de 2027, alguien abrirá un sitio que usa todos los días y Chrome le mostrará una pantalla completa de advertencia. El sitio no habrá cambiado. Habrá cambiado la regla.

## Qué anunció Google

Google dijo el 3 de diciembre que Chrome dejará de confiar en las llaves de las autoridades certificadoras (CA, las entidades que firman los certificados HTTPS) que usen ECDSA P-256. Es un tipo de llave muy común. Desde esa fecha, las webs cuya cadena de certificados pase por una de esas llaves mostrarán la advertencia.

Ojo con el detalle: cuenta la llave de la CA, incluidas las intermedias, no la llave del sitio. Google dice que contactó a todas las CA afectadas, pero no publicó la lista.

<table><thead><tr><th>Dato</th><th>Cifra</th></tr></thead><tbody><tr><td>Fecha de la advertencia</td><td>15 de marzo de 2027</td></tr><tr><td>Días desde hoy</td><td>101</td></tr><tr><td>Certificados nuevos de noviembre firmados por CA con llave P-256</td><td>173,2 millones de 629,3 millones (27,5 %)</td></tr><tr><td>Sitios famosos de una muestra pequeña con esa cadena</td><td>8 de 39</td></tr></tbody></table>

Las cifras vienen de análisis independientes que cuentan certificados, no sitios, así que son un mínimo aproximado.

## ¿Por qué ahora?

Esa es la pregunta incómoda. El anuncio de Chrome habla de acelerar la transición a criptografía resistente a computadoras cuánticas. Pero la misma semana la NSA pidió pasar de inmediato a ese tipo de criptografía y dijo que laboratorios de IA le revelaron, en privado, problemas en algunos sistemas criptográficos.

El CTO del NCSC británico confirmó que hubo un descubrimiento «nuevo y válido», pero habló de «ninguna amenaza inmediata». No dijo qué algoritmos afecta. Una declaración conjunta de autoridades estadounidenses también descartó una amenaza inmediata y generalizada.

Lo demás está sin confirmar. El Financial Times reportó que OpenAI y Anthropic hallaron los fallos y que RSA no estaba afectado; las empresas no respondieron a Reuters. El criptógrafo Filippo Valsorda dedujo que las curvas de 256 bits podrían ser más débiles de lo pensado, y él mismo lo presentó como inferencia. Ningún comunicado público demuestra un ataque práctico contra P-256.

> Me llama la atención que nadie sabe el motivo y aun así ya hay fecha límite. Con rumores así, como el [apagón del 17 de noviembre](/bulo-apagon-17-noviembre/), yo me quedaría con lo confirmado: hay un plazo real y no hay un ataque público.

## Qué hacer si administras un sitio

Revisa cada certificado de la cadena, no solo el tuyo. Si una CA usa P-256, pide a tu proveedor un certificado cuya cadena use otro algoritmo e instálalo antes de marzo. Cambiar la llave de tu servidor o activar el intercambio híbrido X25519MLKEM768 ayuda, pero no arregla la cadena.

Mozilla no ha fijado fecha de retiro y dice que no le compartieron los hallazgos. Let's Encrypt recomienda ECDSA de 384 bits o RSA de 3072 para certificados nuevos.

¿Sabrías decir hoy qué algoritmo usa la cadena de tu sitio más importante?

::: leccion
- Abre tu sitio en el navegador, mira la cadena del certificado y anota el algoritmo de cada CA, intermedias incluidas.
- Si alguna usa ECDSA P-256, escribe hoy a tu proveedor o CA y pide una cadena sin P-256 antes del 15 de marzo de 2027.
- Pon en tu calendario una revisión en enero para confirmar que el certificado nuevo ya está instalado.
- Anota qué sistemas tuyos dependen de P-256 para tener el inventario listo cuando se sepa más.
:::

::: fuentes Fuentes
- [Help Net Security: Chrome's March 2027 certificate change puts some website operators on a deadline](https://www.helpnetsecurity.com/2026/12/04/google-chrome-ca-trust-changes/)
- [The Hacker News: Google Chrome to Distrust P-256 CA Keys in March 2027](https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html)
- [The Register: CTO at UK cyber-agency says there is an undisclosed issue with current cryptography](https://www.theregister.com/security/2026/12/03/cto-at-uk-cyber-agency-there-is-an-undisclosed-issue-with-current-cryptography-but-no-immediate-threat/5314346)
:::
