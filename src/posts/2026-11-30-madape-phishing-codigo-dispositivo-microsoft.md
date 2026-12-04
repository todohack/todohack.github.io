---
title: "MadApe: te roban Microsoft 365 sin pedir clave"
description: "El kit MadApe consigue acceso a Microsoft 365 sin pedir contraseña: usa el código de dispositivo. Cómo funciona y cómo bloquearlo hoy."
gancho: "Entraron a tu correo sin que escribieras tu clave"
gancho_texto: "El kit MadApe usa la página real de Microsoft y un código de dispositivo para saltarse hasta el 2FA."
tags: [phishing, identidad, defensa]
relacionados: [zimbra-cambiar-clave-no-saca-intruso, contrasenas-2fa-y-passkeys, es-phishing-lee-las-cabeceras]
---

Un PDF llega a tu correo. Dice que alguien te compartió un archivo de SharePoint con una factura. Haces clic, ves un botón de «Abrir archivo» y un código en pantalla. Te mandan a microsoft.com, la página de verdad, y escribes el código. No pusiste ninguna contraseña. Y aun así, alguien más acaba de entrar a tu correo.

## Qué es MadApe

Es un kit de phishing (un paquete listo para montar páginas falsas) que descubrió el equipo de inteligencia de amenazas de Group-IB. Lo llaman MadApe por el nombre de la página de login de su panel de control. Ninguna de sus páginas pide contraseña.

Abusa de una función legítima de Microsoft: el inicio de sesión con código de dispositivo. Existe para aparatos que casi no tienen teclado, como una sala de conferencias o una herramienta de línea de comandos.

## Cómo funciona el truco

El kit le pide un código a Microsoft y te lo muestra. Tú lo escribes en la página oficial y apruebas el acceso. Mientras tanto, el servidor del atacante le pregunta a Microsoft si ya autorizaste y, cuando lo haces, recoge los tokens: las «llaves temporales» que dan acceso a tu correo y tus archivos. A veces también un token de renovación.

¿Y el segundo factor? Según Group-IB, un inicio de sesión así completado puede cumplir también los requisitos de MFA. La víctima misma hace ese paso.

> Lo que me llamó la atención es que la página es auténtica. Todo el entrenamiento de «mira la dirección antes de poner tu clave» no ayuda cuando la dirección es la correcta. Yo enseñaría otra regla: si no iniciaste tú una conexión desde un aparato, no escribas ningún código.

## Lo que se sabe del montaje

<table><thead><tr><th>Dato</th><th>Según Group-IB</th></tr></thead><tbody><tr><td>Dominios raíz mapeados</td><td>155, con el kit en 97</td></tr><tr><td>Registrador más usado</td><td>Dynadot, 86,4 % de los analizados</td></tr><tr><td>Idiomas de los señuelos</td><td>Al menos nueve</td></tr><tr><td>Plantillas</td><td>SharePoint, OneDrive, Teams, Adobe Acrobat, DocuSign</td></tr><tr><td>Panel más antiguo visto</td><td>19 de agosto de 2026</td></tr></tbody></table>

Los nombres de los adjuntos hablan de pagos, facturas y contratos. Además, antes del código aparece una prueba de «soy humano» que deja a los escáneres de seguridad viendo solo ese desafío. Group-IB no atribuyó la campaña a ningún grupo conocido.

## Qué hacer

Si administras Microsoft 365 y nadie en tu organización usa ese flujo, se puede bloquear con una política de acceso condicional. Group-IB sugiere revisar primero en los registros de Entra quién lo usa de verdad y probar la política en modo de solo reporte. Si alguien ya escribió un código, hay que revocar sesiones y tokens, y revisar reglas de bandeja de entrada y reenvíos. Las bases de un buen segundo factor siguen en [Contraseñas, 2FA y passkeys](/contrasenas-2fa-y-passkeys/), pero aquí no bastan solas.

::: leccion
- No escribas un código de dispositivo para ver un documento, factura o mensaje de voz: ese flujo no es para eso.
- Si no iniciaste tú la conexión desde un programa o aparato, cancela la pantalla y avisa a tu equipo de seguridad.
- Si administras Microsoft 365, revisa en los registros de Entra quién usa el flujo de código de dispositivo y bloquéalo con acceso condicional donde no haga falta.
- Si ya escribiste un código en un sitio dudoso, pide que revoquen tus sesiones y revisa reglas de bandeja y reenvíos de tu correo.
:::

::: fuentes Fuentes
- [Help Net Security: MadApe phishing kit steals Microsoft 365 access without ever asking for a password](https://www.helpnetsecurity.com/2026/11/30/madape-phishing-kit-microsoft-365-device-code/)
- [Group-IB: MadApe](https://www.group-ib.com/blog/madape/)
:::
