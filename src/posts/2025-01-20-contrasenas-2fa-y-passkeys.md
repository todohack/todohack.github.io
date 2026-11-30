---
title: "Contraseñas, 2FA y passkeys: protege tus cuentas en 20 minutos"
description: Tres cambios sencillos que frenan la mayoría de robos de cuentas, explicados para que cualquiera pueda aplicarlos hoy.
gancho: "Veinte minutos hoy te ahorran perder tu cuenta mañana."
gancho_texto: "Tres cambios sencillos frenan la mayoría de robos de cuentas. Ninguno requiere ser experto."
tags: [identidad, cuentas, basico]
relacionados: [madape-phishing-codigo-dispositivo-microsoft, pcloud-pass-dispositivo-desconocido-alerta, microsoft-authenticator-authmask]
---

## Casi nadie te hackea: te encuentran la llave

Cuando se roba una cuenta, la imagen mental suele ser un genio con capucha rompiendo defensas. La realidad es más aburrida: casi siempre usaron una contraseña **reutilizada o filtrada**. Con tres cambios cierras esa puerta, y no necesitas Kali ni laboratorio. Esto sirve para ti, tu familia y tu equipo.

## 1. Comprueba si tus datos ya se filtraron

Entra en [Have I Been Pwned](https://haveibeenpwned.com "Have I Been Pwned") y escribe tu correo. Te dirá en qué filtraciones conocidas aparece.

> Si sale en alguna, no entres en pánico. Significa que esa contraseña ya no es secreta. Cámbiala en ese sitio y en cualquier otro donde la hayas repetido.

## 2. Usa un gestor de contraseñas

Nadie puede recordar una contraseña distinta y fuerte para cada sitio. Un gestor lo hace por ti: tú recuerdas una sola contraseña maestra y él guarda las demás cifradas.

Opciones populares:

- **Bitwarden**: gratuito, de código abierto y sincroniza entre dispositivos.
- **KeePassXC**: gratuito, de código abierto y funciona sin conexión, con tu base de datos en un archivo local.
- El gestor integrado de tu navegador o de tu sistema, que es mucho mejor que repetir contraseñas.

Para la contraseña maestra usa una frase: cuatro o cinco palabras al azar que no formen una frase conocida.

```text
Débil:  Pedro2024!
Fuerte: lámpara-río-tostada-nube-piano
```

Es más larga, más fácil de recordar y mucho más difícil de adivinar.

## 3. Activa la verificación en dos pasos (2FA)

Aunque alguien consiga tu contraseña, el segundo factor le cierra el paso. Actívalo primero en tus cuentas más importantes: correo, banco y redes sociales.

De más débil a más fuerte:

1. SMS: mejor que nada, pero vulnerable al robo del número de teléfono (*SIM swapping*).
2. App de autenticación (Google Authenticator, Microsoft Authenticator, Aegis…): genera códigos de 6 dígitos que cambian cada 30 segundos.
3. Llave física o passkey: la opción más fuerte, porque no se puede robar con un sitio falso.

> Guarda los códigos de recuperación que te dan al activar 2FA, en tu gestor o impresos en un lugar seguro. Si pierdes el teléfono, son tu forma de volver a entrar.

## 4. Bonus: prueba las passkeys

Las passkeys sustituyen la contraseña por una llave criptográfica guardada en tu teléfono o computadora, que desbloqueas con tu huella, tu cara o tu PIN.

- No hay nada que escribir, así que no hay nada que te puedan robar con un correo falso.
- Ya las admiten Google, Microsoft, Apple y muchos otros servicios. Búscalas en la configuración de seguridad de tu cuenta.

::: leccion
- Revisa Have I Been Pwned y cambia las contraseñas filtradas o repetidas.
- Una contraseña distinta por sitio, guardada en un gestor; tú solo recuerdas la maestra.
- Activa 2FA en correo, banco y redes, mejor con app o llave que con SMS.
- Guarda tus códigos de recuperación antes de necesitarlos.
- Donde puedas, cambia a passkeys: resisten el phishing.
:::

---

Empieza ahora por lo más rápido: abre Have I Been Pwned con tu correo principal. Y comparte esta guía con alguien de tu familia; probablemente sea el mejor favor de ciberseguridad que le puedes hacer hoy.
