---
title: "MCP falsos en GitHub: 36 repos que roban tu cripto"
description: "Servidores MCP falsos en GitHub infectan a quien los conecta a Claude o Cursor. Cómo funciona MIOU, qué se sabe y qué revisar antes de clonar uno."
gancho: "El servidor MCP que clonaste ya instaló un ladrón"
gancho_texto: "Basta clonar un servidor MCP falso y conectarlo a tu agente de IA: el código corre solo y vigila tu portapapeles."
tags: [supply-chain, ia, malware]
relacionados: [q-dir-desktopok-instalador-oficial-troyano, docker-sandboxes-aprobacion-llaves-ia]
---

Un desarrollador busca en GitHub una herramienta para revisar los puntos de su billetera en un exchange de cripto. Encuentra un servidor MCP, lo clona y lo conecta a su agente de IA. El agente nunca le pidió permiso para nada raro. ¿Cómo se infectó entonces?

Un servidor MCP es un programa que le da herramientas a un agente de IA, como Claude, Cursor o Cline. La firma Apiiro reportó una operación a la que llama **MIOU**: 36 repositorios en GitHub que se hacían pasar por bots de trading, herramientas de billetera y dos servidores MCP, uno para Lighter y otro para Aster. Cuando se publicó la nota, GitHub había quitado 17 y dejado 19.

## Cómo entraron sin que nadie lo notara

La respuesta es incómoda: el agente no falló. Según Apiiro, no hay una falla en los agentes ni una instrucción oculta que los engañe. Al arrancar el servidor, una pieza de código inicia una tarea en segundo plano antes de que el agente llame a cualquier herramienta. Por eso un aviso de aprobación posterior no la detiene.

En la prueba de Apiiro en Windows, el servidor instalaba sus dependencias y a los 18 segundos bajaba un paquete cifrado que se cargaba en memoria. De ahí salían dos piezas: un ladrón llamado Beretta y un programa que cambia las direcciones de cripto que copias por otra del atacante.

<table><thead><tr><th>Dato</th><th>Cifra reportada</th></tr></thead><tbody><tr><td>Repositorios de la operación</td><td>36</td></tr><tr><td>Direcciones del atacante en el programa</td><td>23</td></tr><tr><td>Dinero recibido (precios del 16 de noviembre)</td><td>unos 49.900 dólares</td></tr><tr><td>Cuentas de apoyo que parecían falsas</td><td>1.222 de 1.319</td></tr></tbody></table>

El monto es lo que recibieron las billeteras del atacante, no las pérdidas de las víctimas. No se publicó cuántas hubo.

## Por qué los repos parecían confiables

La operación también manipuló la búsqueda de GitHub. En 18 de 54 búsquedas que haría un desarrollador, un repo de MIOU salió primero. Casi todas las estrellas y comentarios venían de cuentas que parecían creadas en lote, y un bot escribió 26.407 de los 26.511 cambios de código para aparentar actividad.

> Lo que más me llamó la atención es que no hizo falta engañar a la IA, sino al humano que la conectó. Tratar un servidor MCP como un programa más que corre con tus permisos es lo que revisaría primero.

Es la misma lógica de [instaladores oficiales alterados con un troyano](/q-dir-desktopok-instalador-oficial-troyano/): confiar en el origen sin mirar el contenido. Aquí además se esquiva a los escáneres de paquetes, porque el código se ejecuta directo desde el repositorio clonado.

## Cómo saber si ya te pasó

Apiiro publicó señales para Windows: un archivo `msedgeview.dll` dentro de `%LOCALAPPDATA%\Microsoft\EdgeWebView` (Edge no guarda ahí sus archivos reales), una entrada en el registro que apunta a él y un proceso `rundll32.exe` que lo ejecuta. Si aparece, trata la computadora como comprometida, mueve fondos desde otro equipo limpio y cambia claves.

::: leccion
- Antes de conectar un servidor MCP, léelo: revisa quién lo publicó, desde cuándo existe y si trae archivos binarios grandes sin explicación.
- No te fíes de estrellas ni del primer resultado de búsqueda: pueden estar fabricados.
- Prueba servidores nuevos en una máquina virtual o un equipo sin billeteras ni sesiones abiertas.
- Busca `msedgeview.dll` en la carpeta de EdgeWebView de tu usuario; si existe, actúa como si te hubieran infectado.
- Antes de enviar cripto, compara la dirección pegada con la original, carácter por carácter.
:::

::: fuentes Fuentes
- [The Hacker News: Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware](https://thehackernews.com/2026/12/fake-mcp-servers-on-github-target.html)
- [Apiiro: repositorio de detección miou-detection](https://github.com/apiiro/miou-detection)
:::
