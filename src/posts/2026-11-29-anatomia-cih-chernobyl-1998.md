---
title: "Anatomía de CIH: el virus que esperaba un año para atacar"
description: CIH se escondía en los huecos de los programas y un 26 de abril borraba el disco y, en algunas placas, la BIOS. Así funcionaba, pieza por pieza.
gancho: "El archivo pesaba exactamente lo mismo. Por dentro, ya estaba infectado."
gancho_texto: "CIH esperó a una fecha, borró discos enteros y dejó computadoras que ya no encendían."
tags: [historia, malware]
relacionados: [anatomia-melissa-1999, anatomia-conficker-2008, efecto-mariposa-stuxnet]
---

La mayoría de los virus de los 90 eran molestos. CIH era otra cosa: el 26 de abril de 1999 dejó computadoras que ya no arrancaban, porque además de borrar el disco intentaba sobrescribir la BIOS, el pequeño programa de la placa base que se ejecuta antes que todo lo demás.

Por coincidencia, esa fecha era el aniversario del accidente nuclear de Chernóbil, y el virus quedó bautizado así para siempre.

<ul class="ficha">
<li><b>Primera aparición</b><span>1998</span></li>
<li><b>Tipo</b><span>Virus que infectaba programas ejecutables</span></li>
<li><b>Plataforma</b><span>Windows 95, 98 y ME</span></li>
<li><b>Gatillo</b><span>26 de abril (según la variante, el 26 de cada mes o el 26 de junio)</span></li>
<li><b>Autor</b><span>Chen Ing-hau, estudiante en Taiwán</span></li>
</ul>

## Cómo funcionaba, paso a paso

<ol class="cadena">
<li><b>Se esconde en los huecos</b>Los programas de Windows tienen espacios vacíos entre sus secciones. CIH partía su código y lo repartía en esos huecos, así que el archivo infectado conservaba exactamente su tamaño original.</li>
<li><b>Toma el control del sistema</b>En Windows 9x encontraba la forma de ejecutarse con el máximo nivel de privilegio, el del propio núcleo. Las versiones basadas en NT ya bloqueaban ese truco.</li>
<li><b>Se reparte en silencio</b>Desde ahí infectaba otros programas que se ejecutaban. No hacía nada visible: solo esperaba.</li>
<li><b>Llega la fecha</b>El día marcado, sobrescribía con ceros el primer megabyte de cada disco duro, donde está la información que dice dónde están los archivos.</li>
<li><b>Intenta matar la placa</b>En algunas computadoras, según el chip de la BIOS y la placa, también escribía basura en la BIOS. Sin ella, la computadora no encendía.</li>
</ol>

## Por qué era tan eficiente

<figure class="mapa">
<div class="mapa-centro"><b>CIH</b><span>¿por qué hizo tanto daño?</span></div>
<p class="mapa-rama"><b>Invisible</b>El tamaño del archivo no cambiaba, una de las pistas que usaban los antivirus de la época.</p>
<p class="mapa-rama"><b>Paciencia</b>Pasaba meses sin hacer nada. Cuando atacaba, ya estaba en todas partes.</p>
<p class="mapa-rama"><b>Privilegio total</b>En Windows 9x no había una separación real entre programas y sistema.</p>
<p class="mapa-rama"><b>Canales de confianza</b>Viajó en software pirata, en CD, en una actualización de firmware y hasta en computadoras IBM Aptiva nuevas.</p>
<p class="mapa-rama"><b>Golpe al hardware</b>Borrar la BIOS dejaba la máquina inservible: el chip solía estar soldado a la placa.</p>
<p class="mapa-rama"><b>Una sola fecha</b>Miles de equipos se dañaron el mismo día, sin tiempo de reaccionar.</p>
<figcaption>La clave fue la combinación: entrar sin ruido, esperar y golpear a la vez en todas partes.</figcaption>
</figure>

De todo esto, lo que más me llama la atención es el truco de los huecos. Era una forma elegante de burlar una defensa muy simple de la época: comparar el tamaño de los archivos. Si algo pesa igual, parece igual. CIH demostró que esa suposición no valía nada.

## El 26 de abril de 1999

Ese día fue el peor golpe. Se calculan daños por encima de 250 millones de dólares, con impacto fuerte en Corea del Sur, China, India, Turquía y partes de Oriente Medio. En Estados Unidos el efecto fue mucho menor: el New York Times habló de menos de 10.000 computadoras afectadas. Las cifras varían mucho según la fuente, así que conviene tomarlas como orden de magnitud.

Los datos del disco a menudo podían recuperarse, porque solo se borraba el principio. La BIOS era otra historia: en muchas placas había que cambiar el chip o la placa entera.

Chen Ing-hau fue detenido en Taiwán, pero nunca se le acusó: la ley de entonces exigía una denuncia de una víctima y nadie la presentó. Taiwán reformó su código penal en 2003.

## Lo que dejó

<table>
<thead><tr><th>En 1998</th><th>Hoy</th></tr></thead>
<tbody>
<tr><td>Cualquier programa podía llegar al núcleo en Windows 9x</td><td>Los sistemas separan el modo usuario del modo núcleo</td></tr>
<tr><td>La BIOS se podía sobrescribir desde el propio sistema</td><td>Firmware con firma digital, protección de escritura y arranque seguro</td></tr>
<tr><td>El tamaño del archivo como pista de infección</td><td>Firmas digitales de los programas y detección por comportamiento</td></tr>
</tbody>
</table>

::: leccion
- Evita el software pirata: fue el principal camino de CIH y sigue siendo uno de los favoritos del malware.
- Mantén activado el arranque seguro (Secure Boot) y actualiza el firmware de tu equipo desde el sitio del fabricante.
- Ten respaldos fuera de la computadora: cuando el daño es al hardware, solo un respaldo externo te devuelve tus datos.
:::

::: fuentes Fuentes
- [Wikipedia: CIH (computer virus)](https://en.wikipedia.org/wiki/CIH_(computer_virus))
- [Sophos: 20 years ago today, what we can learn from the CIH virus](https://www.sophos.com/en-us/blog/20-years-ago-today-what-we-can-learn-from-the-cih-virus)
- [Tom's Hardware: Chernobyl virus turned 27 today](https://www.tomshardware.com/tech-industry/cyber-security/the-chernobyl-virus-turned-27-today-and-it-could-brick-your-pc-in-ways-modern-malware-cant)
- [The Register: Hooray, hooray, it's CIH (1999)](https://www.theregister.co.uk/1999/04/26/hooray_hooray_it_s_cih/)
:::

---

**Anatomía de un virus:** [Melissa (1999)](/anatomia-melissa-1999/) · CIH, el virus que borraba la BIOS (1998) · [Conficker, la botnet que nadie pudo apagar (2008)](/anatomia-conficker-2008/)
