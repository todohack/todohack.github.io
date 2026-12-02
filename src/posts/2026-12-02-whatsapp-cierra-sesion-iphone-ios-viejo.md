---
title: "WhatsApp saca de sesión a iPhones con iOS viejo"
description: "WhatsApp cerrará sesión en iPhones con iOS viejo porque basta visitar una web para infectarlos. Qué se sabe, qué no y cómo revisar el tuyo hoy."
gancho: "Tu iPhone viejo puede infectarse con solo abrir una web"
gancho_texto: "WhatsApp cerrará sesión en iPhones sin actualizar. Revisa tu versión de iOS y la de tu familia hoy."
tags: [parcheo, privacidad, malware]
relacionados: [efecto-mariposa-blaster-patch-tuesday]
---

Imagina abrir una página web desde tu iPhone, sin descargar nada y sin tocar ningún botón extra. Y que con eso alguien tome control del teléfono. Eso es lo que WhatsApp advirtió esta semana, y por eso empezó a sacar a usuarios de su cuenta.

## Qué anunció WhatsApp

La aplicación está cerrando la sesión de iPhones con versiones viejas de iOS cuando detecta señales de compromiso. Para volver a entrar, hay que actualizar. A quienes tienen una versión vulnerable les sale un aviso dentro de la app.

En las próximas semanas, **todos los usuarios con una iOS vulnerable tendrán que actualizar**, aunque no se haya detectado ningún ataque. Las cuentas nuevas también exigirán una versión segura.

El jefe global de WhatsApp, Kunal Shah, lo resumió así: «Actualiza tu iOS hoy. Ayuda a tus papás y amigos a actualizar el suyo».

## ¿Entonces WhatsApp tiene un fallo?

No. La empresa insiste en que no es una vulnerabilidad de WhatsApp. El problema está en el sistema operativo viejo del iPhone. Y ese detalle importa: una vez que el teléfono está comprometido, el atacante puede llegar a cualquier app que haya en él, no solo a WhatsApp.

> Lo que me llamó la atención es que una app de mensajes haga de guardia: obliga a actualizar porque el riesgo ya no está en ella sino en el teléfono entero. Yo revisaría primero los iPhone de la familia que nadie actualiza.

## Qué se sabe y qué no

WhatsApp no nombró la vulnerabilidad, a los atacantes ni el número de víctimas. Lo que sí se conoce de antes: dos kits de ataque que funcionan desde el navegador, llamados Coruna y DarkSword, han apuntado a iPhones desactualizados. Según BleepingComputer, entre quienes los usaron hay grupos de espionaje respaldados por Estados y también cibercriminales. Telegram también mostró avisos similares; su fundador, Pavel Durov, dijo que los iPhone «están siendo hackeados a gran escala», sin dar detalles.

<table><thead><tr><th>Kit</th><th>iOS que ataca</th><th>Activo desde</th></tr></thead><tbody><tr><td>Coruna</td><td>13 a 17.2.1</td><td>Febrero de 2025</td></tr><tr><td>DarkSword</td><td>18.4 a 18.7</td><td>Al menos noviembre de 2025</td></tr></tbody></table>

WhatsApp no confirmó que sean estos kits los usados ahora. Es el contexto más probable, no una confirmación.

## Cómo revisar tu iPhone

Ve a Ajustes > General > Actualización de software. Si tu iPhone ya no recibe la última versión, instala la actualización más reciente que sí admita. Un detalle de Help Net Security: quien se quedó en iOS 18 puede estar protegido si instala sus parches más nuevos, sin saltar a iOS 26.

Si sospechas que el teléfono ya fue infectado, restablecerlo de fábrica es el último recurso. Borra todo, así que haz respaldo antes.

Es el mismo patrón de siempre: el fallo ya tiene parche y el daño llega a quien no lo instala, como pasó con los gusanos que dieron origen al [Patch Tuesday](/efecto-mariposa-blaster-patch-tuesday/).

::: leccion
- Abre Ajustes > General > Actualización de software y instala la última versión disponible.
- Activa las actualizaciones automáticas para no depender de acordarte.
- Revisa el iPhone de tus papás, abuelos o hijos: probablemente nadie lo actualiza.
- No uses iPhones con jailbreak: dejan de recibir protección.
- Haz un respaldo antes de cualquier restablecimiento de fábrica.
:::

::: fuentes Fuentes
- [BleepingComputer: WhatsApp blocks logins on iPhones running older iOS versions](https://www.bleepingcomputer.com/news/security/whatsapp-blocks-logins-on-iphones-running-older-ios-versions/)
- [Help Net Security: WhatsApp starts logging out iPhone users on older iOS versions](https://www.helpnetsecurity.com/2026/12/02/whatsapp-ios-update-iphone-malware/)
- [SecurityWeek: Telegram, WhatsApp Urge Users to Immediately Update Older iPhones](https://www.securityweek.com/telegram-whatsapp-urge-users-to-immediately-update-older-iphones/)
:::
