---
title: "Anatomía de Melissa: el virus que se mandaba solo"
description: Un documento de Word y una macro de pocas líneas tumbaron el correo de cientos de empresas en 1999. Así funcionaba Melissa, pieza por pieza.
gancho: "Te llegó un documento de un compañero. Abrirlo era mandarlo a 50 personas más."
gancho_texto: "Melissa no rompió ninguna contraseña: usó Word, Outlook y la confianza entre colegas."
tags: [historia, malware, phishing]
relacionados: [efecto-mariposa-iloveyou, anatomia-cih-chernobyl-1998, es-phishing-lee-las-cabeceras]
---

Hay virus que impresionan por lo sofisticados. Melissa impresiona por lo contrario: era una macro de Word bastante simple. Lo brillante (y lo peligroso) fue que no necesitaba romper nada. Usaba las herramientas que todas las oficinas tenían abiertas y la confianza que nos tenemos entre compañeros.

Esta es la primera entrega de **Anatomía de un virus**: menos historia general y más desarmar la pieza para ver por qué funcionaba tan bien.

<ul class="ficha">
<li><b>Fecha</b><span>26 de marzo de 1999</span></li>
<li><b>Tipo</b><span>Virus de macro de Word que se enviaba por correo</span></li>
<li><b>Plataforma</b><span>Word 97/2000 y Outlook en Windows</span></li>
<li><b>Daño estimado</b><span>80 millones de dólares, según la acusación</span></li>
<li><b>Autor</b><span>David L. Smith, de Nueva Jersey</span></li>
</ul>

## Cómo se movía, paso a paso

<ol class="cadena">
<li><b>El cebo</b>Smith publicó un documento llamado <code>list.doc</code> en el grupo de noticias alt.sex, desde una cuenta de AOL robada. Prometía contraseñas para sitios de pornografía.</li>
<li><b>La macro se despierta</b>Al abrir el archivo en Word, la macro se ejecutaba y bajaba la configuración de seguridad de macros para que la próxima vez nadie preguntara nada.</li>
<li><b>Se queda a vivir</b>Se copiaba en la plantilla por defecto de Word. Desde ese momento, cada documento nuevo que creabas también llevaba el virus.</li>
<li><b>Se reenvía sola</b>Si la víctima usaba Outlook, el virus mandaba el documento a los primeros 50 contactos de la libreta, con un asunto que empezaba por «Important Message From» y el nombre de la víctima.</li>
<li><b>La firma</b>Si el minuto del reloj coincidía con el día del mes, escribía en el documento una cita de Los Simpson. No borraba archivos: su daño era el tráfico.</li>
</ol>

## Por qué era tan eficiente

<figure class="mapa">
<div class="mapa-centro"><b>Melissa</b><span>¿por qué voló tan rápido?</span></div>
<p class="mapa-rama"><b>Confianza</b>Llegaba desde la cuenta de alguien que conocías, con tu nombre en el asunto.</p>
<p class="mapa-rama"><b>Curiosidad</b>El primer cebo prometía contraseñas prohibidas. Los siguientes, un «mensaje importante».</p>
<p class="mapa-rama"><b>Monocultivo</b>Word y Outlook estaban en casi todas las oficinas. Un solo objetivo servía para todos.</p>
<p class="mapa-rama"><b>Crecimiento exponencial</b>Cada víctima escribía a 50 personas; en teoría, en dos saltos ya son 2.500.</p>
<p class="mapa-rama"><b>Persistencia</b>Al vivir en la plantilla, contagiaba cada documento nuevo.</p>
<p class="mapa-rama"><b>Defensas apagadas</b>Bajaba la seguridad de macros para no volver a pedir permiso.</p>
<figcaption>Ninguna de las seis piezas era nueva. Juntas, convertían cada correo en un multiplicador.</figcaption>
</figure>

El número que más me impresiona es ese 50. No suena a mucho, pero el crecimiento no es lineal: si cada persona que lo abre lo reenvía a 50, el segundo salto ya llega a miles y el tercero a decenas de miles. Por eso Melissa no se sintió como un virus que avanza, sino como una avalancha.

## Lo que pasó

El 29 de marzo, el CERT ya tenía reportes de 250 organizaciones. Según el FBI, más de 300 empresas y agencias tuvieron sus servidores de correo saturados y alrededor de un millón de cuentas se vieron afectadas. Microsoft suspendió su correo saliente durante unas cinco horas.

Smith fue arrestado el 1 de abril de 1999, gracias a una pista de AOL. Se declaró culpable y en 2002 lo condenaron a 20 meses de prisión federal y una multa de 5.000 dólares. Según varias fuentes, su condena tardó en llegar porque colaboró con el FBI en otras investigaciones. El nombre, según el FBI, venía de una bailarina de Florida.

## Lo que dejó

<table>
<thead><tr><th>En 1999</th><th>Hoy</th></tr></thead>
<tbody>
<tr><td>Las macros se ejecutaban casi sin preguntar</td><td>Office bloquea por defecto las macros de archivos que vienen de internet</td></tr>
<tr><td>Un programa podía leer la libreta de contactos y enviar correos</td><td>El correo avisa o bloquea cuando otro programa intenta enviar en tu nombre</td></tr>
<tr><td>«Si viene de un compañero, es seguro»</td><td>Sabemos que la cuenta de un conocido también puede estar comprometida</td></tr>
</tbody>
</table>

> Desde soporte técnico se entiende bien por qué funcionó: la gente no abre adjuntos por descuido, los abre porque parecen parte del trabajo. Melissa no atacó la tecnología, atacó la rutina.

::: leccion
- No habilites macros en documentos que llegan por correo o se descargan de internet, aunque el archivo te lo pida con insistencia.
- Un adjunto inesperado de un conocido merece una pregunta por otro canal antes de abrirlo.
- Si administras una red, deja el bloqueo de macros de Office activado por política, no a criterio de cada usuario.
:::

::: fuentes Fuentes
- [FBI: Melissa Virus](https://www.fbi.gov/history/famous-cases/melissa-virus)
- [Departamento de Justicia de EE. UU.: sentencia de David L. Smith (2002)](https://www.justice.gov/archive/criminal/cybercrime/press-releases/2002/melissaSent.htm)
- [Wikipedia: Melissa (computer virus)](https://en.wikipedia.org/wiki/Melissa_(computer_virus))
- [Securelist: The Melissa virus struck 6 years ago today](https://securelist.com/the-melissa-virus-struck-6-years-ago-today/29986/)
:::

---

**Anatomía de un virus:** Melissa (1999) · [CIH, el virus que borraba la BIOS (1998)](/anatomia-cih-chernobyl-1998/) · [Conficker, la botnet que nadie pudo apagar (2008)](/anatomia-conficker-2008/)
