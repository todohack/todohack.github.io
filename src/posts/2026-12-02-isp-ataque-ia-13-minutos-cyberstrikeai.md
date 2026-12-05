---
title: "Un ISP hackeado en 13 minutos con ayuda de IA"
description: "Microsoft detalla cómo entraron a un proveedor de internet y llegaron a tres servidores en 13 minutos. Qué se sabe de la IA y qué revisar hoy."
gancho: "13 minutos de un servidor a tres"
gancho_texto: "Microsoft detalla una intrusión rápida a un proveedor de internet. La IA pudo ayudar, pero las defensas que fallaron son las de siempre."
tags: [ia, vulnerabilidades, defensa]
relacionados: [doordash-datos-robados-herramientas-ia, espionaje-dirigido-por-ia, college-board-ia-cambios-de-contrasena]
---

Trece minutos. Ese fue el tiempo, según Microsoft, entre el primer comando recuperado y la tercera puerta trasera plantada en los servidores de un proveedor de internet.

## Qué pasó

Microsoft describió una intrusión en un proveedor de internet (ISP) cuyo nombre no se ha revelado. Los atacantes entraron por una aplicación PHP hecha a medida, en un servidor Linux. De ahí sacaron los datos de acceso a una base de datos y consultaron registros de abonados: teléfonos, nombres, direcciones y ubicaciones de conexión.

A los 13 minutos del primer comando recuperado ya habían subido «web shells» a tres servidores vecinos. Una web shell es un archivo pequeño que da control remoto del servidor desde el navegador. Las notas no dan cifra de registros robados.

## ¿Lo hizo una IA?

Es la pregunta del caso. Microsoft relaciona la actividad con CyberStrikeAI, un marco de pruebas de penetración con IA. Pero aclara que la evidencia no demuestra autonomía total.

Lo que sí observó: cambios muy rápidos de cuentas y nombres de servicio tras cada fallo, una herramienta modificada sobre la marcha y un rodeo por otro servidor pocos minutos después de que una conexión directa fallara. Según Microsoft, la IA «pudo haber acelerado» esos ajustes. El vínculo con la herramienta se basa en infraestructura compartida y no está confirmado quién operaba la consola.

<table><thead><tr><th>Confirmado por Microsoft</th><th>Sin confirmar</th></tr></thead><tbody><tr><td>Entrada por una aplicación PHP a medida</td><td>Cuánto hizo la IA y cuánto una persona</td></tr><tr><td>Datos de abonados consultados</td><td>Cuántos registros se robaron</td></tr><tr><td>Tres servidores con web shells en 13 minutos</td><td>Quién operaba la consola</td></tr><tr><td>Siete intrusiones más con ritmo parecido</td><td>Si todas son del mismo actor</td></tr></tbody></table>

## Una herramienta que también se hackea

Otra pieza de la semana: la firma danesa Baldur mostró que ARTEX, otra herramienta ofensiva con IA usada por criminales, puede caer en su propia trampa. La engañaron con un DNS falso para que se escaneara a sí misma y, tras varios intentos, ejecutó un script que le dio una conexión inversa a los investigadores. Según el reporte, todo corría en el mismo contenedor. Y según Microsoft, el actor cambió su consola por una versión modificada de ARTEX.

> Me llama la atención que Microsoft hable de técnicas «en gran parte conocidas». Lo nuevo es el ritmo, no los trucos. Yo revisaría primero qué cuentas de servicio pueden hablar con otros servidores y qué tráfico de salida está permitido.

## Qué cambia para ti

Si esto se parece a otros casos recientes, como [la campaña de espionaje dirigida por IA](/espionaje-dirigido-por-ia/), es porque la IA recorta el tiempo para reaccionar. Con 13 minutos no hay guardia que llegue a mirar una alerta a mano. Las medidas que Microsoft recomienda son las básicas, aplicadas de verdad.

::: leccion
- Parchea las aplicaciones expuestas a internet, empezando por las hechas a medida.
- Dale a cada cuenta de servicio solo los permisos que necesita.
- Limita qué servidores pueden conectarse hacia afuera.
- Alerta cuando haya muchos comandos fallidos y reintentos seguidos.
- Si encuentras una intrusión, aísla los equipos sin borrarlos, rota claves y revoca tokens.
:::

::: fuentes Fuentes
- [The Hacker News: Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html)
- [BleepingComputer: AI pentest tool used to breach ISP’s Linux servers, steal customer data](https://www.bleepingcomputer.com/news/security/ai-pentest-tool-used-to-breach-isps-linux-servers-steal-customer-data/)
- [The Register: ARTEX may be dangerous, but it's also dumb enough to hack itself](https://www.theregister.com/security/2026/11/30/artex-may-be-dangerous-but-its-also-dumb-enough-to-hack-itself/5313498)
:::
