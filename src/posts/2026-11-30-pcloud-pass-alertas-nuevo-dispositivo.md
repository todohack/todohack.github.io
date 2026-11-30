---
title: "pCloud Pass: alertas de nuevo equipo pese al 2FA"
description: "Usuarios de pCloud Pass recibieron avisos de un dispositivo desconocido aun con 2FA. Qué se sabe, qué no y cómo proteger tu bóveda de contraseñas."
gancho: "Tu gestor de contraseñas avisa de un equipo que no es tuyo"
gancho_texto: "pCloud Pass confirmó un ataque tras alertas de acceso, incluso con 2FA activo. Lo confirmado, lo que falta y qué hacer hoy."
tags: [cuentas, defensa, identidad]
---

Llega un correo: «un dispositivo nuevo se conectó a tu cuenta». Lo raro es que tienes la verificación en dos pasos (2FA) activada. Y el dispositivo se llama «pd».

Eso les pasó la semana pasada a usuarios de **pCloud Pass**, el gestor de contraseñas de la empresa suiza pCloud. Lo contaron en Reddit y la empresa terminó confirmando un ciberataque.

## Lo que se sabe

pCloud dice que el ataque fue «contenido rápidamente». Según su comunicado, «un pequeño número» de correos de usuarios de Pass quedó expuesto y se hicieron intentos de inicio de sesión. El sistema avisó automáticamente a esas direcciones. El almacenamiento en la nube de pCloud, afirma, no se vio afectado.

Los usuarios reportaron que el dispositivo «pd» se conectaba desde direcciones IP que, según ellos, pertenecen a la propia infraestructura de pCloud en Luxemburgo. Algunos recibieron el aviso sin haber usado nunca Pass. Uno lo recibió en un correo ligado a una cuenta de almacenamiento que había pedido borrar casi un año antes.

<table><thead><tr><th>Pregunta</th><th>Estado</th></tr></thead><tbody><tr><td>¿Hubo ataque?</td><td>Confirmado por pCloud</td></tr><tr><td>¿Se expusieron correos?</td><td>Sí, según pCloud, «un pequeño número»</td></tr><tr><td>¿Cómo entraron?</td><td>Sin explicar</td></tr><tr><td>¿Cómo esquivaron el 2FA?</td><td>Sin explicar</td></tr><tr><td>¿Se llevaron bóvedas cifradas?</td><td>pCloud no lo ha dicho</td></tr></tbody></table>

## La pregunta que queda abierta

¿Cómo salta alguien el 2FA? pCloud no lo explica ni dice cuándo ocurrió la intrusión o cuánto duró. También señaló que la IA acelera el descubrimiento de fallas en el software, pero no dijo que este ataque la usara.

La empresa asegura que contraseñas y notas están cifradas en el dispositivo del usuario y solo se abren con la contraseña maestra. Eso protege mucho, pero no responde si alguien copió bóvedas cifradas. Con una copia, un atacante puede probar contraseñas maestras en su propia computadora, sin límites de intentos ni 2FA. Pasó con el robo de copias de bóvedas de LastPass en 2022, ligado después a robos de criptomonedas por contraseñas maestras débiles o repetidas.

Un detalle más: el botón «Abrir configuración» de los correos apuntaba a un servidor que parece de pruebas (passqa1.pcloud.com). Con alertas así, desconfía de cualquier enlace y entra siempre escribiendo la dirección tú mismo.

> Me llama la atención que el aviso automático fue lo que delató el incidente, no la empresa. Y que el tema del mes son los gestores: mSecure y [1Password](/1password-cuenta-github-empleado/) también tuvieron incidentes. Yo cambiaría hoy mi contraseña maestra si fuera corta.

::: leccion
- Si usas pCloud Pass, revisa la lista de dispositivos conectados y cambia la contraseña maestra, sobre todo si es corta o la usas en otro sitio.
- Haz tu contraseña maestra una frase larga y única, que no uses en ningún otro lugar.
- Nunca des tu contraseña maestra ni tus palabras de recuperación por correo, teléfono o chat: pCloud dice que jamás las pide.
- No abras enlaces de alertas; entra a la app o al sitio escribiendo la dirección.
- Activa passkeys o 2FA en el correo ligado a tu gestor.
:::

::: fuentes Fuentes
- [BleepingComputer: pCloud confirms password manager hack after suspicious login alerts](https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/)
- [The Hacker News: pCloud Password Manager Hit by Cyber Attack Involving Email Address Exposure and Login Attempts](https://thehackernews.com/2026/11/pcloud-password-manager-hit-by-cyber.html)
:::
