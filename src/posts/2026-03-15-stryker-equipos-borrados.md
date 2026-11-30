---
title: "Stryker: equipos borrados en todo el mundo en un solo día"
description: Sin ransomware y sin pedir rescate, el objetivo era destruir. Así se protege la consola capaz de borrar toda tu flota de equipos.
gancho: "Borraron equipos en todo el mundo sin usar malware."
gancho_texto: "Stryker no encontró ransomware ni malware. La pista apunta a la consola que administra los equipos."
tags: [wiper, hacktivismo, identidad]
relacionados: [efecto-mariposa-stuxnet, anatomia-cih-chernobyl-1998, ms-coop-llamada-mesa-de-ayuda]
---

Imagina llegar a la oficina, encender la laptop y encontrarte con una pantalla vacía y el logo de un grupo de hackers. Ni un archivo. Ni una nota pidiendo dinero. Eso vivieron los empleados de **Stryker**, una de las grandes empresas de tecnología médica, el 11 de marzo de 2026.

Lo que más me llamó la atención de este caso no fue el tamaño del golpe, sino que nadie pidió rescate. Estamos acostumbrados a que detrás de cada ataque haya alguien queriendo cobrar. Aquí no: el objetivo era romper.

## Qué pasó

Stryker sufrió una caída global en su entorno de Microsoft. Los equipos aparecieron borrados y con la firma de Handala, un grupo prohiraní que se atribuyó el ataque.

Handala asegura haber borrado más de 200.000 equipos, servidores y móviles, y haberse llevado 50 TB de datos. Ojo con esas cifras: las dio el propio grupo y nadie las ha confirmado. Stryker, por su parte, dijo que no encontró ransomware ni malware y que el incidente está contenido. La agencia de ciberseguridad de Estados Unidos (CISA) lo está investigando.

## Cómo pudo pasar

El método exacto no se ha hecho público. Pero hay una pista que dice mucho: borraron equipos a lo grande **sin usar malware**.

Las empresas grandes administran sus equipos desde una consola central. Desde ahí instalan programas, aplican actualizaciones y, si alguien pierde una laptop, la borran a distancia para que nadie lea sus datos. Es una herramienta pensada para proteger. El problema es que, si alguien entra a esa consola con una cuenta robada, puede pulsar "borrar" sobre toda la empresa a la vez.

> La misma herramienta que te permite cuidar diez mil equipos con un clic también te permite destruirlos con un clic. Quien controla la consola, controla la flota.

Por eso este tipo de ataque es tan difícil de frenar: para el sistema no hay nada extraño. Un administrador está usando una función legítima. Solo que no es el administrador.

## Lo que yo revisaría mañana mismo

Si administras equipos en tu empresa, este caso deja una pregunta incómoda: ¿cuántas personas pueden borrar todos los equipos de golpe, y qué tan difícil sería robarles la cuenta?

::: leccion
- Protege las consolas de administración con una verificación en dos pasos que no se pueda engañar con phishing, como una llave física.
- Exige que **dos personas** aprueben cualquier acción masiva, como borrar o reiniciar cientos de equipos.
- Configura una alarma: cientos de borrados en pocos minutos nunca es normal.
- Guarda copias de seguridad desconectadas de la red y ten un plan para reinstalar equipos en masa.
- Recuerda que no solo te atacan por dinero: la salud y la defensa son objetivos por motivos políticos.
:::

::: fuentes Fuentes
- [TechCrunch: Stryker hack, pro-Iran hacktivist group Handala says it is behind attack](https://techcrunch.com/2026/03/11/stryker-hack-pro-iran-hacktivist-group-handala-says-it-is-behind-attack/)
:::

---

Haz la prueba en tu trabajo: pregunta quién puede borrar los equipos a distancia. Si la respuesta te sorprende, ya sabes por dónde empezar.
