---
title: "LifeStance: te escriben los extorsionadores, no la clínica"
description: "Un grupo extorsionador escribió a pacientes de LifeStance con un enlace a datos robados a un proveedor. Qué se sabe, qué no y cómo no caer en la trampa."
gancho: "Los extorsionadores escriben a los pacientes"
gancho_texto: "Tras una brecha en un proveedor de LifeStance, el grupo Redwire mandó correos a pacientes con un enlace a sus datos."
tags: [extorsion, privacidad, phishing]
relacionados: [doordash-datos-robados-herramientas-ia, salesloft-drift-tokens-oauth]
---

Imagina que estás en terapia. Una mañana te llega un correo que no es de tu clínica: es de un grupo de extorsionadores, y trae un enlace para «descargar tus datos».

Eso les pasó a algunos pacientes de LifeStance Health, un proveedor de salud mental de Estados Unidos con más de 575 clínicas en 35 estados. El grupo se llama Redwire.

## Qué pasó

Según Malwarebytes, Redwire dice haber robado cerca de 2,1 millones de registros. LifeStance confirmó una brecha, pero no en sus propios sistemas: un tercero accedió a datos guardados en los sistemas de un proveedor. Según los reportes, ese proveedor se encargaba del contacto con pacientes y no tenía acceso a los expedientes clínicos.

Redwire habría pedido dinero a cambio de no publicar los archivos. Según TechCrunch, citado por Malwarebytes, LifeStance no ha pagado.

## ¿Y por qué le escriben al paciente?

Porque es presión. Si la empresa no paga, el grupo busca que sus clientes se asusten y reclamen. Los mensajes, además, parecen salir de cuentas de correo comprometidas, lo que los hace lucir más creíbles.

<table><thead><tr><th>Tema</th><th>Lo que dice LifeStance</th><th>Lo que dice Redwire</th></tr></thead><tbody><tr><td>Datos</td><td>Nombres, teléfonos y correos, más «otros datos limitados»</td><td>Más de 2 millones de registros, con reseñas, encuestas y citas</td></tr><tr><td>Datos sensibles</td><td>Sin señales de números de seguro social, pólizas, datos financieros ni expedientes</td><td>Dice tener aseguradoras y fechas de citas</td></tr><tr><td>Alcance</td><td>Sigue investigando cuántos pacientes</td><td>Cifra sin confirmar</td></tr></tbody></table>

Las cifras no calzan del todo: el artículo habla de unos 2,1 millones en un lugar y de más de 2 millones en otro. Tómalo como estimación del grupo, no como dato confirmado.

> Lo que me llamó la atención es que el error de fondo no estaba en la clínica, sino en dónde terminaron sus datos. Y un dato así de pequeño (nombre, teléfono y proveedor de terapia) alcanza para una estafa muy creíble. Yo revisaría qué proveedores guardan copias de mis datos, no solo qué hace mi empresa.

Ese patrón ya lo vimos cuando una integración de terceros abrió decenas de cuentas en [Salesloft Drift](/salesloft-drift-tokens-oauth/): la puerta no era la casa principal, era la del vecino con llave.

## Qué hacer si recibes uno

No respondas ni hagas clic. Si el mensaje dice ser de tu clínica, entra por su sitio oficial o llama a un número que ya tengas. LifeStance dice que no pide datos sensibles por llamadas, mensajes o correos no solicitados.

Después de una brecha vienen los correos de seguimiento que usan los datos filtrados para parecer reales. Si alguien te menciona a tu terapeuta, eso no prueba que sea legítimo.

::: leccion
- No abras enlaces de correos que digan tener «tus datos filtrados», aunque mencionen cosas reales sobre ti.
- Verifica cualquier aviso de brecha entrando directo al sitio oficial de la empresa, no desde el correo.
- Usa un correo alias o secundario para clínicas y servicios de salud.
- Pregunta a tus proveedores de servicios sensibles quién más guarda tus datos.
- Avisa a familiares que reciban mensajes parecidos: el miedo es el anzuelo.
:::

::: fuentes Fuentes
- [Malwarebytes: Extortion gang emails LifeStance patients a link to leaked data](https://www.malwarebytes.com/blog/data-breaches/2026/12/extortion-gang-emails-lifestance-patients-a-link-to-leaked-data)
:::
