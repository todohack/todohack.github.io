---
title: "GreedyRat: tu caja de TV vendía tu internet"
description: "GreedyRat convirtió cajas de Android TV baratas en una fuente de dinero: vendía el internet de sus dueños. Qué se sabe, qué no y cómo revisar la tuya."
gancho: "Tu caja de TV vendía tu internet"
gancho_texto: "La botnet GreedyRat usó cajas Android baratas para cobrar por tu conexión. Así revisas la tuya."
tags: [malware, consumidor, redes]
relacionados: [descargas-falsas-anuncios-hoy]
---

¿Qué pasa cuando la caja de TV barata que compraste ya viene trabajando para otra persona? Según XLab, el equipo de investigación de la empresa china QiAnXin, esa es la historia de **GreedyRat**, una botnet (red de aparatos infectados que alguien controla a distancia) que lleva años convirtiendo cajas de Android TV en una fuente de dinero.

## Cómo gana plata con tu internet

Las cajas infectadas corren entre 6 y 8 programas de «compartir ancho de banda», como Pawns.app, Honeygain o Repocket. Esos servicios pagan por prestar tu conexión a terceros, unos 0,20 dólares por gigabyte. El dueño de la caja no instaló nada y no cobra nada. El que cobra es el atacante.

Hay más negocios: clics falsos en anuncios, reventa de conexiones residenciales y alquiler de «teléfonos en la nube», o sea, Android remotos que usan la identidad de aparatos reales.

## ¿Cómo llegó el malware a las cajas?

Es la pregunta incómoda. XLab encontró dos rutas:

- Una tienda ligada al grupo vende cajas con GreedyRat ya instalado.
- Un usuario de un foro reportó que una A95X F3 Air bajó sola una actualización de firmware con el malware. Los investigadores no lo reprodujeron y no saben si el servidor del fabricante fue comprometido o si el fabricante está metido. Sin confirmar.

También detectaron un APK falso de Telegram que descarga una puerta trasera. Como pasa con los programas de [anuncios y sitios clonados](/descargas-falsas-anuncios-hoy/), lo que parece normal es el anzuelo.

## Las cifras, con cuidado

<table><thead><tr><th>Dato</th><th>Cifra</th><th>Ojo</th></tr></thead><tbody><tr><td>Nodos activos</td><td>más de 450 000 (28 de setiembre)</td><td>Sale de una sola cuenta; XLab habla de más de 100 000 diarios como estimación prudente</td></tr><tr><td>Países con más consultas</td><td>Brasil 19,4 %, Sudáfrica 7,5 %, Colombia 6,3 %</td><td>Porcentaje de consultas DNS</td></tr><tr><td>Ganancia del grupo</td><td>unos 500 000 yuanes al mes</td><td>Extrapolación, no medición</td></tr><tr><td>Actividad</td><td>al menos cuatro años</td><td>Dominio activo desde noviembre de 2022</td></tr></tbody></table>

El 9 de noviembre, XLab y organizaciones aliadas tomaron el dominio central y cortaron el control del operador. Pero advierten que puede recuperarlo por el canal de actualizaciones.

> Lo que más me llamó la atención es que el aparato nunca se «hackeó» en casa: llegó así. El error de fondo es comprar una caja sin marca confiable y dejarla en la misma red que tus computadoras y tu celular. Yo la pasaría a una red aparte.

## Qué puedes revisar

XLab pide comparar la dirección MAC de la caja. El 83,4 % de las muestras empieza con c4:2a:fe, cc:f3:05, 00:1a:79 o 68:1d:ef. Ojo: eso solo identifica quién registró el bloque, no prueba infección. Un lag frecuente sin explicación también es señal.

::: leccion
- Busca la MAC de tu TV box (en Ajustes, Acerca de) y compárala con los cuatro prefijos del informe.
- Si coincide o la caja va lenta sin razón, desconéctala y restaura el firmware oficial, o reemplázala.
- Pon las cajas de TV y aparatos baratos en la red Wi-Fi de invitados, separada de tus computadoras.
- Compra aparatos de marcas con actualizaciones verificables y no instales APK sueltos, como el falso Telegram.
:::

::: fuentes Fuentes
- [The Hacker News: GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps](https://thehackernews.com/2026/11/greedyrat-botnet-turns-hijacked-android.html)
- [XLab: Greedyrat Turns Android TV Boxes Into a Money-Printing Cloud Phone Farm & Proxyjacking Empire](https://blog.xlab.qianxin.com/greedyrat-turns-android-tv-boxes-into-a-money-printing-cloud-phone-farm-proxyjacking-empire/)
:::
