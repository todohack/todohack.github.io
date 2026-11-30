---
title: "pCloud Pass: alertas de un dispositivo «pd» desconocido"
description: "Usuarios de pCloud Pass vieron dispositivos desconocidos en sus cuentas aun con 2FA. Qué se sabe, qué no y qué revisar en tu gestor de contraseñas."
gancho: "Un dispositivo «pd» entró a su gestor de claves"
gancho_texto: "pCloud Pass confirmó un ataque tras alertas de dispositivos desconocidos, incluso con 2FA. Qué se sabe y qué revisar hoy."
tags: [cuentas, identidad, defensa]
relacionados: [1password-cuenta-github-empleado, contrasenas-2fa-y-passkeys, microsoft-authenticator-authmask]
---

Llega una alerta: un dispositivo nuevo se conectó a tu gestor de contraseñas. Tú no fuiste. Y tenías la verificación en dos pasos (2FA) activada.

Eso les pasó la semana pasada a usuarios de **pCloud Pass**, el gestor de contraseñas de pCloud. Lo contaron en Reddit y la empresa terminó confirmando un ataque.

## Qué vieron los usuarios

Las alertas hablaban de un dispositivo llamado «pd». Según BleepingComputer y The Hacker News, se conectaba desde direcciones IP que pertenecen a la infraestructura de pCloud en Luxemburgo. Es decir, parecía venir de adentro y no de un atacante cualquiera.

Hubo más rarezas. Algunas personas recibieron la alerta sin haber usado nunca pCloud Pass. Una la recibió en un correo ligado a una cuenta de almacenamiento que había pedido borrar casi un año antes. Además, un usuario reportó que el botón «Open settings» del correo llevaba a un servidor que parece de pruebas (sin verificar por completo).

## Qué dice pCloud

pCloud afirma que el ataque fue «prontamente contenido», que se expusieron los correos de «un pequeño número» de usuarios y que hubo intentos de inicio de sesión. Asegura que el almacenamiento en la nube no se vio afectado y que las contraseñas guardadas no se comprometieron, porque se cifran en tu dispositivo y solo se abren con la contraseña maestra.

<table><thead><tr><th>Dato</th><th>Estado</th></tr></thead><tbody><tr><td>Correos expuestos</td><td>Confirmado por pCloud («un pequeño número»)</td></tr><tr><td>Contraseñas y notas robadas</td><td>pCloud dice que no</td></tr><tr><td>Cómo entraron los atacantes</td><td>No revelado</td></tr><tr><td>Cuántos usuarios y cuándo</td><td>No revelado</td></tr><tr><td>Si copiaron bóvedas cifradas</td><td>No aclarado</td></tr></tbody></table>

## La pregunta que queda abierta

¿Cómo se coló un dispositivo con 2FA activa? Nadie lo ha explicado. Tampoco si los inicios de sesión tuvieron éxito. Lo único claro es lo que falta por decir.

> Me llama la atención que la empresa no dijera si se copiaron las bóvedas cifradas. Si alguien se las llevó, puede intentar adivinar la contraseña maestra en su propia computadora, sin límites de intentos ni 2FA. Por eso una contraseña maestra larga importa más que cualquier alerta.

El caso llega semanas después de que 1Password contara que entraron por la cuenta de GitHub de un empleado (lo contamos en [/1password-cuenta-github-empleado/](/1password-cuenta-github-empleado/)) y mSecure pidiera cambiar claves tras el robo de una copia cifrada de su base. Tres gestores, tres sustos en un mes. Ninguno significa que dejes de usar uno: significa que no lo dejes sin vigilancia.

::: leccion
- Revisa hoy la lista de dispositivos conectados a tu gestor de contraseñas y cierra los que no reconozcas.
- Si recibes una alerta de inicio de sesión que no fue tuya, cambia la contraseña maestra entrando por la app, no por el botón del correo.
- Usa una contraseña maestra larga, una frase de varias palabras que no uses en ningún otro sitio.
- Desconfía de correos que pidan tu contraseña maestra o tus palabras de recuperación: pCloud dice que nunca las pide.
:::

::: fuentes Fuentes
- [BleepingComputer: pCloud confirms password manager hack after suspicious login alerts](https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/)
- [The Hacker News: pCloud Password Manager Hit by Cyber Attack Involving Email Address Exposure and Login Attempts](https://thehackernews.com/2026/11/pcloud-password-manager-hit-by-cyber.html)
:::
