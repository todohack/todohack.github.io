---
title: "Q-Dir y DesktopOK: el instalador oficial traía un RAT"
description: "Los instaladores de Q-Dir y DesktopOK en su sitio oficial fueron alterados para meter un troyano en Python. Qué se sabe y cómo revisar tu computadora."
gancho: "Bajaste el programa del sitio oficial. Traía un intruso."
gancho_texto: "Q-Dir y DesktopOK repartieron un troyano desde su web. Comparar un hash lo habría delatado."
tags: [supply-chain, malware, defensa]
relacionados: [mcp-falsos-github-miou-robo-cripto, descargas-falsas-anuncios-hoy, portales-descarga-adware-instaladores]
---

## Todo normal, y un intruso por detrás

Descargas Q-Dir desde la página oficial. El instalador abre el programa y todo parece en orden. Mientras tanto, en segundo plano, baja otra cosa. ¿Cómo se infecta alguien que hizo todo bien?

Pasó con Q-Dir (un administrador de archivos) y DesktopOK (guarda la posición de tus iconos), dos utilidades de Windows del desarrollador Nenad Hrg. Según AhnLab (ASEC), los instaladores del sitio oficial SoftwareOK fueron alterados para incluir archivos maliciosos. La infección ocurrió al descargar desde la página oficial y también al actualizar programas ya instalados.

Ya vimos cómo el riesgo de las descargas pasó de los portales a los anuncios falsos en [/descargas-falsas-anuncios-hoy/](/descargas-falsas-anuncios-hoy/). Aquí ni siquiera hizo falta un sitio falso.

## Cómo funcionaba el truco

El instalador malicioso ejecutaba el programa legítimo, con la firma digital del desarrollador, para que nadie sospechara. Según el investigador Bert de Jong, el instalador alterado no estaba firmado y pesaba el doble que el original. En paralelo descargaba un paquete con su propio Python y un troyano de acceso remoto (RAT, un programa que da control a distancia de la computadora).

El RAT se instalaba en `C:\ProgramData\Microsoft\DeviceSync\b2` y se mantenía con una tarea programada. Podía ejecutar comandos, subir y bajar archivos y tomar capturas de pantalla. Además traía una lista de 1.206 nombres de procesos de antivirus y EDR (herramientas de defensa) para saber con qué se topaba.

<table><thead><tr><th>Dato</th><th>Detalle</th></tr></thead><tbody><tr><td>Versiones afectadas (ASEC)</td><td>Q-Dir 12.83, 12.84 y 12.85; DesktopOK 12.82 y 12.85</td></tr><tr><td>Persistencia</td><td>Tarea programada y entrada de inicio en el Registro</td></tr><tr><td>Qué hace</td><td>Comandos, archivos, capturas de pantalla</td></tr><tr><td>Causa de la alteración</td><td>Sin determinar</td></tr></tbody></table>

## Cómo se detectó, y qué falta saber

Microsoft Defender marcó binarios de Q-Dir el 9 de noviembre. El 12, De Jong hizo el primer reporte público. Según BleepingComputer, el desarrollador llegó a describir una detección como falso positivo. ASEC no sabe cómo se reemplazaron los archivos, y la investigadora Aura sospecha de la infraestructura de actualización, sin confirmar. El 23 de noviembre todavía advertían que el ataque seguía.

> Lo que me llama la atención es que la pista estaba a la vista: los hashes de los instaladores alterados no coincidían con los publicados en la página de descarga. Yo comparo el hash antes de instalar cualquier utilidad pequeña, aunque venga del sitio oficial. Y una firma válida en un archivo no garantiza que lo demás del paquete sea sano.

Un detalle incómodo: según ASEC, desinstalar el programa no elimina el RAT. Hay que buscarlo aparte.

::: leccion
- Si instalaste o actualizaste Q-Dir o DesktopOK en las últimas semanas, trata la computadora como comprometida, sin importar la versión.
- Busca la carpeta `DeviceSync\b2`, la tarea `\UPnp\MicrosoftEdge_dcntel` y la entrada `DeviceSyncUpdate_b2` en el inicio.
- Si encuentras algo, desconecta la computadora de la red y cambia tus contraseñas desde otro equipo.
- Antes de instalar, calcula el SHA-256 del archivo (`Get-FileHash` en PowerShell) y compáralo con el de la página oficial.
- Pregúntate qué utilidades pequeñas tienes instaladas solo por costumbre, y quita las que no usas.
:::

::: fuentes Fuentes
- [BleepingComputer: Q-Dir and DesktopOK Windows utilities compromised to push Python RAT](https://www.bleepingcomputer.com/news/security/q-dir-and-desktopok-windows-utilities-compromised-to-push-python-rat/)
- [AhnLab ASEC: Software Supply Chain Attack via the Official SoftwareOK Website](https://asec.ahnlab.com/en/96827/)
:::
