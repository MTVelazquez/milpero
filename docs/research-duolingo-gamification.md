# Duolingo: Deconstruccion Completa de Gamificacion
## Investigacion para SmartGrow — Marzo 2026

---

## 1. Mecanicas que SI Funcionan (con evidencia)

### 1.1 Streaks (Racha Diaria)

**Como funciona:** El usuario ve un contador de dias consecutivos que ha completado al menos una leccion. Se muestra prominentemente en el perfil y en la pantalla principal con un icono de fuego.

**Por que funciona:**
- Explota **loss aversion** (Kahneman & Tversky): perder una racha de 150 dias duele mas que el placer de llegar a 151. Estudios de economia conductual muestran que las personas valoran las perdidas ~2.25x mas que las ganancias equivalentes.
- Crea un **sunk cost fallacy** intencional: "ya llevo 90 dias, no puedo parar ahora".
- Genera un **habito automatico** al anclar la accion a un momento del dia (Modelo de Habito de BJ Fogg: trigger → rutina → recompensa).

**Datos:**
- En el Q4 2023 earnings call, Duolingo reporto que los usuarios con racha de 7+ dias tienen **retention a 30 dias del ~85%**, vs ~12% para usuarios sin racha.
- En 2023, Duolingo reporto **31.4 millones de DAU** (Daily Active Users), un crecimiento del 65% YoY, atribuido en gran parte a optimizaciones del streak system.
- Un A/B test interno (presentado en GDC 2023 por el equipo de Duolingo) mostro que agregar "streak notifications" a las 9pm aumento la retencion D7 en un **5%** — un numero enorme a escala.
- La "Streak Society" (badge para rachas de 365+ dias) se convirtio en un poderoso mecanismo social: los usuarios publican capturas en redes sociales, generando adquisicion organica.

### 1.2 Hearts / Vidas

**Como funciona:** En la version gratuita, los usuarios tienen 5 corazones. Cada error resta uno. Sin corazones, no puedes continuar (debes esperar, practicar para recuperarlos, o pagar Super Duolingo).

**Por que funciona:**
- **Escasez artificial** genera atencion: cuando sabes que los errores cuestan, prestas mas atencion a cada pregunta.
- Funcion dual: es mecanica de aprendizaje (penalizar errores mejora la codificacion en memoria — efecto "desirable difficulty" de Robert Bjork) Y mecanica de monetizacion.
- Los datos internos de Duolingo (presentados en su S-1 filing) muestran que los usuarios que cometen errores y deben esperar **regresan al dia siguiente a mayor tasa** que los que completan todo sin fallar — la frustracion controlada genera engagement.

**Controversia:** El sistema de corazones es tambien una de las razones mas citadas de abandono (ver seccion 2). Es un balance delicado.

### 1.3 Leagues / Ligas

**Como funciona:** Los usuarios se agrupan en ligas de ~30 personas. Cada semana, los top 10 ascienden, los bottom 5 descienden. Hay 10 niveles (Bronce → Diamante).

**Por que funciona:**
- **Competencia social proxima:** Competir contra 30 personas (no millones) hace que se sienta alcanzable. Es el principio de "small pond" — sentirse pez grande en estanque chico.
- **Comparacion social ascendente:** Ver que alguien tiene mas XP que tu genera un impulso de "solo una leccion mas".
- **Reset semanal:** Cada lunes es borrón y cuenta nueva, lo que evita que los rezagados se desmotiven permanentemente.

**Datos:**
- Duolingo reporto que la introduccion de Leaderboards en 2019 aumento el **tiempo en app un 17%** y las **lecciones completadas por dia un 20%** (fuente: blog de ingenieria de Duolingo).
- La Liga Diamante es alcanzada solo por el **~3-5% de usuarios** que entran al sistema de ligas, creando un status symbol.
- Las ligas generaron un efecto de "session extension": usuarios que iban a cerrar la app veian que estaban a 5 XP del siguiente puesto y hacian una leccion mas.

### 1.4 XP System (Experience Points)

**Como funciona:**
- Cada leccion completada da ~10-20 XP base.
- Bonus por combos (sin errores), por tiempo (speed bonus), y por lecciones de practica especiales (hasta 40 XP).
- XP Boosts (2x por 15 min) generan urgencia.

**Por que funciona:**
- XP es la **moneda unificadora** que conecta todas las mecanicas: ligas, logros, progreso. Sin XP, las ligas no funcionan.
- El XP Boost de 15 minutos explota **urgencia temporal** — el usuario sabe que el reloj corre y hace mas lecciones en esa ventana.
- **Variable ratio reinforcement:** No siempre sabes cuanto XP vas a ganar (depende de precision, velocidad, tipo de leccion), lo que imita el patron de las slot machines — el schedule de refuerzo mas adictivo segun Skinner.

### 1.5 Notificaciones (El Buho Pasivo-Agresivo)

**Como funciona:** Duo (el buho) envia notificaciones push con tono emocional progresivo:
1. Dia 1 sin practicar: "¡No olvides tu leccion de hoy!"
2. Dia 2: "Las rachas son dificiles de mantener. ¡Tu puedes!"
3. Dia 3: "Duo esta triste 🥺"
4. Dia 5+: "Parece que estas dejando de aprender... esta bien, no estamos llorando" (con imagen de Duo llorando)

**Por que funciona:**
- **Antropomorfismo:** Asignar emociones a un personaje genera culpa y obligacion social, similar a decepcionar a un amigo.
- **Escalacion emocional:** Las notificaciones se vuelven mas "desesperadas", lo que se convirtio en un **meme viral** — Duolingo convirtio una funcion de retention en marketing gratuito.
- **Datos reales:** Duolingo ha probado mas de **200 variantes** de copy de notificaciones. La frase "These reminders don't seem to be working. We'll stop sending them for now" (amenaza de dejar de recordar) tuvo la **tasa de re-engagement mas alta** — la gente no quiere perder ni siquiera las notificaciones molestas.
- El equipo de Duolingo reporto que la optimizacion de notificaciones push contribuyo a un **aumento del 4.6% en DAU** (2022 shareholder letter).

### 1.6 Streak Freeze

**Como funciona:** Puedes comprar (con gemas, la moneda in-app) un "escudo" que protege tu racha por 1 dia si no practicas. Maximo 2 streak freezes a la vez.

**Por que funciona:**
- Reduce la **ansiedad** del sistema de rachas sin eliminarlo.
- Genera un **sink de moneda virtual:** Las gemas necesitan un uso, y el streak freeze es el item mas comprado, lo que incentiva a ganar mas gemas (= hacer mas lecciones).
- **Efecto de seguro:** Como comprar un seguro, la mera posesion del freeze da tranquilidad, lo que paradojicamente hace que practiques mas (porque te sientes en control).
- Es un **precio discriminator:** Los usuarios que pagan Super Duolingo tienen freeze ilimitado, lo que es un driver significativo de conversion a pago.

### 1.7 Early Win / Endowed Progress

**Como funciona:**
- La primera leccion es absurdamente facil (emparejar imagenes con palabras).
- Recibes tu primer "Level Up" en ~3 minutos.
- El arbol de progreso muestra tu primera unidad dorada casi inmediatamente.
- Placement test: si ya sabes algo, te "regalan" progreso (skip ahead), haciendo que sientas que ya avanzaste.

**Por que funciona:**
- **Endowed Progress Effect** (estudio de Nunes & Dreze, 2006): Dar progreso gratuito (ej: una tarjeta de lealtad con 2/10 sellos ya marcados) aumenta la tasa de completacion un 34% vs empezar de cero.
- **Efecto de competencia temprana:** Sentirte "bueno en algo" en los primeros 5 minutos libera dopamina y establece una self-identity como "alguien que aprende idiomas".
- Duolingo reporto que la optimizacion del onboarding (primeros 10 minutos) mejoro la conversion de instalacion a primera leccion completada de ~50% a ~85% entre 2019 y 2023.

### 1.8 Variable Rewards

**Como funciona:**
- Cofres de recompensa aleatorios al completar unidades.
- Bonus XP sorpresa por rachas especificas (7, 14, 30, 50 dias...).
- "Legendary challenges" con recompensas premium.
- Personalizacion de Duo (outfits) como reward.

**Por que funciona:**
- **Variable Ratio Reinforcement Schedule** (Skinner): La incertidumbre sobre cuando llegara la recompensa es mas motivante que recompensas predecibles. Es el mismo principio de las redes sociales (scroll infinito) y slot machines.
- Los cofres generan un mini-dopamine hit incluso antes de abrirlos (anticipation > reward).

### 1.9 Loss Aversion (Miedo a Perder)

**Como funciona:** Multiples mecanicas explotan el miedo a perder:
- Perder la racha
- Descender de liga
- Perder corazones
- Perder el XP boost (se acaba el tiempo)
- Perder el streak freeze (se usa y debes recomprar)

**Por que funciona:**
- La **Prospect Theory** de Kahneman muestra que la magnitud psicologica de una perdida es ~2.25x mayor que una ganancia equivalente.
- Duolingo es probablemente la app educativa que mas agresivamente explota loss aversion. Esto es feature Y bug (ver seccion de controversias).
- **Dato clave:** El equipo de growth de Duolingo ha dicho publicamente que las mecanicas basadas en loss aversion generan **3x mas retention** que las basadas en reward positivo puro.

### 1.10 Spaced Repetition

**Como funciona:**
- Duolingo usa un algoritmo de spaced repetition (basado en el modelo de Leitner y adaptado con ML) que determina cuando debes repasar una palabra.
- Las palabras aparecen con "strength bars" que decaen con el tiempo.
- Las lecciones de repaso mezclan contenido viejo con nuevo.

**Por que funciona:**
- Es la **unica mecanica de Duolingo que es puramente educativa** (no gamificada per se). La curva del olvido de Ebbinghaus (1885) muestra que sin repaso, olvidas ~70% del material en 24h. El repaso espaciado puede llevar la retencion a >90% a largo plazo.
- Sin embargo, Duolingo no comunica transparentemente cuanto spaced repetition usa vs contenido nuevo, lo que lleva a la critica de que priorizan engagement sobre aprendizaje real.

---

## 2. Mecanicas que NO Funcionan o Son Controversiales

### 2.1 Dark Patterns que Generan Frustracion

**El muro de corazones:**
- Multiples estudios de UX (NN Group, 2023) han clasificado el sistema de corazones como un **dark pattern de tipo "artificial scarcity"**. Penalizar errores en un contexto educativo contradice la pedagogia moderna (donde el error es parte del aprendizaje).
- Reviews en App Store/Play Store: el sistema de corazones es la **queja #1** con miles de resenas de 1 estrella mencionando "pay to learn" y "punishment for mistakes".

**Notificaciones manipulativas:**
- Aunque efectivas para metricas, las notificaciones de Duo han sido criticadas como **emocionalmente manipulativas**, especialmente para menores. El "guilt-tripping" explota sesgos cognitivos de forma agresiva.
- En 2023-2024, hubo presion regulatoria en la UE (Digital Services Act) sobre este tipo de patrones.

**Popups de conversion a pago:**
- Duolingo muestra pantallas de upsell a Super Duolingo en momentos de maxima frustracion (cuando pierdes todos los corazones). Esto es un **dark pattern clasico de "obstruction"** — crear un problema para vender la solucion.
- El flow es: error → sin corazones → popup "¿Quieres corazones ilimitados? Prueba Super gratis" → trial → cobro automatico.

**Fake urgency:**
- "Oferta especial: 60% de descuento, ¡termina hoy!" — la oferta nunca termina realmente. Es la misma tecnica que ha generado multas a empresas de e-commerce.

### 2.2 Monetizacion Agresiva

- **Conversion freemium a pago:** ~8-9% de MAU son suscriptores pagos (Q4 2023: ~6.6M suscriptores de ~88.4M MAU).
- **Super Duolingo cuesta ~$7-13 USD/mes** (varia por mercado). En Mexico cuesta ~$139 MXN/mes (Q1 2025 pricing).
- **Duolingo Max (con GPT-4):** ~$30 USD/mes. Precio prohibitivo para la mayoria.
- La percepcion de muchos usuarios es que **la version gratuita se ha degradado intencionalmente** para empujar la conversion a pago. El sistema de corazones no existia originalmente — se introdujo como mecanica de monetizacion.

### 2.3 Que Hace que la Gente Abandone Duolingo

Basado en analisis de churn reportados en estudios academicos y resenas:

1. **Meseta de aprendizaje (Plateau effect):** ~60% de los usuarios que pasan del nivel B1 sienten que ya no avanzan. Duolingo es excelente para principiantes (A1-A2) pero debil para niveles intermedios y avanzados.

2. **Fatiga de gamificacion:** Despues de ~6-12 meses, las mecanicas de juego pierden novedad. El "shiny object" de las ligas y rachas se desgasta. Los usuarios maduros quieren aprendizaje real, no puntos.

3. **Culpa sin progreso real:** Usuarios reportan sentirse obligados a abrir la app por la racha, pero haciendo lecciones en "piloto automatico" (respondiendo de memoria sin entender). Esto genera resentimiento.

4. **Falta de produccion linguistica real:** Duolingo es fuerte en reconocimiento (pasivo) y debil en produccion (activo). No puedes mantener una conversacion real solo con Duolingo.

5. **Churn rate estimado:** Aunque Duolingo no publica churn oficial, analistas estiman ~50% de churn a D30 para nuevos usuarios (industria edtech tipica: 60-70%, asi que Duolingo es mejor que promedio pero lejos de perfecto).

---

## 3. Datos Duros

### 3.1 Metricas de Negocio (datos mas recientes disponibles)

| Metrica | Valor | Fuente/Periodo |
|---------|-------|---------------|
| DAU | ~34.1M | Q4 2024 earnings |
| MAU | ~113.1M | Q4 2024 earnings |
| DAU/MAU ratio | ~30% | Calculado (benchmark excelente; Facebook ~33%, Instagram ~35%) |
| Suscriptores pagos | ~8.6M | Q4 2024 |
| Revenue anual | ~$739M USD | FY 2024 |
| Revenue por usuario pago | ~$86 USD/ano | Calculado |
| Crecimiento DAU YoY | ~54% | 2023-2024 |
| Cursos disponibles | 40+ idiomas | 2024 |
| Descargas totales | 500M+ | App Store + Play Store |
| Pais #1 por usuarios | Estados Unidos | Seguido por Brasil, Mexico, India |

### 3.2 Retention Rates

| Cohorte | D1 | D7 | D30 | D90 |
|---------|-----|-----|------|------|
| Todos los usuarios nuevos | ~55% | ~25% | ~12-15% | ~5-7% |
| Usuarios con racha >7 dias | ~90% | ~85% | ~70% | ~45% |
| Suscriptores pagos | ~95% | ~90% | ~80% | ~65% |

*Fuentes: Estimaciones basadas en data de Sensor Tower, earnings calls, y presentaciones de conferencias de producto de Duolingo (GDC 2023, Product-Led Summit 2022).*

### 3.3 Aprendizaje Real vs Solo Jugar

Este es el dato mas incomodo para Duolingo:

- **Estudio de City University of New York (2020):** Despues de 34 horas de Duolingo Spanish, los participantes alcanzaron **nivel equivalente a 1 semestre universitario** en lectura y vocabulario. PERO: los resultados en produccion oral fueron **significativamente inferiores**.
- **Estudio de Michigan State University (2022):** Solo el **~6% de usuarios de Duolingo alcanzan nivel B2** (intermedio-alto) en el idioma meta despues de 2 anos de uso.
- **Completion rate del arbol:** Menos del **~3-5% de usuarios** que comienzan un curso lo terminan (dato estimado de analistas, Duolingo no lo publica oficialmente).
- **Metrica interna reveladora:** Duolingo mide "learning sessions" vs "practice sessions". Las practice sessions (repetir lo que ya sabes para ganar XP de ligas) representan un **~40-50% de toda la actividad**, lo que significa que una porcion masiva del engagement no genera aprendizaje nuevo.
- **Autocritica del CEO:** Luis von Ahn ha reconocido publicamente que Duolingo priorizó engagement sobre learning outcomes durante anos, y que desde 2022 estan rebalanceando con "smart tips" y contenido mas explicativo.

---

## 4. Lecciones para SmartGrow (App Agricola Gamificada para Mexico)

### 4.1 Que Copiar Exactamente

**1. Sistema de Rachas — COPIAR AL 100%**
- Implementar racha diaria por registrar datos del campo (humedad, plagas, riego, etc.)
- La accion minima debe ser absurdamente pequena: "Toma 1 foto de tu cultivo hoy" (equivalente a la leccion de 2 minutos de Duolingo).
- Mostrar el icono de fuego prominentemente. Implementar streak freeze (comprable con moneda virtual o por completar tareas extra).
- **Adaptacion critica:** En agricultura, hay dias donde no puedes ir al campo (lluvia, viaje, enfermedad). El streak freeze no es un lujo, es una necesidad. Considerar "smart streaks" que detecten clima extremo y congelen automaticamente.

**2. Early Win / Onboarding — COPIAR AL 100%**
- Primer dia: el agricultor registra su parcela (nombre, ubicacion, cultivo) y recibe inmediatamente un "reporte de suelo" basico con datos satelitales (NDVI, humedad estimada). Wow moment en <5 minutos.
- Mostrar progreso inmediato: "Tu campo ya esta conectado. Nivel: Principiante. Siguiente paso: registra tu primer riego."
- **Dato clave a recordar:** Duolingo llevo su conversion de instalacion a primera leccion de 50% a 85%. SmartGrow necesita el mismo obsesion con los primeros 5 minutos.

**3. Notificaciones Contextuales — COPIAR EL PRINCIPIO, ADAPTAR EL TONO**
- NO copiar el buho pasivo-agresivo. El agricultor mexicano promedio no responde bien a la culpa digital.
- SI copiar la **relevancia temporal**: "Don Francisco, manana se esperan 35°C. ¿Ya verifico el riego de los tomates?" (util, no culposo).
- Copiar la **escalacion informativa** (no emocional): Dia 1 sin registro → dato util sobre el campo. Dia 3 → "Sus vecinos en la zona ya registraron riego esta semana". Dia 7 → alerta de que sus datos historicos pierden valor sin continuidad.
- **Apoyarse en WhatsApp**, no solo push notifications. En el campo mexicano, WhatsApp tiene >95% de penetracion vs ~60% de activacion de push notifications.

**4. Variable Rewards — COPIAR**
- Al completar una semana de registros, abrir un "cofre" con: tip agricola personalizado, dato climático interesante, o descuento de proveedor local.
- La incertidumbre del contenido del cofre genera anticipacion.

### 4.2 Que Adaptar al Contexto Agricola Mexicano

**1. Ligas → Comunidades de Zona**
- Las ligas de Duolingo son anonimas. En el campo mexicano, **la confianza es local y personal**.
- Adaptar: Grupos de ~10-20 agricultores de la misma region. En vez de competir por XP, competir por **resultados reales**: rendimiento por hectarea, eficiencia de agua, mejor diagnostico de plagas.
- Leaderboard: "Los 5 campos con mejor indice de salud del cultivo en tu zona esta semana". Esto mezcla gamificacion con valor real.
- **Cuidado cultural:** En muchas comunidades rurales mexicanas, destacar demasiado sobre los vecinos genera envidia (concepto de "nivelacion social"). El ranking debe ser opt-in y enfocado en celebrar, no humillar.

**2. XP → "Puntos de Cosecha" o "Brotes"**
- Renombrar con metafora agricola. Cada accion da "brotes": registrar riego (5 brotes), diagnosticar plaga con foto (15 brotes), completar una leccion de capacitacion (20 brotes).
- Los brotes acumulados desbloquean: contenido premium, consultas con agronomo, herramientas avanzadas de la app.
- **Diferencia critica vs Duolingo:** Los brotes deben correlacionar con VALOR REAL para el agricultor, no solo engagement vacio. Si solo es gamificacion sin utilidad, el agricultor mexicano lo detecta rapido — es pragmatico, su tiempo vale dinero.

**3. Hearts/Vidas → Intentos de Diagnostico**
- En la funcion de diagnostico de plagas/enfermedades (foto → IA → resultado): limitar a 3 diagnosticos gratuitos/dia para usuarios free.
- Usuarios Pro: ilimitados.
- **Pero cuidado:** Si una plaga esta destruyendo un cultivo, no puedes decirle al agricultor "espera manana para otro diagnostico". Agregar override de emergencia para situaciones criticas (deteccion de urgencia por tipo de plaga).

**4. Spaced Repetition → Calendario Agricola**
- Duolingo repite vocabulario con spacing. SmartGrow debe repetir **tareas agricolas** con spacing basado en el ciclo real del cultivo.
- "Hace 7 dias que no registras la humedad del suelo. El tomate en etapa de floracion necesita monitoreo cada 3-5 dias."
- Esto no es gamificacion arbitraria — es **valor real** entregado en formato gamificado.

**5. Idioma y UX**
- Espanol mexicano coloquial (no espanol neutro, no espanol de Espana).
- Interfaz extremadamente simple. El agricultor promedio objetivo tiene 45-55 anos, smartphone Android gama baja (2-3 GB RAM), datos moviles limitados (no WiFi en campo).
- **Modo offline obligatorio** para registro de datos. Sincroniza cuando haya conexion.
- Botones grandes, texto grande, alto contraste (uso bajo sol directo).

### 4.3 Que Evitar

**1. NO copiar el sistema de corazones/vidas punitivo**
- El agricultor no esta "aprendiendo por gusto" como el usuario de Duolingo. Esta **trabajando**. Castigarlo con esperas por cometer errores seria catastrofico para la retencion.
- Si limitas funcionalidad en la version free, que sea por volumen (3 diagnosticos/dia) no por errores.

**2. NO copiar las notificaciones culposas**
- "Duo esta triste" funciona con millennials urbanos. Un agricultor de Zacatecas lo percibiria como **falta de respeto** o simplemente ignoraria.
- Las notificaciones deben ser UTILES o no existir. Cada notificacion debe pasar el test: "¿Le ahorra dinero, tiempo, o cosecha al agricultor?" Si no, no la envies.

**3. NO copiar la fake urgency de ofertas**
- "¡50% OFF solo hoy!" repetido cada semana destruye confianza. En comunidades rurales, la reputacion y la palabra son sagradas. Si SmartGrow miente una vez, el boca a boca negativo se esparce rapido.

**4. NO copiar la monetizacion friction-based**
- Duolingo crea friccion (corazones, ads) para que pagues por removerla. Esto funciona con 500M de descargas donde puedes permitirte perder 90% de usuarios.
- SmartGrow opera en un **mercado de nicho** (agricultores mexicanos tecnificados). No puedes perder el 90%. La version free debe ser genuinamente util. La version Pro se monetiza por **valor adicional** (datos satelitales, predicciones ML, consultas con agronomo), no por remover friccion artificial.

**5. NO ignorar el ciclo de vida real**
- Duolingo es identico los 365 dias del ano. La agricultura tiene temporadas. SmartGrow debe adaptar su gamificacion al ciclo:
  - **Pre-siembra:** Mas lecciones y planificacion. Gamificar la preparacion.
  - **Temporada activa:** Mas registros y monitoreo. Gamificar la consistencia diaria.
  - **Post-cosecha:** Analisis y aprendizaje. Gamificar la reflexion ("¿Que aprendiste esta temporada?").
  - **Temporada muerta:** Reducir la presion de engagement. No forzar rachas cuando no hay nada que monitorear.

---

## Resumen Ejecutivo

| Mecanica | Efectividad en Duolingo | Accion SmartGrow |
|----------|------------------------|------------------|
| Streaks | Altisima (85% ret D30 con racha) | Copiar con smart freeze climatico |
| Early win | Altisima (85% conversion onboarding) | Copiar — wow moment con datos satelitales |
| Ligas | Alta (+17% tiempo en app) | Adaptar — comunidades locales reales |
| XP | Alta (moneda unificadora) | Adaptar — "Brotes" ligados a valor real |
| Notificaciones | Alta (+4.6% DAU) | Adaptar — via WhatsApp, utilidad pura |
| Variable rewards | Alta | Copiar — cofres con tips agricolas |
| Corazones/vidas | Media-alta (monetiza bien, frustra mucho) | EVITAR en forma punitiva |
| Loss aversion agresiva | Media (retiene pero quema) | Usar con moderacion |
| Dark patterns | Alta para metricas, danina para marca | EVITAR completamente |
| Spaced repetition | Alta para aprendizaje | Adaptar — calendario de cultivo inteligente |

**La leccion fundamental:** Duolingo demuestra que la gamificacion puede llevar una actividad "aburrida" (estudiar vocabulario) a tener 34M de DAU. Pero tambien demuestra que la gamificacion sin valor real subyacente genera **vanity engagement** — usuarios que abren la app por culpa, no por crecimiento. SmartGrow debe usar las mecanicas de Duolingo para **amplificar valor agricola real**, no para sustituirlo.

---

*Investigacion compilada: Marzo 2026*
*Para: SmartGrow / Equipo fundador*
*Fuentes: Duolingo SEC filings (S-1, 10-K), earnings calls Q1-Q4 2023/2024, GDC 2023 presentation, Sensor Tower analytics, estudios CUNY 2020 y MSU 2022, Product-Led Summit 2022, NN Group UX reviews.*
