---
title: "Zimbra: cambiar la clave no saca al intruso"
description: "Un permiso oculto en Zimbra deja al atacante en tu buzón aunque cambies la contraseña. Qué halló Rapid7, qué sigue sin parche y cómo revisarlo."
gancho: "Cambias la clave y el intruso sigue en tu correo"
gancho_texto: "En Zimbra, un permiso oculto sobrevive al cambio de contraseña y al cierre de sesiones."
tags: [correo, vulnerabilidades, cuentas]
relacionados: [madape-phishing-codigo-dispositivo-microsoft]
---

Cambias la contraseña. Cierras todas las sesiones. Respiras. Y el intruso sigue leyendo tu correo.

Eso describe Rapid7 en una investigación publicada el 2 de diciembre sobre Zimbra Collaboration Suite, un servidor de correo y calendario que las organizaciones instalan en sus propios equipos.

## ¿Cómo se queda el atacante?

Zimbra tiene un permiso llamado `loginAs`. Sirve para que una cuenta abra el buzón de otra usando **sus propias credenciales**. Es útil para asistentes o soporte.

Según Rapid7, un script que corra dentro de la sesión web de la víctima puede darle ese permiso a una cuenta del atacante. Esa cuenta entra después con su propia clave, así que no depende de la sesión ni de la contraseña de la víctima. El permiso queda guardado en el directorio LDAP del servidor y, en las pruebas, la vista de delegados de la interfaz clásica no lo mostraba.

El atacante necesita antes una forma de ejecutar ese script. Rapid7 reporta cuatro fallos de «XSS almacenado» (código que se ejecuta al abrir un correo o una invitación de calendario). Tres se corrigieron en la versión 10.1.21; el cuarto, CVE-2026-93648, no tiene arreglo público.

> Lo que me llamó la atención es el hábito que rompe: «cambié la clave y listo». Aquí el error es creer que el acceso vive en la contraseña, cuando vive en una regla del servidor. Yo revisaría los permisos del buzón, no solo las credenciales.

## Qué está arreglado y qué no

<table><thead><tr><th>Hallazgo</th><th>Estado según Rapid7</th></tr></thead><tbody><tr><td>loginAs por GrantRights (CVE-2026-50054)</td><td>Bloqueado en 10.1.20</td></tr><tr><td>loginAs por vía antigua (CVE-2026-137843, 8.1)</td><td>Sin arreglo público</td></tr><tr><td>XSS en calendario (CVE-2026-93648, 9.3)</td><td>Sin arreglo público</td></tr><tr><td>Tres XSS más (9.3)</td><td>Corregidos en 10.1.21</td></tr></tbody></table>

La versión 10.1.22, del 2 de diciembre, solo arregla fallos de NGINX. Y actualizar no borra permisos creados antes. Existen pruebas de concepto públicas, pero Rapid7 no reporta ataques reales con estos hallazgos.

## Cómo saber si ya te lo dejaron

Un administrador puede listar las cuentas con ese permiso. Rapid7 propone ejecutar, como usuario `zimbra`, el comando `zmprov -l sa '(zimbraACE=*loginAs)'`. Luego se compara cada resultado con las delegaciones aprobadas.

La idea es parecida a la de [MadApe](/madape-phishing-codigo-dispositivo-microsoft/): un acceso que sobrevive a la contraseña porque nunca la usó.

::: leccion
- Si usas Zimbra propio, actualiza a la versión más reciente y anota que cinco hallazgos siguen sin arreglo público.
- Lista las cuentas con permiso `loginAs` y borra las que nadie aprobó.
- Tras un buzón comprometido, no te quedes en cambiar la clave: revisa también reglas de reenvío (Sieve) y permisos.
- Desconfía de invitaciones de calendario inesperadas, sobre todo si piden «proponer nueva hora».
:::

::: fuentes Fuentes
- [The Hacker News: New Unpatched Zimbra Flaw Lets Hackers Keep Mailbox Access Even After Password Resets](https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html)
- [Rapid7: Calendar Forgery and Stored XSS in Zimbra (Part 2)](https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2/)
:::
