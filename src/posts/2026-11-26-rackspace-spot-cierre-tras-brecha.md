---
title: "Rackspace Spot: hackearon la nube y la cerraron"
description: Tras una intrusión de 22 horas, Rackspace decidió cerrar su nube Spot y dio a los clientes dos semanas para irse. La lección: ten un plan para salir.
gancho: "Tu proveedor de nube sufrió un ataque. Su solución fue apagar el servicio."
gancho_texto: "Rackspace no arregló Spot: lo cerró. Sus clientes tienen hasta el 8 de diciembre para sacar todo."
tags: [nube, continuidad]
relacionados: [caida-microsoft-365-noviembre, deepseek-base-de-datos-expuesta, jaguar-land-rover-ciberataque]
---

Normalmente, después de un ciberataque, la empresa limpia, parcha, pide disculpas y sigue. Rackspace hizo algo distinto: **cerró el servicio**.

Rackspace Spot era una nube barata para correr aplicaciones en Kubernetes. Funcionaba por subasta: pujabas por capacidad sobrante y podías ahorrar hasta un 90 %, a cambio de aceptar interrupciones. Muchos equipos pequeños y proyectos personales vivían ahí.

## Qué pasó

<table>
<thead><tr><th>Fecha</th><th>Hecho</th></tr></thead>
<tbody>
<tr><td>17 nov</td><td>Con una credencial comprometida, atacantes entran a partes de Spot durante casi 22 horas</td></tr>
<tr><td>18 nov</td><td>Rackspace se entera porque un cliente da la alarma, y bloquea la consola</td></tr>
<tr><td>21 nov</td><td>El servicio vuelve tras una larga caída</td></tr>
<tr><td>24 nov</td><td>Rackspace anuncia que cerrará Spot</td></tr>
<tr><td>8 dic, 17:00 (hora central de EE. UU.)</td><td>Cierre definitivo: lo que siga corriendo se borra</td></tr>
</tbody>
</table>

Durante la intrusión, los atacantes se hicieron pasar por usuarios legítimos, crearon contenedores en clústeres de clientes y pudieron leer sus *Secrets* de Kubernetes, es decir, contraseñas de bases de datos, llaves de API y tokens que las aplicaciones guardan ahí. Según el cofundador de Platform9, que desarrolló Spot con Rackspace, la entrada fue un sistema de monitoreo con una credencial comprometida. Rackspace dice que Spot estaba separado de su infraestructura principal y que no encontró acceso a otros sistemas.

> Lo que más me llama la atención no es el ataque, sino la respuesta. Dos semanas para mudar todo es muy poco tiempo, y le recuerda a cualquiera que "la nube" es la computadora de otro, que también puede apagarla.

## Dos lecciones en una

La primera es técnica: si un atacante pudo leer tus Secrets, **todas** esas credenciales están quemadas, aunque no veas abuso. Rackspace pidió tratar como comprometidos tokens, kubeconfigs y Secrets, y rotarlos.

La segunda es de continuidad: ¿cuánto tardarías en sacar tus datos y tus aplicaciones si tu proveedor cierra mañana? Para muchos clientes de Spot, la respuesta llegó con fecha límite.

::: leccion
- Si un proveedor sufre una brecha que tocó tus secretos, rótalos todos: contraseñas de bases de datos, llaves de API y tokens. No esperes a ver abuso.
- Guarda los secretos en un gestor dedicado y con permisos mínimos, no como texto en la configuración de la aplicación.
- Ten respaldos de tus datos fuera del proveedor y prueba que puedes restaurarlos en otro lado.
- Usa herramientas portables (contenedores, infraestructura como código) para poder mudarte en días, no en meses.
- Antes de elegir un servicio muy barato, pregúntate qué pasa si desaparece.
:::

::: fuentes Fuentes
- [BleepingComputer: Rackspace shuts down Spot cloud platform after security breach](https://www.bleepingcomputer.com/news/security/rackspace-shuts-down-spot-cloud-platform-after-security-breach/)
- [The Register: Rackspace pulls plug on Spot cloud service after security breach](https://www.theregister.com/cyber-crime/2026/11/26/rackspace-pulls-plug-on-spot-cloud-service-after-security-breach/5312352)
- [Techzine: Rackspace discontinues Rackspace Spot following a security incident](https://www.techzine.eu/news/security/146054/rackspace-discontinues-rackspace-spot-following-a-security-incident/)
:::
