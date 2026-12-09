# Leo Paso a Paso

Web gratuita para aprender a leer paso a paso en **castellano, català (también valenciano y balear), euskara, galego e English**: vocales, sílabas, palabras y frases cortas.

**© 2026 Aula TIC** · Uso libre no comercial · Licencia [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)

## Qué hace

- **Varios lectores por dispositivo**: al entrar, cada niño toca su nombre o lo escribe con un teclado en pantalla (MAYÚSCULA, imprenta o ligada) y elige un animal. Cada uno tiene su propio progreso.
- **Cinco lenguas, cada una con su propio itinerario de 12 bloques**. Castellano, catalán, gallego y euskera siguen un método silábico (vocales → sílabas → palabras → letras especiales → sílabas inversas y trabadas → frases) adaptado a las letras de cada lengua. El inglés sigue un orden fonético (sonidos → palabras CVC → sh/ch/th → equipos de vocales → grupos consonánticos → palabras de memoria → frases).
- **Interfaz traducida**: al entrar se elige la lengua; cada lector tiene la suya y su progreso se guarda por separado en cada lengua.
- **Guía de color**: las letras se iluminan una a una (los dígrafos ch, ll, rr, qu, gue/gui juntos).
- **Velocidad regulable** de 🐢 a 🐇: cambia la guía de color y lo rápido que habla la voz.
- **Lectura alargada al comprobar**: la voz lee sílaba a sílaba alargando la vocal («maaa… leee… taaa») mientras se ilumina cada sílaba, y después dice la palabra entera. En las frases lee palabra a palabra. En Ajustes se puede elegir «Alargando», «Por sílabas» o «De corrido» y probarlo.
- **Botones grandes y claros** para niños de 1.º de Primaria: Volver, Salir, Comprobar, Repasar, ¡Bien! y Siguiente, con flechas e iconos.
- **Comprobar con audio**: el niño lee en voz alta y después pulsa Comprobar para oír la lectura correcta. Solo entonces aparecen Bien / Repasar, para que el audio no sirva de chuleta.
- **Bien / Repasar**: las fichas falladas vuelven a salir 3 fichas después hasta leerlas bien.
- **Tres tipos de letra**: MAYÚSCULA, imprenta y ligada.
- **Datos solo en el dispositivo** (localStorage). Sin registro, sin cookies, sin analítica.
- **Funciona sin conexión** una vez abierta en GitHub Pages.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `leo-paso-a-paso`), público.
2. Sube todo el contenido de esta carpeta a la raíz del repositorio (botón *Add file → Upload files*, arrastra todo y *Commit changes*).
3. Ve a *Settings → Pages*. En *Build and deployment*, elige *Deploy from a branch*, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/leo-paso-a-paso/`.

Cada vez que cambies archivos, sube el número de `VERSION` en `sw.js` (por ejemplo `leo-v2`) para que los dispositivos que ya la usan reciban la versión nueva.

## Probar en tu ordenador

Abre una terminal en esta carpeta y ejecuta `python3 -m http.server 8000`. Luego visita `http://localhost:8000`.

## Añadir o cambiar fichas

El contenido de cada lengua está en su archivo: `js/fichas-es.js`, `js/fichas-ca.js`, `js/fichas-eu.js`, `js/fichas-gl.js` y `js/fichas-en.js`. Los textos de la interfaz, el teclado y los grupos de letras que se iluminan juntos están en `js/idiomas.js`. Una ficha puede ser un texto (`"mesa"`) o un objeto con otro audio para comprobar (`{ t: "s", voz: "sun" }`). Cada bloque tiene lecciones y cada lección una lista de `fichas`. Pon `aleatorio: true` en una lección para barajarla. Regla de oro: cada palabra debe usar solo letras trabajadas en bloques anteriores.

## Voces por lengua

El botón Comprobar usa las voces del propio dispositivo. Castellano, catalán e inglés suelen estar disponibles en Android, iPad y Windows. **Euskera y gallego** vienen en los servicios de voz de Google para Android, pero normalmente no en iPad ni en Windows. Si el dispositivo no tiene voz en la lengua del lector, la aplicación lo avisa y pasa a modo adulto: una persona adulta escucha la lectura y marca Bien o Repasar.

### Si la voz pronuncia como en inglés

Pasa cuando el dispositivo no tiene instalada la voz de esa lengua y el navegador usa otra. En Ajustes → Voz se ve qué voz se está usando y cómo instalar la que falta (Android: Ajustes → Sistema → Idiomas → Salida de texto a voz → Google → Instalar datos de voz). La web espera a que el navegador cargue sus voces antes de hablar y evita las voces «multilingües», que adivinan el idioma por el texto y se equivocan con sílabas sueltas.

## Estructura

```
index.html          Aplicación
privacidad.html     Política de privacidad
aviso-legal.html    Aviso legal y licencia
css/estilos.css     Diseño
js/idiomas.js       Textos de la interfaz, voz, teclado y grafemas de cada lengua
js/fichas-XX.js     Fichas de cada lengua (es, ca, eu, gl, en)
js/app.js           Lógica (guía, voz, repaso, progreso, ajustes)
fonts/              Andika y Playwrite España (SIL OFL 1.1)
sw.js               Uso sin conexión
```

## Créditos

- Tipografía **Andika** © SIL International, licencia SIL OFL 1.1.
- Tipografía **Playwrite España** © TypeTogether / proyecto Playwrite, licencia SIL OFL 1.1.
