---
title: "OpenEMR: atacado un día después de revelar sus fallos"
description: "Atacantes fueron por los fallos de OpenEMR, un sistema de expedientes médicos, un día después de publicarse. Qué se sabe y qué revisar hoy."
gancho: "Un día después de publicar los fallos, ya los atacaban"
gancho_texto: "Las trampas de VulnCheck registraron más de 1000 ataques a OpenEMR desde el día siguiente a la revelación."
tags: [vulnerabilidades, parcheo, web]
relacionados: [php2shell-rce-en-php, toolshell-sharepoint]
---

El 8 de noviembre se publicó el primer lote de fallos de OpenEMR. El 9, ya había alguien probándolos. Un día. Ese fue todo el margen.

OpenEMR es un programa gratuito y de código abierto para llevar expedientes médicos y administrar consultorios. Según las fuentes, lo usan unos 100 000 proveedores de salud.

## Qué pasó

La firma VulnCheck, que asigna números CVE (los identificadores públicos de fallos), reveló muchos de estos fallos en noviembre. Además, puso servidores trampa con OpenEMR vulnerable en internet. Son los llamados *honeypots*: equipos falsos que sirven para ver quién ataca y cómo.

El resultado: más de 1000 ataques entre el 9 y el 27 de noviembre contra ocho fallos. Los medios discrepan en el origen: BleepingComputer habla de 14 direcciones IP en siete países; The Register y The Hacker News, de 12.

<table><thead><tr><th>Dato</th><th>Lo que reportan las fuentes</th></tr></thead><tbody><tr><td>Primera revelación</td><td>8 de noviembre</td></tr><tr><td>Primer ataque visto</td><td>9 de noviembre</td></tr><tr><td>Ataques registrados</td><td>más de 1000 (1053 según BleepingComputer)</td></tr><tr><td>Direcciones atacantes</td><td>12 a 14, según el medio</td></tr><tr><td>Versión que los corrige</td><td>OpenEMR 8.5.0</td></tr></tbody></table>

## ¿Qué buscaban?

Robar credenciales y dejar puertas traseras. En un caso, el atacante pasó de sacar las claves de la base de datos a instalar una *webshell* (una página que permite dar órdenes al servidor) en menos de cuatro minutos. Otro dejó un acceso por SSH cuando los permisos se lo permitieron.

VulnCheck sugiere que algunos usaban herramientas hechas con IA, pero eso es una sospecha, no algo confirmado.

Un detalle importante: los ataques que se contaron fueron contra las trampas. Las fuentes no mencionan clínicas comprometidas ni pacientes afectados. Tampoco había, hasta el 4 de diciembre, ningún fallo en el catálogo de explotados de CISA.

> Me llama la atención el reloj: antes se hablaba de semanas para parchear, y aquí la ventana fue de horas. Yo dejaría de preguntarme «¿me tocará?» y revisaría primero si mi sistema médico está expuesto a internet sin necesidad.

## Qué cambia para ti

El patrón se repite: se publica el fallo y los atacantes corren. Lo vimos con [php2shell](/php2shell-rce-en-php/), donde solo actualizar lo corrige. Si administras un sistema así, el parche no puede esperar al próximo mantenimiento. Y si no lo administras, pregunta a tu clínica quién lo hace.

El CTO de VulnCheck, Jacob Baines, lo resumió así: «Si lo expones a internet, reconsidera esa decisión».

::: leccion
- Si usas OpenEMR, actualiza a la versión 8.5.0.
- Si no puedes actualizar hoy, quita el acceso directo desde internet.
- Busca webshells y llaves SSH desconocidas en servidores que estuvieron expuestos.
- Cambia las claves de base de datos si hubo exposición.
- Pon en tu calendario revisar avisos de seguridad cada semana, no cada mes.
:::

::: fuentes Fuentes
- [BleepingComputer: OpenEMR healthcare software bugs exploited for credential theft](https://www.bleepingcomputer.com/news/security/openemr-healthcare-software-bugs-exploited-for-credential-theft/)
- [The Register: Attackers batter open source medical record system a day after bugs disclosed](https://www.theregister.com/security/2026/12/04/attackers-batter-open-source-medical-record-system-a-day-after-bugs-disclosed/5314810)
- [The Hacker News: Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks](https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html)
:::
