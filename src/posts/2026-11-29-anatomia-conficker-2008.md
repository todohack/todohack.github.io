---
title: "Anatomía de Conficker: el gusano que nadie podía apagar"
description: Conficker infectó millones de PC con un fallo ya parchado y buscaba órdenes en 50.000 dominios al día. Así funcionaba, pieza por pieza.
gancho: "Para apagarlo había que bloquear 50.000 dominios. Cada día."
gancho_texto: "Conficker obligó a registros de dominios de medio mundo a trabajar juntos para que su dueño no tomara el control."
tags: [historia, malware, parcheo]
relacionados: [efecto-mariposa-blaster-patch-tuesday, anatomia-cih-chernobyl-1998, efecto-mariposa-gusano-morris]
---

En enero de 2009, aviones de la Marina francesa se quedaron en tierra porque no podían descargar sus planes de vuelo. La causa no era un ataque dirigido: era un gusano que se aprovechaba de un fallo de Windows parchado tres meses antes.

Conficker es mi caso favorito para explicar una botnet, porque cada pieza de su diseño responde a una pregunta muy concreta: ¿cómo hago para que nadie me pueda apagar?

<ul class="ficha">
<li><b>Primera variante</b><span>21 de noviembre de 2008</span></li>
<li><b>Tipo</b><span>Gusano que formaba una botnet</span></li>
<li><b>Fallo usado</b><span>MS08-067, en el servicio Servidor de Windows</span></li>
<li><b>Equipos infectados</b><span>Entre 9 y 15 millones en enero de 2009 (estimado)</span></li>
<li><b>Origen probable</b><span>Ucrania, según el grupo que lo combatió</span></li>
</ul>

## Cómo funcionaba, paso a paso

<ol class="cadena">
<li><b>Entra por la red</b>Aprovechaba MS08-067 para ejecutarse en equipos Windows sin parchar. Microsoft había publicado un parche de emergencia el 23 de octubre de 2008, pero en enero de 2009 cerca del 30 % de las PC seguían sin aplicarlo.</li>
<li><b>Prueba contraseñas</b>Las variantes posteriores intentaban entrar a las carpetas administrativas de la red con un diccionario de contraseñas débiles.</li>
<li><b>Salta por USB</b>También se copiaba en memorias USB con un archivo de ejecución automática manipulado, así llegaba a redes que no estaban conectadas a internet.</li>
<li><b>Se defiende</b>Desactivaba las actualizaciones automáticas y Windows Defender, cerraba procesos de seguridad y bloqueaba el acceso a sitios de antivirus.</li>
<li><b>Espera órdenes</b>Cada día calculaba una lista de nombres de dominio para buscar instrucciones. Su dueño solo necesitaba registrar uno. Las últimas variantes además se pasaban actualizaciones entre equipos infectados, de igual a igual.</li>
</ol>

## Por qué era tan eficiente

<figure class="mapa">
<div class="mapa-centro"><b>Conficker</b><span>¿por qué no se podía apagar?</span></div>
<p class="mapa-rama"><b>La puerta abierta</b>El parche existía, pero millones de equipos no lo tenían.</p>
<p class="mapa-rama"><b>Tres caminos</b>Red, contraseñas débiles y memorias USB: si uno fallaba, quedaban dos.</p>
<p class="mapa-rama"><b>Autodefensa</b>Apagaba las actualizaciones y el antivirus que podían quitarlo.</p>
<p class="mapa-rama"><b>Mando imposible de cortar</b>De 250 dominios diarios en la primera variante a elegir 500 de una lista de 50.000 en las siguientes.</p>
<p class="mapa-rama"><b>Criptografía seria</b>Las órdenes iban firmadas: nadie más podía darle instrucciones a la botnet.</p>
<p class="mapa-rama"><b>De igual a igual</b>Las variantes finales se actualizaban entre equipos infectados, sin servidor central.</p>
<figcaption>Cada pieza cerraba una vía para detenerlo. Por eso hizo falta una respuesta global.</figcaption>
</figure>

La parte de los dominios es la que más me gusta explicar. Una botnet clásica tiene una dirección fija para recibir órdenes: la bloqueas y se acabó. Conficker cambiaba de dirección todos los días y elegía entre decenas de miles de posibilidades. Para cortarle el mando había que adelantarse y bloquear o registrar todos esos dominios antes que su dueño.

## La respuesta: el «Conficker Cabal»

El 12 de febrero de 2009, Microsoft y empresas de seguridad formaron el Conficker Working Group, conocido informalmente como el Conficker Cabal. Al día siguiente, Microsoft ofreció 250.000 dólares de recompensa por información sobre los autores.

El grupo descifró el algoritmo que generaba los dominios y, con la ayuda de registros de todo el mundo, bloqueó o registró por adelantado los que el gusano iba a buscar. Según su propio informe, el mayor logro fue impedir que el autor tomara el control de la botnet. También reconocieron su punto débil: debieron enfocarse antes en limpiar los equipos infectados.

Durante semanas se temió lo que pasaría el 1 de abril de 2009, fecha en que una variante empezaría a buscar órdenes. No hubo catástrofe. La variante E terminó instalando un programa de spam y un falso antivirus, el uso más concreto que se le conoce. Entre las víctimas estuvieron la Marina francesa, el Ministerio de Defensa británico, unas 800 computadoras de hospitales en Sheffield y alrededor de 100 equipos del ejército alemán.

Diez años después seguía vivo: en 2019 se estimaba que todavía quedaban unos 500.000 equipos infectados en el mundo.

## Lo que dejó

<table>
<thead><tr><th>En 2008</th><th>Hoy</th></tr></thead>
<tbody>
<tr><td>Parches que se instalaban «cuando hubiera tiempo»</td><td>Actualizaciones automáticas y ventanas de parcheo cortas</td></tr>
<tr><td>Ejecución automática de memorias USB</td><td>Windows ya no ejecuta solo lo que trae una memoria</td></tr>
<tr><td>Cada empresa defendiéndose sola</td><td>Grupos de respuesta coordinada entre empresas, registros y gobiernos</td></tr>
</tbody>
</table>

::: leccion
- Aplica los parches críticos en días, no en meses: Conficker vivió de un fallo ya corregido.
- Usa contraseñas fuertes también en cuentas de servicio y administración de la red, no solo en las personales.
- Desactiva la ejecución automática de dispositivos extraíbles y escanea las memorias USB antes de abrirlas.
:::

::: fuentes Fuentes
- [Wikipedia: Conficker](https://en.wikipedia.org/wiki/Conficker)
- [ICANN: Conficker summary and review (2010)](https://new.icann.org/en/about/staff/security/conficker-summary-review-07may10-en.pdf)
- [Dark Reading: Combating Conficker, what worked, what didn't](https://www.darkreading.com/attacks-breaches/combating-conficker-what-worked-what-didn-t)
- [Conficker Working Group: archivo de materiales](https://www.senki.org/operators-security-toolkit/security-organizations/conficker-working-group-archive-of-materials/)
:::

---

**Anatomía de un virus:** [Melissa (1999)](/anatomia-melissa-1999/) · [CIH, el virus que borraba la BIOS (1998)](/anatomia-cih-chernobyl-1998/) · Conficker, la botnet que nadie pudo apagar (2008)
