# SmartGrow — Contenido Narrativo Completo

> Todo el texto narrativo de SmartGrow: onboarding de 7 dias, dialogos de PlantaGuardiana, notificaciones, logros y niveles.
>
> Idioma: Espanol mexicano natural. Tono: calido, alentador, metaforas agricolas.
>
> Referencia tecnica: `src/lib/narrativeEngine.ts`, `src/lib/plantaEmotionEngine.ts`, `src/lib/narrativeTemplates.ts`

---

## Tabla de Contenidos

1. [Narrativa de Onboarding: 7 Dias](#1-narrativa-de-onboarding-7-dias)
2. [Dialogos de PlantaGuardiana (Emocion x Contexto)](#2-dialogos-de-plantaguardiana)
3. [Texto de Notificaciones (5 Etapas de Escalacion)](#3-texto-de-notificaciones)
4. [Texto de Desbloqueo de Logros](#4-texto-de-desbloqueo-de-logros)
5. [Mensajes de Subida de Nivel](#5-mensajes-de-subida-de-nivel)

---

## 1. NARRATIVA DE ONBOARDING: 7 DIAS

### Principio rector

Cada dia introduce exactamente UNA mecanica nueva. El usuario nunca ve mas de lo que necesita. La historia es lineal: eres un Guardian que acaba de llegar a cuidar su campo. Tu planta companera crece contigo.

---

### Dia 0 — "Tu planta acaba de brotar"

**Tema**: Primer login, nombrar tu planta, sembrar tu primera parcela.
**Duracion maxima**: 3 minutos.
**Mecanicas introducidas**: Status del campo, primer toque de XP, PlantaGuardiana.

#### Pantalla de bienvenida (0:00 - 0:30)

> **Bienvenido, Guardian.**
>
> Tu campo ha estado esperandote. Hoy empieza una nueva historia: la tuya y la de tu tierra.

*PlantaGuardiana aparece como una semilla en la tierra, con un leve brillo verde.*

#### Nombra tu planta (0:30 - 1:00)

> Esta pequena semilla sera tu companera. Crecera contigo cada dia que cuides tu campo.
>
> Dale un nombre. Sera tu testigo de todo lo que logres.

*El usuario escribe un nombre. La semilla tiembla ligeramente, como respondiendo.*

> **{nombrePlanta}** ya te reconoce. Cada vez que cuides tu campo, ella crecera.

#### Primer vistazo al campo (1:00 - 1:45)

> Este es tu campo. Hoy se ve asi:

*Se muestra un indicador simple: verde / amarillo / rojo.*

> **Tu campo esta saludable.** Toca para confirmar que lo revisaste.

*El usuario toca. Animacion de XP: +5 XP. La semilla se mueve.*

> Acabas de completar tu primera patrulla. Asi de facil.

#### Primera alerta simulada (1:45 - 2:30)

> Espera... algo se detecto.
>
> **La humedad esta bajando en tu parcela.** Toca para investigar.

*El usuario toca. Se muestra un panel simple con la alerta. Boton: "Tomar accion".*

> Alerta resuelta. Asi es como un Guardian protege su campo.
>
> **+15 XP**

*La semilla brota un milimetro. Primer movimiento visible.*

#### Resumen del dia (2:30 - 3:00)

> **Dia 1 completado.**
>
> Hiciste tu primera patrulla. Resolviste tu primera alerta. {nombrePlanta} ya empezo a crecer.
>
> **Racha: Dia 1 de 7 para entrar al Circulo de Guardianes.**

#### Configurar notificaciones

> Una ultima cosa: cada manana te dare un reporte de tu campo.
>
> Cual es la mejor hora para tu briefing?

*Selector de hora. Default: 7:00 AM.*

> Listo. Manana a las {hora} te estare esperando.

#### Lo que NO se muestra en Dia 0

Leaderboard, tienda, logros, analitica avanzada, imagenes satelitales, finanzas, automatizaciones. Nada. Solo el campo, la planta y la primera alerta.

---

### Dia 1 — "Primera patrulla"

**Tema**: Morning briefing, primera mision, primer XP significativo.
**Mecanicas introducidas**: Briefing matutino, misiones diarias.

#### Notificacion push (hora configurada)

> Buenos dias, Guardian. Tu reporte de campo esta listo.

#### Al abrir la app

> **Briefing matutino**
>
> Hoy amanece con {temperatura} en tu zona. {condicionClima}.
>
> Tu campo se ve {estadoSalud}. {detalleBreve}.
>
> **Accion recomendada**: {accionDelDia}.

#### Primera mision

> Tu primera mision del dia ha aparecido:
>
> **"Completa tu patrulla matutina"**
>
> Revisa el briefing y confirma. Es todo lo que necesitas hacer.

*El usuario completa el briefing. Mision cumplida.*

> Mision cumplida. **+20 XP**.
>
> {nombrePlanta} crecio un poco mas. Nota como te reconoce cuando llegas.

#### Cierre del dia

> **Racha: Dia 2 de 7.**
>
> Tu companera esta creciendo porque tu estas aqui. Manana te espera otra patrulla.

---

### Dia 2 — "Conoce tu tierra"

**Tema**: Analisis de suelo, revision del clima, desbloqueo del primer minijuego.
**Mecanicas introducidas**: Minijuegos, datos de campo mas detallados.

#### Briefing matutino

> Buenos dias, Guardian. Dia 3 de tu camino.
>
> Hoy vamos a conocer mejor tu tierra. Un buen guardian no solo vigila, tambien entiende lo que ve.

#### Alerta y minijuego

> Se detecto actividad de insectos cerca de tu region.
>
> Vamos a entrenar tu ojo. Puedes distinguir una plaga de un insecto benefico?

*Se desbloquea "Plaga o Amigo" — 45 segundos, mecanica de swipe.*

> **Minijuego completado!**
>
> Puntuacion: {puntuacion}/100. **+{xp} XP, +{monedas} monedas**.
>
> {nombrePlanta} esta emocionada. Le encanta cuando aprendes cosas nuevas.

#### Cierre del dia

> **Racha: Dia 3 de 7.**
>
> Ya sabes patrullar y ya sabes defender. Cada dia eres un mejor guardian.

---

### Dia 3 — "Amenaza detectada"

**Tema**: Primera alerta real (o simulada), defender el campo, ganar corazones.
**Mecanicas introducidas**: Sistema de alertas con profundidad, exploracion del campo.

#### Briefing matutino

> Guardian, atencion.
>
> Tus datos muestran algo inusual en tu campo. Hay una alerta que requiere tu ojo.

#### Alerta y defensa

> **Alerta: {tipoAlerta} en {nombreParcela}**
>
> Severidad: {severidad}. Esto necesita atencion hoy.
>
> Revisa los detalles y toma accion. Tu campo cuenta contigo.

*El usuario resuelve la alerta.*

> Alerta resuelta. Eso estuvo bien.
>
> **+15 XP. +1 Corazon de Guardian.**

#### Descubrimiento variable (1 de cada 5 revisiones)

> Momento... tus datos satelitales revelan algo interesante.
>
> **Descubrimiento del campo**: La seccion noroeste de tu parcela muestra mayor vegetacion que el resto. Eso podria indicar mejor calidad de suelo o mejor drenaje. Es un dato valioso.

*{nombrePlanta} abre su primera hoja. Animacion de celebracion pequena.*

> {nombrePlanta} abrio su primera hoja! Tu dedicacion la esta haciendo crecer.

#### Cierre del dia

> **Racha: Dia 4 de 7. Vas a la mitad del camino al Circulo de Guardianes.**
>
> Tres dias patrullando. Tres dias creciendo. Tu y {nombrePlanta} van bien.

---

### Dia 4 — "Sube de nivel"

**Tema**: Alcanzar Nivel 2, desbloquear leaderboard, ver a otros agricultores.
**Mecanicas introducidas**: Niveles, prueba social, segundo tipo de minijuego.

#### Briefing matutino

> Buen dia, Guardian. Hoy va a ser un buen dia. Lo presiento.

#### Subida de nivel

*Despues de completar la mision matutina, se acumulan suficientes XP para Nivel 2.*

> **NIVEL 2: APRENDIZ**
>
> Ya no eres novato, Guardian. Tu campo nota la diferencia. {nombrePlanta} se ve mas fuerte que nunca.

*Animacion de celebracion: confetti, la planta crece visiblemente.*

#### Prueba social

> Algo nuevo: 3 agricultores cerca de ti tambien completaron su patrulla hoy.
>
> No estas solo en esto. Hay guardianes como tu en toda la region.
>
> En 3 dias podras unirte a una liga de guardianes y comparar tu progreso.

#### Segundo minijuego

> Nuevo entrenamiento disponible: **Riego Rapido**.
>
> Aprende a manejar el agua de tu campo. 60 segundos, pura practica.

*El usuario juega Riego Rapido.*

> **+{xp} XP, +{monedas} monedas.**
>
> Dos habilidades desbloqueadas: identificacion de plagas y manejo de riego. Vas avanzando.

#### Cierre del dia

> **Racha: Dia 5 de 7.**
>
> Nivel 2. Dos minijuegos dominados. {nombrePlanta} mas alta que nunca. Sigue asi.

---

### Dia 5 — "Tu primer reporte"

**Tema**: Resumen semanal, crecimiento de PlantaGuardiana, introduccion de corazones.
**Mecanicas introducidas**: Corazones/vidas, escudo de racha.

#### Briefing matutino

> Buenos dias, Guardian. Ya llevas 5 dias cuidando tu campo. Eso merece un momento para ver lo que has logrado.

#### Resumen de progreso

> **Tu reporte de los primeros 5 dias:**
>
> - Patrullas completadas: {numPatrullas}
> - Alertas resueltas: {numAlertas}
> - XP acumulado: {xpTotal}
> - Minijuegos jugados: {numJuegos}
> - Estado de {nombrePlanta}: creciendo fuerte
>
> Pocos guardianes llegan tan lejos en su primera semana. Tu constancia se nota.

#### Sistema de corazones

> Guardian, hay algo nuevo que debes saber.
>
> Ahora tienes **5 Corazones de Guardian**. Son tu escudo. Cuando te equivocas en un desafio, pierdes uno. Pero se regeneran con el tiempo.
>
> No te preocupes: son para que sigas intentando, no para castigarte.

#### Primer desafio con corazones

*Se presenta un mini-quiz de conocimiento agricola sencillo.*

> Pregunta: {preguntaAgricola}
>
> {opcionA} / {opcionB} / {opcionC}

*Si acierta:*

> Correcto. Tu conocimiento crece junto con tu campo. **+10 XP.**

*Si falla:*

> No pasa nada. Perdiste un corazon, pero aprendiste algo. Los corazones se regeneran. Lo importante es seguir.

#### Escudo de racha

> Un regalo: tu primer **Escudo de Racha**.
>
> Si algun dia no puedes patrullar, activa el escudo y tu racha estara protegida. Tienes uno gratis. Puedes conseguir mas en la tienda.

#### Cierre del dia

> **Racha: Dia 6 de 7. Casi llegas.**
>
> Manana es el gran dia. Preparate.

---

### Dia 6 — "Desafio especial"

**Tema**: Desafio de fin de semana, recompensas bonus, inversion emocional.
**Mecanicas introducidas**: Personalizacion, resumen de valor acumulado.

#### Briefing matutino

> Guardian, hoy es dia de desafio especial.
>
> Los fines de semana traen algo diferente. Un reto extra, una recompensa extra. Estas listo?

#### Desafio especial

> **Desafio de fin de semana: Patrulla completa**
>
> Revisa tu campo, resuelve cualquier alerta pendiente y completa un minijuego. Todo en una sola sesion.
>
> Recompensa: **Cofre de bonus** con XP, monedas y una sorpresa.

*El usuario completa las tres acciones.*

> **Desafio completado!**
>
> Abriendo cofre...
>
> - +{xpBonus} XP
> - +{monedasBonus} monedas
> - Accesorio especial: {accesorioNombre} para {nombrePlanta}

#### Personalizacion

> Tu campo ya se siente tuyo. Vamos a hacerlo oficial.
>
> **Nombra tu campo.** Puede ser el nombre de tu rancho, tu parcela, o lo que tu quieras.

*El usuario escribe un nombre.*

> **{nombreCampo}**. Suena bien. Ahora es tuyo de verdad.
>
> Tambien puedes elegir un accesorio para {nombrePlanta}. Se lo ha ganado.

*Se muestra selector de accesorios basicos (gorrito, panuelo, etc.).*

#### Resumen de valor acumulado

> Mira todo lo que has construido en 6 dias:
>
> - {numAlertas} alertas resueltas
> - {numMisiones} misiones completadas
> - {xpTotal} XP acumulado
> - {nombrePlanta} crecio de semilla a brote
> - Tu campo tiene nombre: **{nombreCampo}**
>
> Todo eso es tuyo. Nadie te lo puede quitar.

#### Cierre del dia

> **Racha: Dia 7 manana. Tu ceremonia de Guardian te espera.**
>
> Manana todo cambia. Descansa bien.

---

### Dia 7 — "Guardian del Campo"

**Tema**: Celebracion de 1 semana, desbloqueo de la app completa, hito de racha.
**Mecanicas introducidas**: Ligas, logros, tienda, galeria completa.

#### Briefing matutino — especial

> **Guardian.**
>
> Hoy es el dia. Hace una semana llegaste a cuidar tu campo. Hoy te conviertes en parte del Circulo.

#### Ceremonia de Guardian

*Animacion completa: confetti dorado, la planta florece por primera vez, musica de celebracion.*

> **Felicidades, Guardian del Campo.**
>
> 7 dias consecutivos cuidando tu tierra. 7 dias de patrullas, alertas resueltas y conocimiento ganado. {nombrePlanta} florecio por primera vez gracias a ti.
>
> El 93% de los guardianes que llegan a este punto siguen por toda la temporada. Eres uno de ellos.

#### Logro desbloqueado

> **Logro: Semana Perfecta** ⭐
>
> 7 dias consecutivos sin fallar. +250 XP.
>
> *"La constancia convierte semillas en cosechas."*

*Se genera una tarjeta compartible.*

> Comparte tu logro. Que todos sepan que hay un nuevo guardian en el campo.

#### Desbloqueo de ligas

> **Nuevo: Ligas de Guardianes**
>
> Has sido colocado en una liga con 30 agricultores de nivel similar. Cada semana, los mejores suben de rango. Los que se descuidan, bajan.
>
> Tu liga actual: **Semilla**. Tu posicion: por definir.
>
> Completa misiones y gana XP para subir en el ranking. Al final de la semana se reparten recompensas.

#### Desbloqueo completo

> El Circulo de Guardianes te da acceso a todo:
>
> - **Explorar**: Tu academia de conocimiento agricola. Rutas de aprendizaje con minijuegos y desafios.
> - **Tienda**: Accesorios para {nombrePlanta}, escudos de racha, potenciadores de XP y mas.
> - **Logros**: Tu galeria de medallas. Cada una cuenta una historia de tu campo.
> - **Ligas**: Compite con otros guardianes. Sube de rango cada semana.
>
> Todo esto se desbloqueo porque tu estuviste aqui 7 dias seguidos. Eso vale mas que cualquier medalla.

#### Cierre del dia

> **Racha: 7 dias. La base esta lista.**
>
> A partir de hoy, tu campo es tuyo para siempre. Tres misiones diarias, un briefing cada manana, y {nombrePlanta} a tu lado.
>
> Bienvenido al Circulo, Guardian.

---

## 2. DIALOGOS DE PLANTAGUARDIANA

### Mapa de emociones

Las emociones de PlantaGuardiana se determinan en `plantaEmotionEngine.ts`. Hay 7 estados emocionales que se cruzan con 5 contextos de la app, produciendo 35 variaciones de dialogo.

**Emociones**: feliz (`feliz`), preocupada (`preocupada`), triste (`triste`), emocionada (`emocionada`), dormida (`dormida`), orgullosa (`celebrando`), neutral (`neutral`)

**Contextos**: Briefing matutino, Respuesta a alerta, Mision completada, Hito de racha, Inactividad

---

### feliz (Corazones altos, misiones completas, sin alertas criticas)

#### Briefing matutino
- "Buenos dias! Tu campo se ve increible hoy. Yo tambien me siento bien."
- "Que bonito dia para ser guardian. Tu campo esta reluciente."
- "Amanecio verde por todas partes. Asi me gusta."

#### Respuesta a alerta
- "Esa alerta ya quedo resuelta! Sabia que podias."
- "Ni me preocupe. Tu siempre resuelves todo rapido."
- "Otra alerta menos. Tu campo esta en las mejores manos."

#### Mision completada
- "Mision cumplida! Cada dia eres mejor guardian."
- "Asi se hace! Yo aqui creciendo mientras tu trabajas."
- "Otra mision en la bolsa. Se siente bien, verdad?"

#### Hito de racha
- "{days} dias seguidos! Tu constancia me hace florecer."
- "Mira esa racha! Somos un gran equipo, tu y yo."
- "Cada dia que vienes, yo crezco un poquito mas. Gracias."

#### Inactividad
- "Te extrane ayer, pero hoy estas aqui y eso es lo que importa."
- "Que bueno que volviste! Tu campo te estaba esperando."
- "Estaba un poco sola, pero ya estoy mejor. Bienvenido de vuelta."

---

### preocupada (Alertas activas >= 3, o corazones bajos con alertas)

#### Briefing matutino
- "Guardian... hay varias alertas pendientes. Me ponen nerviosa."
- "No quiero alarmarte, pero hay cosas que necesitan tu atencion."
- "Buenos dias... aunque las alertas me tienen inquieta. Revisamos juntos?"

#### Respuesta a alerta
- "Que alivio! Una alerta menos. Pero todavia quedan mas..."
- "Gracias por resolver esa. Me siento un poco mejor."
- "Cada alerta que resuelves me quita un peso de encima."

#### Mision completada
- "Bien hecho con la mision. Pero no olvides las alertas, por favor."
- "Mision lista. Ahora si, vamos con esas alertas pendientes?"
- "Buen trabajo. Pero todavia me preocupan esas alertas..."

#### Hito de racha
- "{days} dias seguidos! Ojala podamos resolver esas alertas pronto."
- "La racha sigue, que bueno. Pero las alertas me quitan el sueno..."
- "Gracias por no faltar. Necesito tu ayuda con esas alertas."

#### Inactividad
- "Estuve sola con las alertas y me dio mucho pendiente. Ven pronto..."
- "Las alertas siguieron llegando y no habia nadie... Te necesito, Guardian."
- "Me preocupe mucho sin ti. Hay alertas que solo tu puedes resolver."

---

### triste (Corazones en 0)

#### Briefing matutino
- "Me siento debil hoy... se nos acabaron los corazones."
- "Buenos dias... aunque no me siento muy bien. Sin corazones, estoy fragil."
- "Hoy es un dia dificil. Sin corazones, todo se siente mas pesado."

#### Respuesta a alerta
- "Resolviste la alerta... gracias. Necesitaba eso."
- "Eso me levanto un poco el animo. Sigue asi, Guardian."
- "Cada cosa buena que haces me devuelve un poco de fuerza."

#### Mision completada
- "Gracias por no rendirte. Aunque estoy debil, tu me das esperanza."
- "Mision cumplida... eso me hace sentir un poco mejor."
- "No te rindas conmigo. Vamos a salir de esta juntos."

#### Hito de racha
- "Sigues aqui a pesar de todo... eso significa mucho para mi."
- "{days} dias. Aunque estoy debil, tu constancia me mantiene."
- "Gracias por no abandonarme. Vamos a recuperarnos."

#### Inactividad
- "Me siento marchita... sin corazones y sin ti, es muy dificil."
- "Guardian, te necesito. No puedo sola. Ven a ayudarme."
- "Sin ti y sin corazones... cada hora se siente muy larga."

---

### emocionada (Gano XP recientemente, racha >= 7 con corazones altos)

#### Briefing matutino
- "BUENOS DIAS! Estoy llena de energia hoy! Vamos a hacer cosas grandes!"
- "Siento que hoy va a ser un dia increible. Tu campo brilla!"
- "Desperte con toda la energia. Listo para la patrulla, Guardian?"

#### Respuesta a alerta
- "Boom! Alerta resuelta! Somos imparables!"
- "Otra alerta aplastada! Nadie se mete con nuestro campo!"
- "Asi se protege un campo! Estoy tan orgullosa de ti!"

#### Mision completada
- "MISION CUMPLIDA! Siento como crezco cada vez que logras algo!"
- "Eso fue genial! Dame otra mision, estoy lista para mas!"
- "Increible! Sigo creciendo gracias a todo lo que haces!"

#### Hito de racha
- "{days} dias! INCREIBLE! Somos la mejor dupla del campo!"
- "Esa racha ya no la para nadie! {days} dias y contando!"
- "Mira esa racha! Estoy tan emocionada que no quepo en mi maceta!"

#### Inactividad
- "Tenia tanta energia y no viniste... Pero hoy vamos con todo, verdad?"
- "Te extrane! Ven, que tengo energia de sobra para los dos!"
- "Aqui estoy, cargada y lista! Vamonos de patrulla!"

---

### dormida (Hora nocturna: 22:00 - 06:00)

#### Briefing matutino
*(No aplica en horario nocturno, pero si el usuario entra de madrugada:)*
- "Zzz... mmm? Eres tu, Guardian? Es muy temprano... pero que bueno que viniste."
- "Zzz... ah, hola... es de noche todavia. Tu campo descansa... yo tambien."
- "Zzz... shh... que todo esta tranquilo. Tu campo duerme en paz."

#### Respuesta a alerta
- "Zzz... mmm? Una alerta? A esta hora? Bueno... que bueno que la resolviste..."
- "Me despertaste... pero valio la pena. Alerta resuelta. Buenas noches de nuevo."
- "Zzz... ah, ya vi. Gracias por cuidarnos incluso de noche."

#### Mision completada
- "Zzz... cumpliendo misiones a estas horas? Eres un guardian de verdad..."
- "Ni dormida me pierdo tus logros... Buena mision, Guardian nocturno."
- "Zzz... ya vi que completaste la mision. Manana lo celebramos bien."

#### Hito de racha
- "Zzz... {days} dias... que bonito numero... celebramos manana, si?"
- "La racha sigue incluso de noche... Zzz... que guardian tan dedicado."
- "Zzz... {days} dias. Eso merece un sueno feliz... buenas noches."

#### Inactividad
- "Zzz... no te preocupes... por la noche esta bien descansar. Nos vemos manana."
- "Zzz... tu campo y yo estamos dormidos. Todo tranquilo. Duerme bien."
- "Zzz... manana es otro dia. Descansa, Guardian."

---

### celebrando / orgullosa (Subio de nivel recientemente)

#### Briefing matutino
- "Buenos dias al guardian que subio de nivel! Hoy empieza una nueva etapa!"
- "Todavia no puedo creerlo. SUBIMOS DE NIVEL! Que dia mas bonito."
- "Guardian nivel {nivel}! Se nota que este campo tiene al mejor cuidador."

#### Respuesta a alerta
- "Alerta resuelta por un guardian de nivel {nivel}. Nada puede con nosotros."
- "Con tu nuevo nivel, esas alertas tiemblan de verte llegar."
- "El campo ya sabe que tiene un guardian mas fuerte. Alerta eliminada."

#### Mision completada
- "Otro logro mas! A este nivel, no me sorprende. Me enorgullece."
- "Mision completada. Estas en racha y en nivel nuevo. Imparable."
- "Nivel nuevo, misiones cumplidas. Asi se escribe la historia de un buen guardian."

#### Hito de racha
- "{days} dias Y un nivel nuevo! Este es nuestro mejor momento!"
- "Racha de {days} dias mas un nivel recien alcanzado. No hay quien nos pare!"
- "Subimos de nivel y la racha sigue. Esto merece una fiesta en el campo!"

#### Inactividad
- "Subimos de nivel y luego... no volviste. Extranje la celebracion contigo."
- "Oye, que tenemos nivel nuevo! Ven a celebrar. Tu campo se ve hermoso."
- "No dejes que el impulso se pierda. Subimos de nivel, ahora a demostrarlo."

---

### neutral (Estado por defecto)

#### Briefing matutino
- "Buenos dias, Guardian. Tu campo te espera."
- "Otro dia, otra patrulla. Vamos a ver como esta todo."
- "Hola. Listo para revisar el campo?"

#### Respuesta a alerta
- "Alerta resuelta. Buen trabajo."
- "Una alerta menos. Tu campo esta mejor gracias a ti."
- "Hecho. Cada alerta resuelta es un paso adelante."

#### Mision completada
- "Mision cumplida. Sigue asi."
- "Bien hecho. Otra mision en el historial."
- "Completado. Tu progreso se nota."

#### Hito de racha
- "{days} dias de racha. Bien."
- "La racha continua. {days} dias."
- "{days} dias seguidos. La constancia da frutos."

#### Inactividad
- "Te estuve esperando. Que bueno que volviste."
- "Tu campo sigue aqui. Siempre te espera."
- "Bienvenido de vuelta. Hay cosas por hacer."

---

## 3. TEXTO DE NOTIFICACIONES

### Sistema de 5 etapas de escalacion

Las notificaciones escalan en tono emocional segun la inactividad del usuario. Cada etapa tiene 3 variaciones para evitar repeticion. La PlantaGuardiana es la voz en las etapas 3-5.

---

### Etapa 1 — Amigable (Dia normal, usuario activo)

**Trigger**: Hora del briefing matutino configurado por el usuario.

- "Buenos dias, Guardian. Tu campo te espera."
- "Tu briefing matutino esta listo. Veamos como amanecio tu campo."
- "Nuevo dia, nueva patrulla. Tu reporte esta listo."
- "Buenos dias. Tu campo necesita su revision diaria."
- "Hora de la patrulla, Guardian. Todo listo para ti."

---

### Etapa 2 — Informativa (Alerta especifica o mision pendiente)

**Trigger**: Alerta nueva, mision por expirar, o evento especifico.

#### Alertas
- "Alerta en {parcela}: {tipoAlerta}. Tu campo necesita atencion."
- "Nueva alerta detectada en {parcela}. Revisa los detalles."
- "Se detecto {tipoAlerta} en tu campo. Abre la app para investigar."

#### Misiones
- "Tienes {numMisiones} misiones pendientes. Se vencen a medianoche."
- "Te falta 1 mision para completar el dia. Todavia hay tiempo."
- "Misiones del dia casi listas. Un esfuerzo mas y listo."

#### Eventos
- "Tu PlantaGuardiana subio de tamano! Ven a verla."
- "Nuevo minijuego disponible: {nombreJuego}. Pruebalo."
- "Resultados de la liga actualizados. Subiste {numPosiciones} posiciones."

---

### Etapa 3 — Emocional (1 dia sin entrar, PlantaGuardiana habla)

**Trigger**: 24 horas sin actividad.

- "{nombrePlanta} te extrana. 'Guardian, mi tierra se siente sola sin ti.'"
- "{nombrePlanta} pregunta por ti: 'Cuando vuelve? Necesito que revise mi campo.'"
- "{nombrePlanta} esta esperandote: 'Hoy no viniste... espero que este todo bien.'"
- "'Guardian, tus alertas se estan acumulando...' — {nombrePlanta}"
- "{nombrePlanta} se ve un poco decaida. Tu presencia la anima."

---

### Etapa 4 — Urgente (2 dias sin entrar, racha en riesgo)

**Trigger**: 48 horas sin actividad. La racha se pierde al final del dia.

- "Tu racha de {days} dias esta en peligro. Si no entras hoy, se pierde."
- "ULTIMO DIA: tu racha de {days} dias se rompe a medianoche. {nombrePlanta} esta nerviosa."
- "{days} dias de esfuerzo a punto de perderse. Abre la app 1 minuto y salva tu racha."
- "Tu racha esta en riesgo. Usa tu Escudo de Racha o entra hoy para protegerla."
- "{nombrePlanta} esta aferrandose a tu racha: 'No dejes que se pierda todo lo que construimos.'"

---

### Etapa 5 — Ultima oportunidad (3+ dias sin entrar)

**Trigger**: 72+ horas sin actividad. Tono de perdida, no de culpa.

- "Tu planta se esta marchitando... Todavia puedes volver."
- "{nombrePlanta} ya no se mueve mucho. Te esta esperando, pero cada dia le cuesta mas."
- "Tu campo sigue aqui. {nombrePlanta} tambien. Pero te necesitan."
- "'Hace dias que no vienes... voy a seguir esperandote.' — {nombrePlanta}"
- "Vamos a dejar de mandarte mensajes. Pero tu campo y {nombrePlanta} siempre van a estar aqui cuando quieras volver."

---

### Reglas de notificacion

| Regla | Detalle |
|-------|---------|
| Frecuencia maxima | 1 notificacion por dia (excepto alertas criticas) |
| Horario | Solo entre 7 AM y 9 PM hora local |
| Etapa 5 | Maximo 2 notificaciones en esta etapa, luego silencio total |
| Re-engagement | Si el usuario vuelve despues de Etapa 5, reiniciar desde Etapa 1 con mensaje especial de bienvenida |
| Alertas criticas | Saltan el sistema de etapas. Se envian inmediatamente a cualquier hora. |

### Mensaje de re-engagement (despues de ausencia larga)

- "Bienvenido de vuelta, Guardian. No importa cuanto tiempo paso. Tu campo te estaba esperando."
- "{nombrePlanta} desperto en cuanto te vio. 'Sabia que ibas a volver.'"
- "El campo no guarda rencores. Solo necesita a su guardian. Bienvenido."

---

## 4. TEXTO DE DESBLOQUEO DE LOGROS

Cada logro tiene: nombre, texto de celebracion (aparece en el toast/modal), y frase motivacional.

---

### Onboarding (3 logros)

#### Primer Surco
**Toast**: "Logro desbloqueado: Primer Surco!"
**Celebracion**:
> Tu primera parcela esta registrada en SmartGrow. Cada gran cosecha empezo con un primer surco en la tierra. Este es el tuyo.
>
> *"La tierra no olvida a quien la cuida."*
>
> **+50 XP**

#### Ojo Satelital
**Toast**: "Logro desbloqueado: Ojo Satelital!"
**Celebracion**:
> Realizaste tu primer analisis satelital. Ahora ves tu campo como lo ve un astronauta: desde arriba, con datos que cuentan historias.
>
> *"El que ve mas lejos, cosecha mejor."*
>
> **+75 XP**

#### Manos a la Obra
**Toast**: "Logro desbloqueado: Manos a la Obra!"
**Celebracion**:
> Tu primera tarea completada. Las palabras son bonitas, pero los resultados se dan en el campo. Y tu ya empezaste.
>
> *"No hay tierra esteril para manos que trabajan."*
>
> **+50 XP**

---

### Monitoreo — Rachas (4 logros)

#### Constancia
**Toast**: "Logro desbloqueado: Constancia!"
**Celebracion**:
> 3 dias consecutivos revisando tu campo. Una semilla tarda 3 dias en germinar. Tu habito tambien.
>
> *"Tres dias son el primer paso de una racha que no se detiene."*
>
> **+100 XP**

#### Semana Perfecta
**Toast**: "Logro desbloqueado: Semana Perfecta!"
**Celebracion**:
> 7 dias sin fallar. Una semana completa de patrullas, alertas resueltas y tu campo creciendo. Eres parte del Circulo de Guardianes.
>
> *"La constancia convierte semillas en cosechas."*
>
> **+250 XP**

#### Mes de Hierro
**Toast**: "Logro desbloqueado: Mes de Hierro!"
**Celebracion**:
> 14 dias consecutivos. Dos semanas de hierro. Tu campo sabe que puede contar contigo llueva o truene.
>
> *"El hierro se forja en el fuego de la constancia."*
>
> **+500 XP**

#### Agricultor Dedicado
**Toast**: "Logro desbloqueado: Agricultor Dedicado!"
**Celebracion**:
> 30 dias seguidos. Un mes completo. Tu campo y tu PlantaGuardiana nunca habian estado tan fuertes. Esto ya no es un habito — es parte de quien eres.
>
> *"30 dias forjan a un guardian. 30 cosechas forjan a una leyenda."*
>
> **+1000 XP**

---

### Precision (5 logros)

#### Campo Dorado
**Toast**: "Logro desbloqueado: Campo Dorado!"
**Celebracion**:
> Tu NDVI promedio supero 0.7. Eso significa que tu campo esta en condiciones excepcionales. La vegetacion resplandece.
>
> *"Cuando el campo brilla, el guardian sonrie."*
>
> **+200 XP**

#### Vigilante
**Toast**: "Logro desbloqueado: Vigilante!"
**Celebracion**:
> 5 alertas resueltas. Ya no solo patrullas — defiendes. Tu campo esta mas seguro contigo.
>
> *"El mejor guardian no es el que nunca tiene alertas, sino el que siempre las resuelve."*
>
> **+150 XP**

#### Paz en el Campo
**Toast**: "Logro desbloqueado: Paz en el Campo!"
**Celebracion**:
> 7 dias sin alertas activas. Tu campo esta en paz. Eso no pasa por suerte — pasa porque alguien lo cuida bien.
>
> *"La paz en el campo es el fruto de la vigilancia."*
>
> **+300 XP**

#### Detector Temprano
**Toast**: "Logro desbloqueado: Detector Temprano!"
**Celebracion**:
> Resolviste una alerta en menos de 24 horas. Reaccion rapida, campo protegido. Asi trabaja un verdadero guardian.
>
> *"En el campo, un dia de ventaja vale por una temporada."*
>
> **+100 XP**

#### Campo Verde
**Toast**: "Logro desbloqueado: Campo Verde!"
**Celebracion**:
> 14 dias con NDVI mayor a 0.6. Dos semanas de vegetacion saludable sostenida. Tu campo es un ejemplo de constancia.
>
> *"Lo verde no se mantiene solo. Se mantiene con atencion."*
>
> **+250 XP**

---

### Maestria — Niveles (4 logros)

#### Aprendiz del Campo (Nivel 2)
**Toast**: "Logro desbloqueado: Aprendiz del Campo!"
**Celebracion**:
> Nivel 2 alcanzado. Ya no eres novato. Tu campo nota la diferencia y tu PlantaGuardiana crece mas rapido.
>
> *"Todo experto fue primero un aprendiz que no se rindio."*

#### Agricultor de Verdad (Nivel 3)
**Toast**: "Logro desbloqueado: Agricultor de Verdad!"
**Celebracion**:
> Nivel 3. Dominas las bases del monitoreo agricola. Sabes leer tu campo, resolver alertas y mantener tu racha. Tu campo esta en buenas manos.
>
> *"Agricultor no es quien tiene tierra. Es quien la entiende."*

#### Experto en el Campo (Nivel 4)
**Toast**: "Logro desbloqueado: Experto en el Campo!"
**Celebracion**:
> Nivel 4: Experto. Pocos guardianes llegan aqui. Tu conocimiento, constancia y dedicacion te ponen entre los mejores. Tu campo es un ejemplo a seguir.
>
> *"El experto ve en el campo lo que otros solo pisan."*

#### Maestro Agricultor (Nivel 5)
**Toast**: "Logro desbloqueado: Maestro Agricultor!"
**Celebracion**:
> Nivel 5: Maestro. Has alcanzado la cima. No hay nivel mas alto porque ya no necesitas que nadie te guie. Tu eres la guia. Tu campo es leyenda.
>
> *"Maestro es quien siembra sabiduria y cosecha respeto."*

---

### Social (3 logros)

#### Narrador del Campo
**Toast**: "Logro desbloqueado: Narrador del Campo!"
**Celebracion**:
> Generaste tu primera Memoria. Tu campo tiene historias y tu eres quien las cuenta. Cada Memoria es un capitulo de tu historia como guardian.
>
> *"El campo habla. El guardian lo escucha. El narrador lo escribe."*
>
> **+100 XP**

#### Embajador SmartGrow
**Toast**: "Logro desbloqueado: Embajador SmartGrow!"
**Celebracion**:
> Compartiste una vista publica de tu campo. El mundo merece ver lo que un buen guardian puede lograr. Eres embajador de tu tierra.
>
> *"Compartir es la cosecha mas generosa."*
>
> **+75 XP**

#### Cronista
**Toast**: "Logro desbloqueado: Cronista!"
**Celebracion**:
> 5 Memorias generadas. Ya tienes un archivo completo de la vida de tu campo. Cada Memoria es un testigo de tu trabajo y tu progreso.
>
> *"Quien documenta su campo, documenta su legado."*
>
> **+200 XP**

---

### Exploracion (3 logros)

#### Multi-Terreno
**Toast**: "Logro desbloqueado: Multi-Terreno!"
**Celebracion**:
> 3 parcelas registradas. Tu dominio crece. Mas tierra bajo tu cuidado significa mas responsabilidad — y mas oportunidades.
>
> *"El guardian que conoce muchas tierras entiende mejor la suya."*
>
> **+150 XP**

#### Analista de Datos
**Toast**: "Logro desbloqueado: Analista de Datos!"
**Celebracion**:
> 10 analisis satelitales revisados. Ya no solo ves tu campo — lo lees. Los datos cuentan historias y tu sabes interpretarlas.
>
> *"Donde otros ven parcelas, tu ves datos. Donde otros ven datos, tu ves decisiones."*
>
> **+100 XP**

#### Automatizador
**Toast**: "Logro desbloqueado: Automatizador!"
**Celebracion**:
> Tu primera regla automatica creada. Tu campo ahora trabaja un poco solo, gracias a tu ingenio. La tecnologia es tu herramienta.
>
> *"El guardian sabio enseña a su campo a cuidarse solo."*
>
> **+75 XP**

---

### Especiales (3 logros)

#### Madrugador
**Toast**: "Logro desbloqueado: Madrugador!"
**Celebracion**:
> Revisaste tu campo antes de las 7 AM. El rocio todavia estaba en las hojas y tu ya estabas patrullando. Ese compromiso vale oro.
>
> *"Al que madruga, el campo le ayuda."*
>
> **+50 XP**

#### Noctambulo
**Toast**: "Logro desbloqueado: Noctambulo!"
**Celebracion**:
> Revision nocturna despues de las 10 PM. Tu campo duerme pero tu no. Un guardian que cuida de noche tambien cuida los suenos de su tierra.
>
> *"De noche, el campo descansa. El guardian, jamas."*
>
> **+50 XP**

#### Primera Temporada
**Toast**: "Logro desbloqueado: Primera Temporada!"
**Celebracion**:
> Completaste tu primer ciclo de cultivo con SmartGrow. Desde la siembra hasta la cosecha, estuviste presente. Esto es lo que significa ser guardian: acompanar a la tierra en todo su camino.
>
> *"Una temporada completa. Un guardian completo."*
>
> **+500 XP**

---

## 5. MENSAJES DE SUBIDA DE NIVEL

### Estructura

Cada nivel tiene: nombre, mensaje principal, frase de PlantaGuardiana, y resumen de lo que se desbloquea.

Los niveles mapean directamente a `xpConfig.ts`:
- Nivel 1: Novato (0-499 XP)
- Nivel 2: Aprendiz (500-1,499 XP)
- Nivel 3: Agricultor (1,500-3,999 XP)
- Nivel 4: Experto (4,000-9,999 XP)
- Nivel 5: Maestro (10,000+ XP)

Nota: El Master Plan usa los nombres Novato > Brote > Guardian > Veterano > Maestro como vision futura. Los nombres actuales en el codigo son Novato > Aprendiz > Agricultor > Experto > Maestro. Se documentan ambas versiones; la implementacion actual usa los del codigo.

---

### Nivel 1 → Nivel 2: Aprendiz (Brote)

**Titulo del modal**: "NIVEL 2: APRENDIZ"

**Mensaje principal**:
> Ya no eres novato, Guardian.
>
> Cada patrulla, cada alerta resuelta, cada mision cumplida te trajo hasta aqui. Tu campo lo siente. {nombrePlanta} lo demuestra.
>
> A partir de ahora, las misiones seran un poco mas desafiantes y las recompensas mas generosas. Tu campo necesita un guardian que crece, y eso es exactamente lo que estas haciendo.

**Frase de PlantaGuardiana**:
> "Siento como mis raices se hacen mas fuertes. Es por ti, Guardian."

**Desbloqueado**:
- Misiones de dificultad media
- Acceso a estadisticas de campo detalladas

---

### Nivel 2 → Nivel 3: Agricultor (Guardian)

**Titulo del modal**: "NIVEL 3: AGRICULTOR"

**Mensaje principal**:
> Agricultor de verdad.
>
> Ese titulo no se regala — se gana en el campo, dia tras dia. Tu conoces tu tierra, sabes leer sus senales y actuas cuando es necesario. Eso te hace diferente.
>
> A partir de ahora tienes acceso a herramientas avanzadas. Porque un agricultor de verdad merece herramientas de verdad.

**Frase de PlantaGuardiana**:
> "Mira cuanto hemos crecido juntos. Ya no soy un brote — y tu ya no eres un aprendiz."

**Desbloqueado**:
- Analisis de tendencias de NDVI
- Comparacion historica de parcelas
- Misiones semanales avanzadas

---

### Nivel 3 → Nivel 4: Experto (Veterano)

**Titulo del modal**: "NIVEL 4: EXPERTO"

**Mensaje principal**:
> Experto en el Campo.
>
> Pocos guardianes llegan aqui. No es cuestion de tiempo — es cuestion de compromiso. Tu constancia, tu conocimiento y tu dedicacion te pusieron entre los mejores.
>
> A partir de ahora, puedes guiar a otros guardianes. Tu experiencia es tan valiosa como tus datos satelitales.

**Frase de PlantaGuardiana**:
> "Guardian... ya casi me alcanzas en tamano. Es broma. Pero de verdad: estoy muy orgullosa."

**Desbloqueado**:
- Laboratorio de Estrategia (automatizaciones avanzadas)
- Vista previa del modo Mentor
- Desafios de temporada exclusivos

---

### Nivel 4 → Nivel 5: Maestro

**Titulo del modal**: "NIVEL 5: MAESTRO"

**Mensaje principal**:
> Maestro Agricultor.
>
> Has alcanzado el nivel mas alto. No porque sea facil, sino porque no te detuviste. Cada dia, cada alerta, cada mision te forjo en lo que eres hoy: un verdadero maestro del campo.
>
> No hay nivel mas alto porque ya no necesitas que nadie te guie. Tu eres la guia para otros. Tu campo es leyenda. Tu historia, inspiracion.

**Frase de PlantaGuardiana**:
> "Desde la primera semilla hasta hoy. Todo lo que soy es porque tu nunca dejaste de cuidar. Gracias, Maestro."

**Desbloqueado**:
- Modo Mentor completo
- Cosmeticos legendarios para PlantaGuardiana
- Insignia de Maestro en el perfil y leaderboard
- Acceso a herramientas experimentales

---

### Mensaje generico (por si se necesita un fallback)

> Subiste al nivel {nivel}: {nombre}. Tu dedicacion esta dando frutos. Cada nivel es una cosecha de todo lo que has sembrado. Sigue asi, Guardian.

---

## APENDICE: Guia de Estilo Narrativo

### Reglas de voz

| Regla | Detalle |
|-------|---------|
| Persona | Segunda persona singular (tu). Nunca usted. |
| Tono | Calido, alentador, nunca condescendiente. El usuario es un profesional. |
| Metaforas | Siempre agricolas: sembrar, cosechar, raices, tierra, brote, florecer. |
| Espanol | Mexicano natural. "Orale" no, pero "que bueno", "va a estar bien", "echale ganas" si. |
| Longitud | Mensajes cortos en notificaciones (< 50 caracteres titulo, < 100 cuerpo). Narrativa larga solo en celebraciones y resumen. |
| Emojis | Permitidos en toasts y notificaciones. Prohibidos en narrativa larga (se siente infantil). |
| PlantaGuardiana | Habla en primera persona. Personalidad: curiosa, leal, un poco dramatica cuando esta triste. Nunca sarcastica. |
| Perdida | Nunca culpar al usuario. Siempre ofrecer un camino de regreso. "Tu campo te espera" no "abandonaste tu campo". |
| Genero | Neutro cuando sea posible. "Guardian" es neutro. Evitar "el/la usuario". |

### Variables disponibles para interpolacion

| Variable | Descripcion | Ejemplo |
|----------|-------------|---------|
| `{nombrePlanta}` | Nombre de la PlantaGuardiana | "Lupita" |
| `{nombreCampo}` | Nombre del campo/rancho | "El Rancho Grande" |
| `{days}` | Dias de racha | "14" |
| `{nivel}` | Numero de nivel | "3" |
| `{nombre}` | Nombre del nivel | "Agricultor" |
| `{xp}` | Cantidad de XP | "250" |
| `{parcela}` | Nombre de la parcela | "Parcela Norte" |
| `{tipoAlerta}` | Tipo de alerta | "Humedad baja" |
| `{numMisiones}` | Misiones pendientes | "2" |
| `{count}` | Conteo generico | "5" |
| `{temperatura}` | Temperatura actual | "24C" |
| `{condicionClima}` | Estado del clima | "Cielo despejado" |
| `{estadoSalud}` | Estado de salud del campo | "saludable" |
| `{hora}` | Hora configurada | "7:00 AM" |

---

*Este documento es la fuente de verdad para todo el contenido narrativo de SmartGrow. Cada texto aqui debe implementarse tal cual en los templates de `src/lib/narrativeTemplates.ts` y en los componentes de UI correspondientes.*
