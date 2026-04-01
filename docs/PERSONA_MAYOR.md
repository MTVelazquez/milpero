# Persona E10 -- Don Aurelio, Citriculteur Tradicional

> **Evaluador:** Don Aurelio, 50 anos, ranchero en General Teran, Nuevo Leon
> **Perfil:** 30 hectareas de citricos. Usa el celular para llamadas, WhatsApp (notas de voz) y YouTube. Su hijo le instalo SmartGrow. Dedos gruesos, lentes para leer, baja alfabetizacion digital.
> **Fecha:** 2026-03-30

---

## 1. Abriendo la app -- Que hago aqui?

**Calificacion: 5/10 -- Confuso al principio, pero el onboarding ayuda**

Mira, mi hijo me dijo "apa, instalale esto a tu telefono que te va a ayudar con la huerta". Yo le dije que con mis 30 anos de experiencia no necesito una aplicacion, pero bueno, le hice caso.

Cuando la abro por primera vez, si aparece la pantita esa que dice "Bienvenido, Guardian" -- eso me gusto, suena como algo de rancho, como que yo soy el que cuida la tierra. Eso si lo entiendo. Lo que NO entiendo es por que me sale una plantita bailando en la pantalla. Yo tengo naranjos, no una maceta de escritorio. Al principio pense que era un juego para chamacos.

**Lo que si funciona:** La pantalla de MiCampoHoy, que muestra el estado del campo con colores verde/amarillo/rojo. Eso lo entiendo perfecto. Verde = esta bien, rojo = hay problema. Asi de simple necesito todo.

**Lo que no funciona:** Al principio hay demasiadas cosas en la pantalla. Iconitos, numeros, corazoncitos, monedas... me senti como cuando mi nieto me ensena sus juegos del Nintendo. Yo necesito saber: como esta mi huerta. Punto.

**Recomendacion critica:** El Day 0 del onboarding dice "3 minutos maximo" -- eso esta bien. Pero asegurense de que esos 3 minutos sean con letras GRANDES y botones CLAROS. Nada de animaciones que distraigan. Uno solo quiere saber: que hago con esto.

---

## 2. Tamano del texto -- Puedo leer?

**Calificacion: 4/10 -- El body (16px) apenas alcanza; el label (12px) es ilegible para mi**

Voy a ser directo:

- **Body 16px** -- Lo leo, pero con esfuerzo. Tengo que ponerme los lentes y acercar el telefono. Para un chamaco esta bien. Para mi, deberia ser 18px minimo.
- **Caption 14px** -- Ahi ya batallo. Si estoy afuera con el sol pegando no alcanzo a distinguir las letras, sobre todo si son color gris claro sobre fondo oscuro (ese `#8BA4B2` sobre `#131F24`).
- **Label 12px** -- Eso NO lo leo. Punto. 12px es lo que dice "XP" y "nivel" y los numeritos de monedas y corazones. Para mi eso son manchitas.

El Master Plan dice que el texto usa `font-semibold (600)` en body -- eso ayuda, la letra mas gordita se ve mejor. Pero el tamano sigue siendo el problema principal.

**Recomendacion critica:**
- Ofrecer un modo "Texto Grande" en Configuracion que suba todo un escalon: body a 18px, caption a 16px, label a 14px. Esto no es opcional -- es accesibilidad basica para el mercado rural mexicano donde la mitad de tus usuarios van a tener mis anos o mas.
- El stat-label de 12px para las etiquetas de estadisticas es demasiado pequeno. Los numeros importantes del campo (humedad, temperatura, NDVI) deben ser legibles sin lentes.

---

## 3. Botones -- Los puedo picar con mis dedos?

**Calificacion: 7/10 -- El minimo de 44px esta bien, pero algunos elementos todavia son chicos**

Mis dedos son como chorizos -- asi de anos de trabajo en el campo. El spec dice que los botones principales miden 52px y los secundarios 44px. Eso esta correcto, yo alcanzo a picarle.

**Lo que preocupa:**
- Los "pills" de 36px (chips, tags) -- esos si estan apretados. Si hay dos pills juntos le voy a picar al equivocado.
- Los avatares del leaderboard de 36px -- esta bien que los hayan arreglado de 10px a 36px, pero sigue siendo un area chica para tocar.
- Los iconos de 20px (sm) con touch target menor a 44px -- si el area tocable no se extiende mas alla del icono visible, no le voy a atinar.
- La `RuletaDiaria` (ruleta diaria) -- si es una ruleta de girar con el dedo, yo no tengo la precision en la pantalla tactil para eso. Necesita ser un boton grande de "Girar" y que la animacion corra sola.

**Recomendacion critica:** Todo elemento interactivo, aunque visualmente sea de 20px o 36px, necesita un area de toque (hit area) de minimo 44x44px. El padding invisible es tu amigo. Revisen los pills y los iconos pequenos.

---

## 4. Navegacion -- Encuentro lo que necesito?

**Calificacion: 6/10 -- El bottom nav de 4 tabs esta bien, pero los nombres me confunden**

El bottom nav tiene 4 pestanas: **Campo**, **Explorar**, **Misiones**, **Perfil**. Aqui mis notas:

- **Campo** -- Perfecto. "Mi Campo" es exactamente como yo llamo a mi terreno. Le pico ahi y veo como esta mi huerta. 10/10.
- **Explorar** -- Explorar que? Esto me suena a Google Maps. Si es la "Academia" donde aprendo cosas, diganle "Aprender" o "Escuela". "Explorar" no me dice nada.
- **Misiones** -- Suena a videojuego de mi nieto. Yo no ando en misiones, yo ando trabajando. Diganle "Tareas del dia" o "Pendientes". Eso si lo entiendo.
- **Perfil** -- Ok, eso lo conozco del WhatsApp.

**Problema mayor:** El plan dice que hay 12+ pantallas pero solo 4 tabs. Eso quiere decir que tengo que navegar DENTRO de cada seccion para encontrar cosas como Alertas, Logros, Leaderboard, Tienda, Configuracion. Si esas cosas estan escondidas detras de menus o scrolls, yo no las voy a encontrar nunca. Mi hijo me va a tener que ensenar cada funcion individualmente.

**Recomendacion critica:**
- Renombrar "Explorar" a "Aprender" y "Misiones" a "Pendientes" o "Tareas".
- Las Alertas del campo son LO MAS IMPORTANTE -- necesitan estar en el tab principal (Campo) de manera obvia, no en una pagina separada que tengo que buscar. Si me llega una alerta de plaga, no quiero tener que navegar 3 pantallas para verla.

---

## 5. Lenguaje -- Entiendo las palabras?

**Calificacion: 3/10 -- Demasiados terminos de videojuego que no significan nada para mi**

Aqui esta el problema mas grande de todos. Voy por partes:

| Termino en la app | Lo entiendo? | Lo que yo diria |
|---|---|---|
| **XP** | NO. Que es XP? Suena a Windows. | "Puntos de experiencia" -- pero mejor "Tu avance" o un simple porcentaje |
| **Streak** | NO. Ni idea que es eso. | "Dias seguidos" -- pero hay que explicar POR QUE importa |
| **Nivel** | Mas o menos. Como grado en la escuela. | "Tu rango" o simplemente mostrar el nombre: Novato, Maestro, etc. |
| **Mision** | Me suena a iglesia o a pelicula. | "Tarea" o "Pendiente del dia" |
| **Guardian del Campo** | SI. Eso me gusta. Yo SOY el guardian de mi huerta. | Perfecto, dejen ese |
| **PlantaGuardiana** | Medio raro. Pero si me la explican, la acepto. | "Tu companera" o simplemente "La plantita" |
| **Corazones/Hearts** | NO. En mi rancho los corazones son para el 14 de febrero. | "Vidas" o mejor, quiten el concepto. Es confuso. |
| **Monedas/Coins** | Medio. Si es dinero virtual... para que? | Necesita explicacion clara de que compras con ellas |
| **Liga/League** | Como el futbol? | "Tabla de posiciones" -- ESO si lo entiendo |
| **NDVI** | Absolutamente no. | "Salud de tus plantas" con un color verde/amarillo/rojo |
| **Cosecha** (tier de liga) | SI. Esa palabra la uso cada temporada. | Bien |
| **Patrulla matutina** | Suena a policia. | "Revision de la manana" o "Checar el campo" |

**Recomendacion critica:**
- Eliminar TODA la jerga de gaming en la interfaz visible. Internamente pueden llamarle "XP" y "streak" en el codigo, pero yo necesito ver "Tu avance: 340 puntos" y "Llevas 7 dias seguidos".
- Agregar tooltips o explicaciones la primera vez que aparece cada concepto. Una burbujita que diga "Esto significa..." y que solo salga una vez.
- El termino NDVI no puede aparecer NUNCA en la pantalla principal. Mostrar "Salud del cultivo" con un semaforo de colores.

---

## 6. Colores -- Los veo bien?

**Calificacion: 6/10 -- El dark mode funciona de noche, pero afuera con sol es otra historia**

**De noche/adentro (dark mode):**
- El fondo oscuro (`#131F24`) con texto blanco se ve bien en la cocina cuando checo el celular antes de dormir.
- El verde SmartGrow (`#58CC02`) es brillante y se distingue perfecto.
- El naranja del streak (`#FF9600`) y el rojo de alertas (`#FF4B4B`) saltan a la vista. Eso esta bien -- las alertas DEBEN llamar la atencion.
- PROBLEMA: El texto secundario (`#8BA4B2` sobre `#131F24`) es demasiado tenue para mi. Necesita mas contraste. Esas son las descripciones de las alertas y yo necesito leerlas.

**Afuera con sol (donde realmente uso el telefono):**
- El dark mode con sol directo en la pantalla es ILEGIBLE. Asi de simple. El fondo oscuro con sol se vuelve un espejo negro donde no veo nada.
- Necesitan un light mode que funcione bien, o deteccion automatica de brillo para cambiar de tema.
- Los colores de severidad de alertas (naranja `#FF6B35`, amarillo `#FFB800`, cyan `#00D4FF`) -- el cyan de "baja severidad" NO se ve con sol. Es muy claro. Mejor usen un azul mas oscuro.

**Recomendacion critica:**
- El texto secundario necesita subir de contraste. WCAG AA requiere 4.5:1 para texto normal. `#8BA4B2` sobre `#131F24` esta en 5.2:1, que pasa WCAG AA, pero para un usuario de 50+ con presbicia, el minimo practico deberia ser 7:1 (WCAG AAA).
- Implementar cambio automatico a light mode cuando el brillo ambiental es alto, o por lo menos hacerlo MUY facil de cambiar (un toggle visible, no enterrado en configuracion).
- El modo light (`#F0F3F5` de fondo) debe ser el default para usuarios rurales que usan el telefono mayormente al aire libre.

---

## 7. Gamificacion -- Me confunde? Me divierte? Me ofende?

**Calificacion: 5/10 -- Tiene potencial, pero se siente como un juego de ninios**

Voy a ser honesto: cuando vi los corazoncitos, las estrellitas, los confetis y la plantita bailando, mi primera reaccion fue "esto es para chamacos". Yo tengo 50 anos y 30 hectareas. No necesito que una app me de palmaditas en la espalda por revisar mi propia huerta.

**PERO**, despues de leer el plan completo, entiendo la logica. La plantita refleja el estado real de mi campo. Si no checo las alertas, la plantita se pone triste porque MI CAMPO tiene problemas. Eso tiene sentido. El problema es que la app no me lo explica asi. Me lo presenta como un jueguito, no como una herramienta seria con una metafora visual.

**Lo que si me motivaria:**
- **"Llevas 15 dias seguidos revisando tu campo"** -- Eso es orgullo real. Como rancher, la constancia es un valor.
- **La tabla de posiciones con otros agricultores de la zona** -- A los rancheros nos gusta competir. Si mi vecino Don Beto tiene mejor puntuacion, yo voy a querer ganarle. Pero NO le llamen "Liga Semilla" -- diganle "Los mejores productores de la region".
- **Los logros que reflejan habilidades reales** -- "Detectaste 3 alertas de humedad antes de que fueran criticas." Eso SI es un logro. Un badge que dice "Jugaste 10 minijuegos" no me importa.
- **El reporte mensual** -- Si la app me dice "este mes ahorraste 3,200 litros de agua y $480 pesos", ahi si me quedo. Eso es dinero real.

**Lo que me haria dejar la app:**
- Si siento que me estan tratando como nino. Nada de "Muy bien, Guardian! +15 XP!" con confeti cada vez que abro la app.
- Si los minijuegos me quitan tiempo sin ensenarme algo util.
- Si la gamificacion tapa la informacion real de mi campo.

**Recomendacion critica:**
- Ofrecer un modo "Profesional" que quite las animaciones de celebracion excesivas, simplifique la interfaz a datos puros, pero mantenga el streak y la tabla de posiciones (porque esos si motivan).
- La gamificacion debe sentirse como RESPETO a mi experiencia, no como condescendencia. "Maestro del Riego" se siente diferente a "Level Up!"

---

## 8. Alertas -- Me sirven? Puedo actuar?

**Calificacion: 8/10 -- Esta es la funcion que mas me importa**

Si hay algo que me haria usar esta app es que me avise cuando mi huerta tiene un problema ANTES de que yo lo vea con mis propios ojos. Llevo 30 anos caminando mis parcelas todas las mananas, y se me han pasado cosas que un sensor hubiera detectado.

**Lo que esta bien:**
- Las alertas con colores de severidad (rojo=urgente, naranja=importante, amarillo=atencion) son claras.
- Que conecten alertas a minijuegos educativos tiene sentido: si me llega alerta de plaga, que me ensene a identificarla. Eso es aprendizaje util.
- La idea de alertas via WhatsApp (`send-whatsapp-alert`) es EXCELENTE. Yo siempre tengo WhatsApp abierto. Si me llega un WhatsApp diciendo "Ojo, humedad critica en tu Parcela Norte", le hago caso de inmediato.

**Lo que falta:**
- Las alertas necesitan decirme QUE HACER, no solo que hay un problema. "Humedad baja en Zona 3" no me sirve tanto como "Humedad baja en Zona 3 -- regar hoy antes de las 4pm para evitar estres del arbol."
- El offline es CRITICO. Yo estoy en General Teran. A veces no hay senal en partes de mi rancho. Si la app no funciona sin internet, no me sirve cuando mas la necesito (caminando las parcelas). El plan menciona "offline-first caching" en Fase 5 -- eso deberia ser Fase 1.
- Las alertas deben funcionar como el radio de la camioneta: enciendo, me dice lo importante, y sigo con mi dia. Nada de tener que navegar pantallas para ver que paso.

**Recomendacion critica:**
- Las alertas con accion recomendada son OBLIGATORIAS, no "nice to have".
- WhatsApp como canal de alerta es la funcion que puede hacer o romper la adopcion en el campo. Priorizar eso.
- Modo offline con cache de 48 horas deberia ser Fase 1, no Fase 5. Sin internet no hay app, y sin app no hay retencion.

---

## 9. Voz -- Me ayudaria poder hablar con la app?

**Calificacion: NECESARIO -- 9/10 en importancia**

Mira, yo mando notas de voz en WhatsApp todo el dia. Es lo unico que se hacer bien en el telefono. Escribir en esa tecladita me desespera, se me van las letras y tardo 5 minutos en un mensaje que en voz lo digo en 10 segundos.

**Lo que necesito:**
- **Comando de voz para registrar observaciones:** Estoy caminando la parcela y veo que un naranjo tiene hojas amarillas. Quiero decir "naranjo de la esquina noreste tiene hojas amarillas" y que la app lo registre. No quiero detenerme, quitarme los guantes, sacar el telefono, buscar donde escribir, teclear con mis dedos gordos...
- **Notas de voz en las alertas:** Si la app me manda una alerta, quiero poder responder con una nota de voz: "ya revise, era un tubo roto, ya lo arregle".
- **Resumen por voz:** Que la app me DIGA el resumen de la manana en vez de tener que leerlo. "Buenos dias Don Aurelio, su campo esta en buen estado, la humedad esta al 65%, hoy no se esperan lluvias, tiene una tarea pendiente de fertilizacion." Eso lo puedo escuchar mientras manejo la camioneta rumbo a la parcela.
- **CampoAI por voz:** El asistente de IA existe. Si le pudiera preguntar cosas hablando y que me contestara hablando, seria como tener un agronomo conmigo en la camioneta.

**Recomendacion critica:**
- La entrada y salida por voz no es un "nice to have" -- es la PRINCIPAL interfaz para usuarios como yo. La mitad de los productores de citricos de Nuevo Leon tienen mi perfil o mas edad. Si quieren que usemos SmartGrow, necesitan que funcione con la voz.
- Implementar al menos: 1) lectura en voz alta del briefing matutino, 2) notas de voz para registros de campo, 3) interfaz de voz para CampoAI.

---

## 10. Veredicto -- La sigo usando o me regreso a checar el campo a ojo?

**Calificacion global: 5.5/10 -- Tiene potencial pero todavia no esta lista para mi**

Voy a ser sincero como buen ranchero: HOY, en su estado actual, probablemente la dejaria de usar despues de 2 semanas. No porque sea mala, sino porque no esta hecha para mi. Esta hecha para mi hijo de 25 anos que crecio con videojuegos y entiende lo que es "XP" y "streak".

**La usaria si:**
1. **Las alertas me llegaran por WhatsApp** con instrucciones claras de que hacer. Eso solo ya vale la instalacion.
2. **Pudiera usar la voz** para todo. Registrar, preguntar, escuchar.
3. **La informacion de mi campo fuera lo primero y lo unico** en la pantalla principal. La plantita, los puntos, los corazones -- que se queden en segundo plano.
4. **El texto fuera mas grande** y el lenguaje fuera de rancho, no de gamer.
5. **Funcionara sin internet** cuando estoy en la parcela.
6. **El reporte mensual me dijera cuanto dinero me ahorre**. Eso es lo que convence a un ranchero, no un badge virtual.

**NO la usaria si:**
1. Me siento tratado como nino con animaciones excesivas y "Felicidades! +10 XP!" cada 30 segundos.
2. No puedo encontrar la informacion que necesito en menos de 2 toques.
3. Tengo que leer textos chiquitos con palabras en ingles.
4. No funciona en el campo donde no hay senal.

**Mi consejo como agricultor de toda la vida:**

La app tiene algo que ninguna otra herramienta me ha dado: me puede avisar de problemas antes de que los vea. Eso vale oro en la agricultura. Pero esta escondido detras de capas de gamificacion que a mi me estorban. Es como si comprara una navaja suiza buenisima pero para abrirla tuviera que resolver un rompecabezas.

Simplifiquen la entrada para gente como yo. Dejen la gamificacion para los jovenes que la disfrutan. Dennos a los viejos un camino directo a lo que importa: el estado de mi campo, las alertas, y que hacer al respecto. Si logran eso, no solo la voy a usar yo -- se la voy a recomendar a todos los productores de la cooperativa.

---

## Resumen de Hallazgos Criticos

| # | Hallazgo | Severidad | Recomendacion |
|---|----------|-----------|---------------|
| 1 | Label (12px) ilegible para 50+ | **ALTA** | Modo "Texto Grande" obligatorio. Minimo 14px en todo. |
| 2 | Jerga gamer (XP, streak, hearts, nivel) incomprensible | **ALTA** | Traducir TODO a espanol cotidiano rural. Sin anglicismos. |
| 3 | Sin entrada/salida de voz | **ALTA** | Voice-first para briefing, registros, CampoAI. |
| 4 | Offline en Fase 5 (deberia ser Fase 1) | **ALTA** | Sin internet no hay app. Priorizar cache offline. |
| 5 | Dark mode ilegible bajo sol directo | **ALTA** | Light mode como default. Auto-switch por brillo ambiental. |
| 6 | Alertas sin accion recomendada | **MEDIA** | Cada alerta debe decir QUE HACER, no solo que pasa. |
| 7 | WhatsApp alerts como P2 (deberia ser P0) | **MEDIA** | Canal principal de comunicacion para rural Mexico. |
| 8 | Gamificacion se siente infantil | **MEDIA** | Modo "Profesional" sin celebraciones excesivas. |
| 9 | "Explorar" y "Misiones" son nombres confusos | **MEDIA** | "Aprender" y "Tareas" son mas claros para este perfil. |
| 10 | Pills (36px) y iconos (20px) con touch area chica | **BAJA** | Expandir hit area invisible a minimo 44x44px en todo. |

---

*Evaluacion realizada por: Persona E10 -- Don Aurelio, 50 anos, General Teran, N.L.*
*Enfoque: Accesibilidad y usabilidad para usuario 50+ con baja alfabetizacion digital*
