---
title: "1Password: entraron por el GitHub de un empleado"
description: Un atacante usó la cuenta de GitHub de un empleado de 1Password para llegar a sus servidores. Las bóvedas quedaron a salvo, pero los correos de clientes no.
gancho: "Las contraseñas estaban a salvo. Tu correo, no tanto."
gancho_texto: "El gestor de contraseñas confirmó un acceso indebido. Su diseño protegió las bóvedas, pero el atacante se llevó lo necesario para un buen phishing."
tags: [identidad, devsecops]
relacionados: [easydns-llaves-aws-guardadas-brecha, pcloud-pass-dispositivo-desconocido-alerta, salesloft-drift-tokens-oauth]
---

El 25 de noviembre de 2026, 1Password, uno de los gestores de contraseñas más usados, publicó que un atacante había entrado en parte de sus sistemas. Lo empezaron a investigar el 19 de noviembre.

La puerta no fue un fallo en la aplicación. Fue **la cuenta corporativa de GitHub de un empleado**.

## Qué pasó

Con esa cuenta, el atacante llegó al código fuente y metió código malicioso en servicios internos, que luego descargaron datos administrativos de una parte de los clientes. También copió código de repositorios privados y llegó al sistema de integración y despliegue (CI/CD), donde se guardan secretos de infraestructura.

<table>
<thead><tr><th>Expuesto</th><th>No expuesto</th></tr></thead>
<tbody>
<tr><td>Nombres y correos de inicio de sesión</td><td>El contenido de las bóvedas</td></tr>
<tr><td>Identificadores de cuenta y fechas de acceso</td><td>Las llaves que protegen las bóvedas</td></tr>
<tr><td>Claves públicas y parámetros del protocolo de inicio de sesión</td><td>Contraseñas maestras y <em>Secret Keys</em> (1Password no las guarda)</td></tr>
<tr><td>Códigos de algunos correos de invitación y recuperación</td><td>Las apps y extensiones</td></tr>
</tbody>
</table>

1Password deshabilitó la cuenta, revocó el token robado, rotó credenciales y alargó los códigos de invitación y recuperación de seis dígitos a diez caracteres. Dice no haber visto cuentas tomadas con esos códigos y promete un análisis de causa raíz en las próximas semanas. Todavía no explicó cómo robaron el acceso al GitHub del empleado.

> Para mí, este caso deja dos lecciones a la vez. La buena: el diseño de "conocimiento cero" funcionó, porque lo que la empresa no guarda no se lo pueden robar. La incómoda: la cuenta de un desarrollador pesaba tanto como un servidor de producción.

## La lección

El código y el sistema que lo publica son parte del perímetro. Una cuenta de desarrollador con permiso para subir código a producción es, en la práctica, una llave maestra.

Y para los usuarios, el riesgo real ahora es el phishing: el atacante sabe que eres cliente de 1Password y tiene tu correo. Un mensaje falso de "recupera tu cuenta" suena mucho más creíble.

::: leccion
- Si usas 1Password, no tienes que cambiar nada en tu cuenta, pero desconfía de correos, mensajes o llamadas sobre invitaciones o recuperación.
- Ningún gestor de contraseñas te pedirá tu contraseña maestra ni tu Secret Key. Escríbelas solo en la app o en el sitio oficial que abras tú.
- Si administras repositorios: exige llaves físicas o passkeys en GitHub, usa tokens con permisos mínimos y caducidad corta, y revisa quién puede publicar a producción.
- Protege el CI/CD como protegerías producción: sus secretos abren todo lo demás.
:::

::: fuentes Fuentes
- [1Password: Update on our November 2026 security incident](https://1password.com/blog/update-on-nov-2026-security-incident)
- [AppleScoop: 1Password security incident, what was exposed and what to do](https://applescoop.org/story/1password-security-incident-november-2026-what-was-exposed-what-to-do)
:::
