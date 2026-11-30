---
title: "easyDNS: guardó las llaves AWS de 550 clientes y las robaron"
description: "Atacantes entraron a la cuenta AWS de easyDNS y se llevaron llaves de clientes y hashes de correo. Qué pasó y cómo rotar tus llaves hoy."
gancho: "Le diste tu llave de AWS a un proveedor. ¿Quién la cuida?"
gancho_texto: "easyDNS perdió llaves AWS de clientes y hubo usos no autorizados. Así se rota una llave y se revisa la cuenta."
tags: [cloud, cuentas, defensa]
relacionados: [salesloft-drift-tokens-oauth, 1password-cuenta-github-empleado]
---

Un cliente de easyDNS notó movimientos raros en su cuenta de AWS. No había perdido su contraseña ni caído en un phishing. La llave que él mismo le había dado a su proveedor de dominios ya estaba en manos ajenas.

## Qué pasó

easyDNS es un registrador de dominios canadiense que también ofrece DNS y correo (easyMail). Su integración easyRoute53 permite que el cliente guarde en el panel una llave de acceso de AWS para que easyDNS actualice sus registros en Route 53.

Según BleepingComputer, los atacantes entraron un miércoles 25 de noviembre por un sistema interno de monitoreo. Ese día copiaron tablas de la base de clientes y leyeron llaves de AWS. La empresa se enteró el jueves 26 por la mañana, cuando clientes reportaron usos no autorizados de sus llaves. Esa tarde confirmó la entrada y contuvo el ataque.

## ¿Cómo entraron?

El fundador, Mark E. Jeftovic, explicó que usaron ese sistema de monitoreo para ejecutar comandos en varios servidores. Ya está apagado y el camino, sellado. The Hacker News, en cambio, no detalla cómo llegaron a la cuenta de AWS.

<table><thead><tr><th>Dato</th><th>Cifra o detalle</th></tr></thead><tbody><tr><td>Clientes avisados al inicio</td><td>unos 550, con unas 600 llaves propias y 150 de subcuentas</td></tr><tr><td>Cuentas de correo con hash expuesto</td><td>28.941 buzones en 14.780 dominios</td></tr><tr><td>Claves SMTP en un archivo antiguo</td><td>6.413</td></tr><tr><td>Usuarios notificados después</td><td>unos 100.000 activos</td></tr></tbody></table>

También se vieron nombres, direcciones, teléfonos y datos parciales de facturación, como los últimos cuatro dígitos de la tarjeta. La empresa dice que no se llevaron números completos de tarjeta, contraseñas del panel ni llaves de su API REST.

## El detalle que agrava todo

Los hashes del correo (la versión «revuelta» de la contraseña) estaban guardados con SHA-256 sin sal. Eso permite descifrar con rapidez las contraseñas débiles. Hoy usan SHA-512-CRYPT con sal única, pero eso solo protege hacia adelante.

Una llave robada sirve hasta que alguien la revoca. Qué daño haga depende de sus permisos: una limitada a Route 53 toca registros DNS; una amplia toca mucho más. Ya vimos algo parecido con [Salesloft Drift](/salesloft-drift-tokens-oauth/): la llave que un tercero ya tenía dentro.

> Me llama la atención que la llave de un cliente dependiera de que el proveedor protegiera bien un sistema interno. Yo revisaría primero cuántas llaves de larga vida tengo repartidas fuera de mi cuenta, y no las guardaría con permisos amplios.

¿Y si hoy mismo revisas cuántas llaves tuyas viven en manos de otros?

::: leccion
- Si usas easyRoute53, crea una llave nueva, actualiza tus aplicaciones y luego desactiva y borra la vieja.
- Revisa en AWS el historial de CloudTrail, usuarios y roles de IAM que no creaste, recursos en todas las regiones y la facturación.
- Da a cada llave solo los permisos que necesita; AWS recomienda roles y credenciales temporales en vez de llaves de larga vida.
- Cambia la contraseña de easyMail y la de cualquier sitio donde la repetiste.
- Haz el cambio de contraseña del panel que easyDNS exige en tu próximo inicio de sesión.
:::

::: fuentes Fuentes
- [The Hacker News: easyDNS Breach Exposes Customer AWS Keys and Mail Password Hashes](https://thehackernews.com/2026/11/easydns-breach-exposes-customer-aws.html)
- [BleepingComputer: easyDNS data breach exposes customer personal info, AWS keys](https://www.bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys/)
:::
