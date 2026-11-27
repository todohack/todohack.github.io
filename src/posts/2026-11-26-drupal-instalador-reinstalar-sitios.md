---
title: "Drupal: el instalador que permitía reinstalar tu sitio"
description: Una falla en install.php de Drupal permitía tomar sitios reinstalándolos. Al día siguiente del parche ya había ataques. Qué hacer si tu web usa Drupal.
gancho: "El archivo que usaste una vez para instalar tu sitio podía servir para borrarlo."
gancho_texto: "Drupal publicó el parche un 18 de noviembre. El 19 ya había sitios atacados."
tags: [vulnerabilidades, web]
---

Casi nadie piensa en el instalador de su sitio después del primer día. Se usa una vez, se configura todo y se olvida. Pero el archivo sigue ahí.

El 18 de noviembre de 2026, Drupal publicó el aviso SA-CORE-2026-017 por una falla en `install.php`, el instalador que viene con el núcleo. Bajo ciertas condiciones, un atacante podía usarlo para **intentar reinstalar Drupal** sobre un sitio en funcionamiento, lo que puede terminar en la toma del sitio o en ejecución remota de código.

## Del parche al ataque: un día

<table>
<thead><tr><th>Fecha</th><th>Qué pasó</th></tr></thead>
<tbody>
<tr><td>18 nov</td><td>Drupal publica el parche (CVE-2026-132165), riesgo "altamente crítico"</td></tr>
<tr><td>19 nov, 19:00 UTC</td><td>El equipo de seguridad recibe reportes de explotación en sitios reales</td></tr>
</tbody>
</table>

Las versiones corregidas son 10.6.22, 11.3.22 y 11.4.13. Las ramas anteriores (11.2.x, 10.5.x, Drupal 8 y 9) ya no reciben soporte, y Drupal 10 completo llega al fin de su vida el 9 de diciembre de 2026.

Un dato curioso: la falla la encontró una herramienta automatizada de análisis de código abierto de Anthropic, junto con varios miembros de la comunidad.

> Me quedo con lo rápido que se cerró la ventana. Entre "sale el parche" y "hay ataques" pasó un día. Quien deja la actualización para el fin de semana ya llega tarde.

## La lección

Los archivos de instalación, configuración y prueba que quedan en un servidor son superficie de ataque, aunque nadie los use. Y si el servidor web puede modificar su propio archivo de configuración, cualquier falla tiene más margen para hacer daño: Drupal indica que impedir que el servidor escriba en `settings.php` bloquea algunas rutas de explotación.

::: leccion
- Si tu sitio usa Drupal, actualiza ya a 10.6.22, 11.3.22 u 11.4.13, o superior.
- Si no puedes actualizar hoy, sigue la guía oficial para proteger `install.php` y quita al servidor web el permiso de escritura sobre `settings.php`.
- Si estás en una versión sin soporte, planifica la migración: no habrá parche para ti.
- Revisa cualquier sitio web: borra o bloquea instaladores, archivos de prueba y paneles que ya no uses.
- Si sospechas que te atacaron, revisa si el sitio fue reinstalado o si aparecieron usuarios administradores nuevos.
:::

::: fuentes Fuentes
- [Drupal: SA-CORE-2026-017, Drupal core highly critical remote code execution](https://www.drupal.org/sa-core-2026-017)
- [BleepingComputer: Drupal patches critical RCE flaw, warns exploits may surface quickly](https://bleepingcomputer.com/news/security/drupal-patches-critical-rce-flaw-warns-exploits-may-surface-quickly)
:::
