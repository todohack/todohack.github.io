---
title: "El parche de Windows que rompió inicios de sesión"
description: Las actualizaciones de noviembre de Windows cierran una falla grave pero rompieron la autenticación de algunos sistemas con NTLM. Por qué pasa y qué hacer.
gancho: "Instalaste el parche de seguridad. Ahora la mitad de tus usuarios no puede entrar."
gancho_texto: "Microsoft endureció NTLM para cerrar una falla grave. Los sistemas que lo implementaban mal dejaron de funcionar."
tags: [parcheo, identidad]
relacionados: [microsoft-authenticator-authmask, caida-microsoft-365-noviembre, efecto-mariposa-blaster-patch-tuesday]
---

Es el dilema clásico de cualquier administrador: aplicar el parche de seguridad o esperar a ver si rompe algo. Este mes, con Windows, pasaron las dos cosas.

## Qué pasó

Las actualizaciones de seguridad de noviembre de 2026 corrigen CVE-2026-118737, una falla de ejecución remota de código en el componente RPC de Windows, de severidad alta, que un atacante sin credenciales podía aprovechar sin que nadie hiciera clic. Parte de la corrección es un endurecimiento de la firma en NTLM, un protocolo de autenticación antiguo que todavía usan muchos sistemas.

El 25 de noviembre, Microsoft confirmó el efecto secundario: algunos equipos parchados tienen **fallos de autenticación**. Afecta sobre todo a proxies de autenticación de terceros, soluciones de inicio de sesión único (SSO) y herramientas de empaquetado de aplicaciones. Según Microsoft, el problema está en productos que no implementan NTLM correctamente.

## Lo que recomienda Microsoft

<table>
<thead><tr><th>Plazo</th><th>Medida</th></tr></thead>
<tbody>
<tr><td>Corto plazo</td><td>Un valor de registro (<code>ClientAllowUnsignedNtlm</code>) que relaja la nueva exigencia. Microsoft avisa que podría eliminarlo más adelante</td></tr>
<tr><td>Mediano plazo</td><td>Comprobar si la aplicación puede usar Kerberos en lugar de NTLM</td></tr>
<tr><td>Largo plazo</td><td>Pedir al fabricante una actualización que cumpla el protocolo</td></tr>
</tbody>
</table>

Microsoft no recomienda desinstalar el parche, y tiene sentido: la falla que corrige es grave.

> Este caso me parece un buen recordatorio de que la deuda técnica también se paga en seguridad. NTLM lleva años siendo señalado como un protocolo que conviene abandonar, y cada endurecimiento rompe lo que se quedó atrás.

## La lección

Parchar no es solo instalar: es probar. Y los protocolos viejos que "todavía funcionan" son los primeros en romperse cuando se cierra una puerta.

::: leccion
- Prueba las actualizaciones en un grupo pequeño de equipos antes de desplegarlas a toda la empresa, pero sin dejar pasar semanas.
- Haz inventario de qué sistemas dependen de NTLM y planifica moverlos a Kerberos.
- Si aplicas el valor de registro temporal, documéntalo y ponle fecha de retiro: un parche a medias olvidado es una puerta abierta.
- Pide a tus fabricantes de SSO, proxies y herramientas de terceros que confirmen compatibilidad con los cambios de NTLM.
:::

::: fuentes Fuentes
- [BleepingComputer: Microsoft confirms authentication issues after November updates](https://bleepingcomputer.com/news/microsoft/microsoft-confirms-authentication-issues-after-november-updates)
:::
