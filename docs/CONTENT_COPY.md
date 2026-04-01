# SmartGrow -- Guia de Copy en Espanol Mexicano

> Documento N13: Revision integral de todo el texto visible en la app.
> Objetivo: que SmartGrow suene como un vecino agricultor mexicano que sabe de tecnologia, no como un manual traducido.
>
> Compilado: 2026-03-30

---

## Tabla de Contenidos

1. [Correcciones necesarias](#1-correcciones-necesarias)
2. [Vocabulario agricola mexicano](#2-vocabulario-agricola-mexicano)
3. [Guia de tono](#3-guia-de-tono)
4. [Terminos de gamificacion](#4-terminos-de-gamificacion)
5. [Copy de notificaciones (5 niveles)](#5-copy-de-notificaciones)
6. [Mensajes de error amigables](#6-mensajes-de-error-amigables)
7. [Estados vacios motivacionales](#7-estados-vacios-motivacionales)
8. [Plantillas narrativas revisadas](#8-plantillas-narrativas-revisadas)

---

## 1. CORRECCIONES NECESARIAS

### 1.1 Texto completamente en ingles (CRITICO)

| Archivo | Texto actual | Correccion |
|---------|-------------|------------|
| `src/pages/NotFound.tsx` | "Oops! Page not found" | "Ups, esta pagina no existe" |
| `src/pages/NotFound.tsx` | "Return to Home" | "Regresar al inicio" |
| `src/pages/Landing.tsx` | "SCROLL" (indicador) | "DESLIZA" |
| `src/components/gamificacion/JuegoPlaga.tsx` | "COMBO x3!" | "COMBO x3!" (OK, se entiende) |

### 1.2 Acentos faltantes (sistematico)

Casi todos los archivos de narrativa y templates tienen acentos ausentes. Esto se ve descuidado en pantalla.

| Archivo | Texto actual | Correccion |
|---------|-------------|------------|
| `src/lib/narrativeTemplates.ts` | "Tu parcela {name} esta radiante" | "Tu parcela {name} esta radiante" (falta: esta -> esta) |
| `src/lib/narrativeTemplates.ts` | "La vegetacion muestra un vigor excepcional" | "La vegetacion muestra..." (falta tilde en vegetacion) |
| `src/lib/narrativeTemplates.ts` | "Primer dia de tu nueva racha" | "Primer dia..." (falta tilde en dia) |
| `src/lib/narrativeTemplates.ts` | "{days} dias consecutivos" | "{days} dias..." (falta tilde) |
| `src/lib/narrativeTemplates.ts` | "Tu racha se rompio" | "se rompio" (falta tilde) |
| `src/lib/narrativeTemplates.ts` | "Buenos dias. Tu campo te espera." | "Buenos dias." (falta tilde) |
| `src/lib/narrativeTemplates.ts` | "Veamos como esta tu tierra hoy" | "como esta" (faltan tildes) |
| `src/lib/narrativeTemplates.ts` | "Tu campo descansa, pero los datos no paran" | OK |
| `src/lib/narrativeTemplates.ts` | "Un buen momento para planificar el manana" | "manana" -> "manana" (falta tilde) |
| `src/lib/narrativeTemplates.ts` | "Soy Campo AI, tu companero de campo" | "companero" -> "companero" (falta tilde, y ademas: ver seccion de tono) |
| `src/lib/narrativeTemplates.ts` | "Genera una Memoria para recordarlas" | Muy formal. Ver correccion abajo. |
| `src/lib/narrativeTemplates.ts` | "Tu racha esta en cero. Entra manana..." | "esta" y "manana" sin tildes |
| `src/lib/narrativeTemplates.ts` | "Tienes {count} alertas sin resolver" | OK gramaticalmente |
| `src/lib/narrativeTemplates.ts` | "Atencion: {count} alertas pendientes" | "Atencion" sin tilde |
| `src/lib/narrativeTemplates.ts` | "Subiste al nivel {nivel}: {nombre}!" | "Felicidades" sin tilde en narrativas cercanas |
| `src/pages/Logros.tsx` | "Tu progreso como agricultor de precision" | "precision" sin tilde |
| `src/pages/Logros.tsx` | "{racha} dias" (stat card) | "dias" sin tilde |
| `src/components/gamificacion/LeaderboardWidget.tsx` | "Historico" | "Historico" sin tilde |
| `src/components/gamificacion/LeaderboardWidget.tsx` | "Sin datos de clasificacion aun" | Faltan tildes en "clasificacion" y "aun" |
| `src/components/gamificacion/LeaderboardWidget.tsx` | "Tabla de Clasificacion" | "Clasificacion" sin tilde |
| `src/components/gamificacion/RuletaDiaria.tsx` | "Cosecha del Dia" | "Dia" sin tilde |
| `src/components/minijuegos/MiniGameModal.tsx` | "Diagnostico Vegetal" | "Diagnostico" sin tilde |
| `src/components/minijuegos/MiniGameModal.tsx` | "Prediccion Climatica" | Faltan tildes |
| `src/components/minijuegos/MiniGameModal.tsx` | "Puntuacion: {x}/100" | "Puntuacion" sin tilde |
| `src/components/minijuegos/JuegoDiagnostico.tsx` | "Falta de nitrogeno" | "nitrogeno" sin tilde |
| `src/components/minijuegos/JuegoDiagnostico.tsx` | "Sintoma detectado:" | "Sintoma" sin tilde |
| `src/components/minijuegos/JuegoDiagnostico.tsx` | "Cual es el diagnostico correcto?" | Faltan signos de interrogacion de apertura y tildes |
| `src/pages/Tienda.tsx` | "Maceta Cosmica" | "Cosmica" sin tilde |
| `src/pages/Tienda.tsx` | "Estilo rustico mexicano" | "rustico" sin tilde |
| `src/pages/Tienda.tsx` | "Proteccion UV para dias soleados" | "Proteccion" y "dias" sin tilde |
| `src/pages/Tienda.tsx` | "Para los dias frios" | "dias" y "frios" sin tilde |
| `src/pages/Tienda.tsx` | "Proximamente mas items" | "Proximamente" y "mas" sin tildes |
| `src/pages/Tienda.tsx` | "Corazon Extra" / "Recupera un corazon perdido" | "Corazon" sin tilde |
| `src/pages/Alerts.tsx` | "Alertas basadas en analisis satelital" | "analisis" sin tilde |
| `src/pages/Alerts.tsx` | "Todo en orden!" | Falta signo de apertura |
| `src/pages/Alerts.tsx` | "Tu campo esta saludable" | "esta" sin tilde |
| `src/pages/Alerts.tsx` | "No hay alertas de tipo critico" | "critico" sin tilde |

**Recomendacion**: Hacer un pase sistematico por `narrativeTemplates.ts`, `Tienda.tsx`, `Logros.tsx`, `LeaderboardWidget.tsx`, `MiniGameModal.tsx`, `JuegoDiagnostico.tsx`, `RuletaDiaria.tsx`, y `Alerts.tsx` para agregar TODOS los acentos y signos de apertura faltantes.

### 1.3 Vocabulario no mexicano o poco natural

| Archivo | Texto actual | Problema | Correccion mexicana |
|---------|-------------|----------|---------------------|
| `src/pages/Settings.tsx` | "Empresa / Finca" | "Finca" es centroamericano/colombiano | "Empresa / Rancho" |
| `src/pages/Finances.tsx` | "Pesticidas" (categoria) | Aunque correcto, en Mexico se dice mas "plagicidas" o simplemente "fumigacion" | "Agroquimicos" (mas neutral y profesional en MX) |
| `src/pages/Tienda.tsx` | "Maceta Cosmica" / "Brilla con estrellas por la noche" | Suena traducido | "Maceta Cosmica" / "Brilla como cielo estrellado" |
| `src/pages/Tienda.tsx` | "Estilo rustico mexicano" | Suena turistico | "Estilo de rancho" o "Al estilo del campo" |
| `src/pages/Tienda.tsx` | "La realeza del campo" | Forzado | "Pa' sentirte rey del rancho" |
| `src/pages/Tienda.tsx` | "Cuida tus ojos en la noche" | Suena a comercial | "Pa' las desveladas" |
| `src/pages/Tienda.tsx` | "El color de una buena cosecha" | OK, natural |  |
| `src/lib/narrativeTemplates.ts` | "Soy Campo AI, tu companero de campo" | "companero" + nombre robotic | "Soy tu compita de campo. Aqui andamos pa' lo que necesites." |
| `src/lib/narrativeTemplates.ts` | "Genera una Memoria para recordarlas" | "Genera una Memoria" suena a software | "Guardemos lo que paso pa' no olvidarlo" |
| `src/pages/Explorar.tsx` | "Auto" (label para Automations) | No se entiende. Truncado. | "Automata." o mejor "Reglas" |
| `src/pages/Explorar.tsx` | "Integra" (label para Integrations) | Truncado | "Conexiones" |
| `src/pages/Explorar.tsx` | "Historial" | OK |  |
| `src/pages/Alerts.tsx` | "Resolver con mini-juego (+50-100 XP)" | "mini-juego" con guion | "minijuego" (sin guion, mas natural) |
| `src/pages/MiCampoHoy.tsx` | "Top Jugadores" | "Jugadores" suena a videojuego puro | "Top Agricultores" o "Los Meros Meros" |
| `src/pages/MiCampoHoy.tsx` | "Empezar mision del dia" | OK pero podria ser mas motivador | "A cumplir la mision!" |
| `src/pages/MiCampoHoy.tsx` | "Revisar mi campo" | OK |  |
| `src/pages/Leaderboard.tsx` | "Compite con otros agricultores" | OK |  |
| `src/pages/Leaderboard.tsx` | "Sigue ganando XP para aparecer" | OK pero frio | "Gana mas XP y te vemos aqui arriba" |
| `src/pages/Tienda.tsx` | "Gasta tus monedas" | Suena negativo | "Canjea tus monedas" o "Invierte tus monedas" |
| `src/pages/Tienda.tsx` | "Proximamente mas items" | "items" es anglicismo | "Proximamente mas cosas chingonas" o "Pronto habra mas" |
| `src/pages/Onboarding.tsx` | "Configuremos tu cuenta en 3 pasos" | OK pero frio | "Te preparamos todo en 3 pasitos" |
| `src/pages/Onboarding.tsx` | "Ir al Dashboard" | "Dashboard" en ingles | "Ir a Mi Campo" |
| `src/pages/Onboarding.tsx` | "Resumen de tus terrenos:" | OK |  |
| `src/pages/Auth.tsx` | "Monitorea tu campo desde cualquier lugar" | OK |  |
| `src/pages/Auth.tsx` | "Revisa tu correo para confirmar." | OK |  |
| `src/pages/Tasks.tsx` | "Mision cumplida. +20 XP. Tu campo te lo agradece!" | OK, buen tono |  |
| `src/components/minijuegos/JuegoRiego.tsx` | "Toca cada zona para regarla. Llena cada planta hasta su nivel objetivo." | OK |  |
| `src/components/minijuegos/JuegoPlaga.tsx` | "Toca las plagas antes de que escapen de tu campo!" | OK, natural |  |
| `src/components/minijuegos/MiniGameModal.tsx` | "Reclamar recompensa" | "Reclamar" suena formal | "Cobrar recompensa" o "Me lo llevo" |
| `src/components/gamificacion/RuletaDiaria.tsx` | "Gira la ruleta para tu premio diario" | OK |  |
| `src/components/gamificacion/RuletaDiaria.tsx` | "Reclamar!" | "Reclamar" formal | "Me lo llevo!" |
| `src/components/gamificacion/RuletaDiaria.tsx` | "Girar Ruleta" | OK |  |
| `src/pages/Finances.tsx` | "Registra tu primer gasto o ingreso para comenzar a ver tus metricas y graficos de rentabilidad." | Muy largo y formal | "Anota tu primer gasto o venta pa' ver como vas." |
| `src/pages/Plots.tsx` | "Sin cultivo asignado" | OK pero frio | "Aun sin cultivo" |

### 1.4 Signos de interrogacion/exclamacion de apertura faltantes

Regla del espanol: siempre abrir con el signo. Muchos textos en la app solo usan el de cierre.

| Archivo | Texto actual | Correccion |
|---------|-------------|------------|
| `src/pages/Alerts.tsx` | "Todo en orden!" | "Todo en orden!" |
| `src/components/minijuegos/JuegoDiagnostico.tsx` | "Cual es el diagnostico correcto?" | "Cual es el diagnostico correcto?" |
| `src/components/minijuegos/MiniGameModal.tsx` | "Excelente!" / "Bien hecho!" / "Buen intento!" | "Excelente!" / "Bien hecho!" / "Buen intento!" |
| `src/pages/Tienda.tsx` | "Comprado!" | "Comprado!" |
| `src/pages/Auth.tsx` | "Bienvenido de vuelta!" | "Bienvenido de vuelta!" |

**Nota**: En contexto de UI gamificada y movil, omitir el signo de apertura es aceptable y se ha vuelto norma en apps. **Recomendacion**: mantener consistencia -- si se usan en un lado, usarlos en todos, o no usarlos nunca. Para SmartGrow, dado el tono casual, **omitir los signos de apertura esta bien** mientras sea consistente.

---

## 2. VOCABULARIO AGRICOLA MEXICANO

### 2.1 Que usar vs que evitar

| Concepto | USAR (Mexico) | EVITAR | Nota |
|----------|--------------|--------|------|
| Terreno/campo de cultivo | **Parcela**, **terreno**, **predio** | Finca (Centroamerica), estancia (Argentina), fundo (Chile) | "Parcela" ya esta en el codigo, bien |
| Cosecha (accion) | **Cosecha**, **pizca** (para chile/tomate), **corte** (para cana) | Recoleccion (muy formal), zafra (solo para cana) | Depende del cultivo |
| Plaga | **Plaga** | Peste (sudamericano), alimania | "Plaga" ya esta en el codigo, perfecto |
| Fumigar | **Fumigar**, **aplicar** (para agroquimicos) | Rociar, aspergir | En MX se dice "voy a fumigar" |
| Abono/fertilizante | **Fertilizante**, **abono**, **nutrientes** | Compost (anglicismo aunque se usa), guano | Ya esta en el codigo como "fertilizante", bien |
| Riego | **Riego**, **regar** | Irrigacion (muy tecnico) | OK en codigo |
| Surco | **Surco**, **linea**, **hilera** | Camellones (regional) | Para contexto de cultivo |
| Sembrar | **Sembrar**, **plantar** | Cultivar (es mas amplio) | |
| Jornalero | **Jornalero**, **trabajador**, **peon** | Bracero (historico), ganan | "Mano de obra" esta en Finances, OK |
| Rancho/operacion | **Rancho**, **rancho agricola** | Finca, hacienda (historico), granja (suena a animales) | En Settings dice "Finca" -- cambiar |
| Temporal (sin riego) | **Temporal**, **de temporal** | Secano (espanol de Espana) | Si se necesita |
| Riego por goteo | **Goteo**, **riego por goteo** | Irrigacion localizada | |
| Plaguicida | **Agroquimico**, **plaguicida**, **fumigada** | Pesticida (anglicismo) | Finances usa "Pesticidas" -- cambiar |
| Hectarea | **Hectarea** (ha) | Acre (anglicismo) | Ya bien en codigo |
| Ejido | **Ejido** | N/A | Termino mexicano unico. Considerarlo para contexto de cooperativa. |
| Zacate/pasto | **Zacate** (MX), **pasto** | Cesped (suena a jardin), grama | |

### 2.2 Cultivos frecuentes en Mexico

La lista de cultivos en Onboarding y Contact es buena pero puede mejorarse:

**Actual**: Aguacate, Arandano, Maiz, Fresa, Jitomate, Trigo, Sorgo, Chile, Otro

**Sugerida** (por importancia en MX):
Maiz, Frijol, Aguacate, Jitomate, Chile, Cana de azucar, Naranja, Limon, Berries (fresa/arandano/zarzamora), Nopal, Trigo, Sorgo, Alfalfa, Agave, Cafe, Otro

### 2.3 Nombres de los indices

En la app se usan siglas tecnicas (NDVI, NDMI). Cuando se muestren al usuario, acompanar con explicacion:

| Sigla | Nombre tecnico | Nombre amigable para el usuario |
|-------|---------------|-------------------------------|
| NDVI | Indice de Vegetacion | "Verdor de tu parcela" o "Salud de la planta" |
| NDMI | Indice de Humedad | "Humedad de tu terreno" |
| NDWI | Indice de Agua | "Agua en tu parcela" |

---

## 3. GUIA DE TONO

### 3.1 La voz de SmartGrow

SmartGrow habla como un **vecino agricultor joven que estudio agronomia** y te ayuda con buena onda:

- **Cercano**: Tutea siempre. Usa "tu campo", "tu parcela", no "el campo del usuario".
- **Directo**: Frases cortas. Sin rodeos. "Tu campo necesita agua" no "Se ha detectado que los niveles de humedad en su parcela han disminuido por debajo del umbral recomendado".
- **Motivador**: Celebra los logros genuinamente. "Eso es!" no "Has completado satisfactoriamente la accion".
- **Practico**: Siempre que se pueda, da el siguiente paso. "Revisa la parcela norte" no solo "Hay un problema".
- **Con personalidad**: Puede usar expresiones mexicanas con moderacion. "Va que va" / "Orale" / "Bien hecho, compa" -- pero sin exagerar.

### 3.2 Lo que SmartGrow NO es

- **NO es un libro de texto**: Evitar jerga excesivamente tecnica sin explicacion.
- **NO es un gringo traducido**: Evitar anglicismos cuando hay equivalente natural ("dashboard" -> "mi campo", "item" -> "cosa"/"objeto").
- **NO es chilango caricaturizado**: No usar "we", "neta", "chido" excesivamente. El publico es diverso (Jalisco, Sinaloa, Sonora, Veracruz, etc.).
- **NO es condescendiente**: El agricultor sabe de su oficio. SmartGrow aporta datos, no le explica como sembrar.

### 3.3 Expresiones mexicanas permitidas (con moderacion)

| Expresion | Cuando usarla | Ejemplo |
|-----------|--------------|---------|
| "Orale" | Celebracion casual | "Orale, racha de 7 dias!" |
| "Va que va" | Confirmacion / animo | "Va que va, una mision mas y terminas" |
| "Andale" | Motivacion | "Andale, revisa tu campo" |
| "Pa'" | Contracciones casuales en companion | "Pa' que tu planta ande bien" (ya existe en Tienda) |
| "Mero mero" | Leaderboard, logro | "Eres el mero mero de tu liga" |
| "Compa" | PlantaGuardiana hablando | "Compa, tu campo te necesita" |
| "Echale ganas" | Motivacion tras fallo | "Echale ganas, manana es otro dia" |
| "De volada" | Urgencia casual | "Revisa de volada, hay una alerta" |

### 3.4 Niveles de formalidad segun contexto

| Contexto | Nivel | Ejemplo |
|----------|-------|---------|
| Landing / About / Pricing | Profesional-amigable | "Agricultura de precision para el campo moderno" |
| Auth / Onboarding | Calido-profesional | "Bienvenido a SmartGrow. Te preparamos todo en 3 pasitos." |
| MiCampoHoy / Misiones | Casual-motivador | "A cumplir la mision del dia!" |
| PlantaGuardiana | Coloquial-emotivo | "Compa, ando preocupada. Hay alertas sin resolver." |
| Alertas | Directo-urgente | "Estres vegetal en Parcela Norte. Revisa ya." |
| Tienda | Jugueton | "Pa' que tu planta ande con estilo" |
| Errores | Empatico-practico | "Algo salio mal. Intentalo de nuevo." |

---

## 4. TERMINOS DE GAMIFICACION

### 4.1 Traduccion de conceptos de juego

| Concepto original | Termino SmartGrow | Icono | Nota |
|-------------------|-------------------|-------|------|
| XP (Experience Points) | **XP** | ⚡ | Mantener como "XP". Es universal incluso en MX. "Puntos de experiencia" es muy largo. |
| Level | **Nivel** | Circulo con numero | Ya esta asi, perfecto. |
| Level Up | **Subiste de nivel** | 🏆 | No usar "level up" ni "levelear". "Subiste de nivel" esta perfecto. |
| Streak | **Racha** | 🔥 | Ya esta asi, perfecto. "Racha" es 100% mexicano. |
| Hearts / Lives | **Vidas** o **Corazones** | ❤️ | La app usa ambos. Estandarizar a **"Vidas"** (como Duolingo en espanol). |
| Coins | **Monedas** | 🪙 | Ya esta asi, perfecto. |
| Achievement | **Logro** | 🏆 | Ya esta asi, perfecto. |
| Daily Spin | **Cosecha del Dia** | 🎰 | Ya esta asi, muy bueno -- liga el concepto agricola con la mecanica. |
| Streak Freeze | **Escudo de Racha** | 🛡️ | En la Tienda ya dice "Escudo 24h". Cambiarlo a "Escudo de Racha" para mayor claridad. |
| Power-up | **Poder** / **Poderes** | ⚡ | Ya en Tienda como "Poderes", bien. |
| Leaderboard | **Tabla de Clasificacion** | 🏆 | Ya esta asi. Alternativa mas casual: "Ranking" (se entiende en MX). |
| Mission | **Mision** | 🎯 | Ya esta asi, perfecto. |
| Quest | **Mision** | Mismo que arriba | No diferenciar quest/mission en espanol. Todo es "mision". |
| Shield | **Escudo** | 🛡️ | Ya en uso. |
| Loot / Reward | **Recompensa** | ✨ | "Recompensa" esta bien. "Botin" suena a pirata. |
| Claim (reward) | **Cobrar** o **Me lo llevo** | -- | Actualmente dice "Reclamar" que suena a queja. Cambiar. |
| Badge | **Insignia** o **Logro** | 🎖️ | No usar "badge". |
| Skin | **Maceta** (para PlantaGuardiana) | 🪴 | Ya en Tienda como "Macetas", bien. |
| Accessory | **Accesorio** | 🎩 | Ya en Tienda, bien. |
| Theme | **Tema** | 🎨 | Ya en Tienda, bien. |
| HP (Hit Points) | No usar | -- | Mejor "Vidas" directamente. |
| Boss | **Reto final** | -- | Si se implementa. |
| Tier / League | **Liga** | -- | Para las 10 ligas: ya definidas en Master Plan. |

### 4.2 Niveles del jugador

| Nivel | Nombre actual | Evaluacion | Sugerencia |
|-------|--------------|------------|------------|
| 1 | Novato | Funcional pero generico | **Semilla** (liga con narrativa agricola) |
| 2 | Aprendiz | OK | **Brote** |
| 3 | Agricultor | OK, pero es el oficio, no un nivel | **Campesino** o **Ranchero** |
| 4 | Experto | Generico | **Cosechador** |
| 5 | Maestro | OK | **Guardian del Campo** (liga con narrativa del Master Plan) |

**Alternativa**: Mantener los nombres actuales si el cambio es muy disruptivo. Son funcionales.

### 4.3 Ligas (Tabla de Clasificacion)

Nombres propuestos en el Master Plan (en orden ascendente):
Semilla, Brote, Tallo, Hoja, Flor, Fruto, Cosecha, Experto, Maestro, Leyenda

Estos son excelentes -- 100% agricolas y progresivos. Implementar tal cual.

---

## 5. COPY DE NOTIFICACIONES

### 5.1 Sistema de escalamiento (5 niveles)

Adaptado de Duolingo pero con sabor agricola y PlantaGuardiana como protagonista emocional.

#### Nivel 1: Recordatorio amigable (2 horas despues de hora habitual)

```
Titulo: Buenos dias, Guardian
Cuerpo: Tu campo tiene novedades. Date una vueltecita.
Icono: PlantaGuardiana sonriente 🌱😊
```

```
Titulo: Tu campo te espera
Cuerpo: Tienes misiones nuevas. Echalas un ojo.
Icono: PlantaGuardiana curiosa 🌱👀
```

#### Nivel 2: Motivacion social (6 horas sin entrar)

```
Titulo: Tus vecinos ya patrullaron
Cuerpo: 3 agricultores de tu zona ya revisaron su campo hoy. No te quedes atras.
Icono: PlantaGuardiana animando 🌱💪
```

```
Titulo: Tu racha de {days} dias esta en riesgo
Cuerpo: Entra antes de medianoche pa' no perderla. Solo toma 30 segundos.
Icono: PlantaGuardiana preocupada 🌱😟
```

#### Nivel 3: Urgencia emocional (12 horas sin entrar)

```
Titulo: Tu PlantaGuardiana te extrana
Cuerpo: No te ha visto en todo el dia. Dale una vueltecita, anda medio triste.
Icono: PlantaGuardiana triste 🌱😢
```

```
Titulo: Alerta sin resolver en tu campo
Cuerpo: Llevas {hours}h con una alerta activa. Resuelvela y gana 15 XP.
Icono: PlantaGuardiana preocupada 🌱⚠️
```

#### Nivel 4: Perdida inminente (18 horas sin entrar)

```
Titulo: Se te va la racha...
Cuerpo: Te quedan {hours} horas pa' mantener tu racha de {days} dias. No la desperdicies.
Icono: PlantaGuardiana mustia 🌱😰
```

```
Titulo: Tu campo te necesita
Cuerpo: {alerts} alertas sin resolver. Tu PlantaGuardiana se esta marchitando.
Icono: PlantaGuardiana marchita 🥀
```

#### Nivel 5: Ultima oportunidad (23 horas -- antes de medianoche)

```
Titulo: Ultima oportunidad
Cuerpo: Faltan {minutes} min pa' medianoche. Un toque rapido y salvas tu racha de {days} dias.
Icono: PlantaGuardiana muy triste 🌱💔
```

```
Titulo: Tu PlantaGuardiana se duerme triste
Cuerpo: No la visitaste hoy. Manana es otro dia -- pero tu racha se fue. Vuelve pronto.
Icono: PlantaGuardiana dormida-triste 🌱😴💔
```

### 5.2 Notificaciones de logro/celebracion

```
Titulo: Logro desbloqueado!
Cuerpo: Ganaste "{nombre_logro}". Eso es, compa! 🏆

Titulo: Subiste al nivel {nivel}!
Cuerpo: Ahora eres {nombre_nivel}. Tu PlantaGuardiana esta orgullosa. 🌱✨

Titulo: Racha de {days} dias!
Cuerpo: {days} dias sin fallar. Eres de los constantes. 🔥

Titulo: Nuevo record en tu liga!
Cuerpo: Subiste al puesto #{posicion}. Sigue asi pa' llegar al top 3. 🏅
```

### 5.3 Notificaciones de alerta critica

```
Titulo: ALERTA: Estres severo en {parcela}
Cuerpo: El NDVI bajo a niveles criticos. Revisa de volada.
Icono: ⚠️🔴

Titulo: Cambio brusco detectado
Cuerpo: {parcela} mostro un cambio inusual. Puede ser plaga, sequia o danio mecanico.
Icono: ⚠️🟡
```

---

## 6. MENSAJES DE ERROR AMIGABLES

### 6.1 Errores de red/servidor

| Situacion | Texto actual | Texto sugerido |
|-----------|-------------|----------------|
| Error generico | "Error" | "Algo salio mal. Intentalo de nuevo." |
| Sin conexion | N/A | "Sin conexion a internet. Tus datos estan guardados, se sincronizan cuando vuelvas." |
| Timeout | N/A | "Esta tardando mas de lo normal. Revisa tu conexion." |
| Error al guardar perfil | "No se pudo guardar el perfil" | "No se pudo guardar. Checa tu conexion e intentalo otra vez." |
| Error al cargar datos | "Error al cargar datos financieros" | "No pudimos cargar tus datos. Jala hacia abajo pa' reintentar." |

### 6.2 Errores de formulario

| Situacion | Texto actual | Texto sugerido |
|-----------|-------------|----------------|
| Campo vacio | "El nombre es obligatorio" | "El nombre es obligatorio" (OK) |
| Email invalido | "Correo electronico invalido" | "Revisa tu correo, algo no cuadra" |
| Contrasena corta | "La contrasena debe tener al menos 8 caracteres" | "Tu contrasena necesita al menos 8 caracteres" |
| Contrasenas no coinciden | "Las contrasenas no coinciden" | "Las contrasenas no coinciden. Revisalas." |
| Rate limit | "Demasiados intentos. Intenta de nuevo en X minuto(s)." | "Muchos intentos. Esperale {X} minutitos e intentalo de nuevo." |
| Correo ya registrado | "Este correo ya esta registrado" | "Este correo ya tiene cuenta. Intenta iniciar sesion." |
| Login incorrecto | "Correo o contrasena incorrectos" | "Correo o contrasena incorrectos. Revisalos e intentalo de nuevo." |

### 6.3 Errores de gamificacion

| Situacion | Texto sugerido |
|-----------|----------------|
| No alcanza para comprar | "Te faltan monedas. Completa misiones pa' ganar mas." |
| Sin corazones | "Te quedaste sin vidas. Se regeneran en {tiempo} o compra una en la tienda." |
| Mision expirada | "Esta mision ya expiro. Manana hay nuevas." |
| Error al guardar resultado de minijuego | "No pudimos guardar tu resultado, pero tu XP si conto." |

---

## 7. ESTADOS VACIOS MOTIVACIONALES

Cada pantalla que puede estar vacia necesita un mensaje que:
1. Explique POR QUE esta vacio
2. Diga QUE HACER para llenarlo
3. MOTIVE al usuario

### 7.1 Textos sugeridos por pantalla

#### Mis Terrenos (0 parcelas)
```
Icono: 🌱
Titulo: Tu campo te esta esperando
Cuerpo: Agrega tu primer terreno pa' empezar a monitorearlo desde el satelite.
Boton: + Agregar mi primer terreno
```

#### Alertas (0 alertas activas)
```
Icono: PlantaGuardiana feliz
Titulo: Todo tranquilo en tu campo
Cuerpo: No hay alertas activas. Tu PlantaGuardiana esta feliz y tus cultivos se ven bien.
Subtext: Seguimos monitoreando. Si algo cambia, te avisamos al toque.
```

#### Misiones (0 misiones pendientes)
**Actual**: "Sin misiones pendientes" (correcto pero frio)
```
Icono: 🎉
Titulo: Mision cumplida!
Cuerpo: Completaste todo por hoy. Tu campo y tu PlantaGuardiana estan orgullosos.
Subtext: Manana hay mas. Descansa tranquilo.
```

#### Misiones Semanales (0)
**Actual**: "Sin misiones semanales"
```
Icono: 📅
Titulo: Misiones semanales en camino
Cuerpo: Se asignan nuevas misiones cada lunes. Mientras, completa las diarias.
```

#### Logros (0 desbloqueados)
```
Icono: 🏆
Titulo: Tu vitrina esta vacia... por ahora
Cuerpo: Cada mision completada, alerta resuelta y dia de racha te acerca a tu primer logro.
Boton: Ver misiones disponibles
```

#### Tabla de Clasificacion (vacia)
**Actual**: "Sin datos de clasificacion aun"
```
Icono: 🏅
Titulo: Tu liga empieza pronto
Cuerpo: Gana XP completando misiones y minijuegos. En cuanto haya suficientes guardianes, arranca la competencia.
```

#### Tienda (categoria vacia)
**Actual**: "Proximamente mas items"
```
Icono: 🔨
Titulo: Estamos preparando algo bueno
Cuerpo: Pronto habra mas cosas para tu PlantaGuardiana. Junta monedas pa' cuando lleguen.
```

#### Finanzas (sin datos)
**Actual**: "Sin datos financieros. Registra tu primer gasto o ingreso..."
```
Icono: 💰
Titulo: Empieza a llevar tus cuentas
Cuerpo: Anota tus gastos y ventas pa' saber cuanto te deja cada hectarea.
Botones: + Registrar gasto | + Registrar venta
```

#### Historial de Decisiones (vacio)
```
Icono: 📋
Titulo: Aqui se guarda tu historia
Cuerpo: Cada decision que tomes en tu campo queda registrada. Es tu bitacora personal.
```

#### Busqueda sin resultados (Plots, etc.)
**Actual**: "No se encontraron terrenos. Intenta con otra busqueda."
```
Titulo: No encontramos nada
Cuerpo: Intenta con otro nombre o quita los filtros.
```

---

## 8. PLANTILLAS NARRATIVAS REVISADAS

### 8.1 Saludos (`GREETING_NARRATIVES`)

**Manana**:
```
"Buenos dias. Tu campo amaneció listo."
"Buenos dias, Guardian. Hora de la ronda."
"Amaneció bonito. A ver qué dice tu campo."
```

**Tarde**:
```
"Buenas tardes. Tu campo sigue trabajando bajo el sol."
"Buenas tardes, Guardian. Buen momento pa' checar las cosas."
"Buenas tardes. Vamos a echarle un ojo a las parcelas."
```

**Noche**:
```
"Buenas noches. Tu campo descansa pero los datos siguen."
"Buenas noches. Buen momento pa' planear el mañana."
"Buenas noches, Guardian. Aquí está el resumen del día."
```

### 8.2 Mensajes de companero (`COMPANION_MESSAGES`)

**Bienvenida**:
```
"Hola, soy tu PlantaGuardiana. Crecemos juntos con tu campo."
```

**Idle** (cuando no hay nada especial):
```
"Sabías que revisar tu campo diario mejora tus resultados?"
"Tip: completa tus misiones diarias pa' ganar XP extra."
"Tu campo tiene historias. Cada dato cuenta una."
"Cada alerta resuelta es un paso más hacia un campo sano."
"La constancia es tu mejor herramienta. No pierdas la racha!"
```

**Sin racha**:
```
"Tu racha está en cero. Mañana empezamos de nuevo, ándale."
"Sin racha activa. Cada día que entras suma. Dale hoy."
"La constancia es clave. Visita tu campo cada día pa' mantener la racha."
```

**Racha larga**:
```
"Qué bárbaro, {days} días seguidos! Tu campo lo nota."
"Racha de {days} días! Pocos llegan tan lejos, compa."
"{days} días consecutivos. Eres de los constantes."
```

**Alertas nuevas**:
```
"Hay {count} alertas pendientes. Tu campo necesita atención."
"Ojo: {count} alertas activas. Resuélvelas y ganas +15 XP cada una."
"Atención: {count} alertas por resolver. Dale una checada."
```

**Misiones casi completadas**:
```
"Te falta una sola misión. Ya casi, échale ganas!"
"Casi terminas todo. Un esfuerzo más y listo!"
"Una misión más y cierras un día perfecto. Ándale!"
```

**Todas las misiones completadas**:
```
"Todas las misiones del día, listas! Eso es!"
"Día perfecto: todo cumplido. Tu campo está en buenas manos."
"Misiones completas. Descansa tranquilo, lo hiciste bien."
```

**Salud baja**:
```
"Una de tus parcelas no se ve bien. Chécala pronto."
"Salud baja detectada. Revísala en el mapa satelital."
"Tu campo podría estar mejor. Ya revisaste las alertas?"
```

**Subió de nivel recientemente**:
```
"Felicidades por tu nuevo nivel! Sigue así pa' desbloquear más logros."
"Subiste de nivel! Tu progreso es notable, compa."
"Nuevo nivel desbloqueado. Cada acción te acerca al siguiente."
```

### 8.3 Narrativas de salud (`HEALTH_NARRATIVES`)

**Excelente (NDVI >= 0.7)**:
```
"Tu parcela {name} está radiante. La vegetación tiene un vigor bárbaro."
"{name} brilla de salud. Tus cultivos están en su mejor momento."
"Excelente estado en {name}. Más verde que nunca."
```

**Bueno (NDVI 0.55-0.7)**:
```
"Tu parcela {name} amaneció saludable. Todo marcha bien."
"{name} muestra buena salud. Sigue así."
"Buen estado en {name}. Estable y fuerte."
```

**Moderado (NDVI 0.4-0.55)**:
```
"Tu parcela {name} está estable pero podría estar mejor. No la pierdas de vista."
"{name} muestra signos moderados. Vale la pena una revisada."
"Estado aceptable en {name}. Hay margen de mejora."
```

**Pobre (NDVI 0.25-0.4)**:
```
"Algo cambió en {name}. La salud vegetal bajó. Tu campo necesita atención."
"{name} muestra signos de estrés. Es momento de actuar."
"Atención en {name}: la vegetación no anda en su mejor momento."
```

**Crítico (NDVI < 0.25)**:
```
"Alerta en {name}: estrés vegetal severo. Las plantas piden ayuda."
"{name} necesita intervención urgente. Los indicadores están en niveles críticos."
"Situación crítica en {name}. Revisa tu campo lo antes posible."
```

### 8.4 Narrativas de racha (`STREAK_NARRATIVES`)

```
start: "Primer día de tu nueva racha. Cada día cuenta."
building: "{days} días seguidos cuidando tu campo. Vas bien."
strong: "{days} días de racha! Tu constancia es tu mejor herramienta."
epic: "{days} días seguidos! Eres un ejemplo de dedicación."
broken: "Tu racha se rompió. Pero cada día es oportunidad nueva. Ándale, de vuelta."
```

### 8.5 Narrativas de nivel (`LEVEL_UP_NARRATIVES`)

```
generic: "Subiste al nivel {nivel}: {nombre}! Tu dedicación está dando frutos."
2: "Nivel 2: Aprendiz! Ya no eres novato. Tu campo nota la diferencia."
3: "Nivel 3: Agricultor! Dominas las bases. Tu campo está en buenas manos."
4: "Nivel 4: Experto! Pocos llegan aquí. Tu campo es ejemplo a seguir."
5: "Nivel 5: Maestro! Alcanzaste la cima. Eres leyenda del campo."
```

### 8.6 Narrativas de alerta (`ALERT_NARRATIVES`)

```
new_high: "Alerta crítica en {parcela}: {titulo}. Requiere atención ya."
new_medium: "Nueva alerta en {parcela}: {titulo}. Chécala cuando puedas."
new_low: "Aviso menor en {parcela}: {titulo}. Nada urgente por ahora."
resolved: "Alerta resuelta en {parcela}: {titulo}. Bien hecho!"
```

---

## Resumen de Prioridades

### P0 -- Hacer YA
1. **Arreglar pagina 404** (esta en ingles completo)
2. **Cambiar "Finca" por "Rancho"** en Settings
3. **Cambiar "Pesticidas" por "Agroquímicos"** en Finances
4. **Cambiar "Ir al Dashboard" por "Ir a Mi Campo"** en Onboarding
5. **Cambiar "Gasta tus monedas" por "Canjea tus monedas"** en Tienda
6. **Cambiar "Top Jugadores" por "Top Agricultores"** en MiCampoHoy
7. **Cambiar "Reclamar" por "Cobrar" o "Me lo llevo"** en RuletaDiaria y MiniGameModal

### P1 -- Pase de acentos
8. Agregar TODOS los acentos faltantes en `narrativeTemplates.ts`
9. Agregar acentos en `Tienda.tsx` (items fallback)
10. Agregar acentos en `Logros.tsx`, `LeaderboardWidget.tsx`, `MiniGameModal.tsx`
11. Agregar acentos en `JuegoDiagnostico.tsx`
12. Agregar acentos en `RuletaDiaria.tsx`
13. Agregar acentos en `Alerts.tsx`

### P2 -- Mejoras de tono
14. Revisar mensajes de PlantaGuardiana para que suenen mas naturales
15. Mejorar estados vacios con copy motivacional
16. Implementar sistema de notificaciones con copy de los 5 niveles
17. Revisar labels truncados en Explorar ("Auto" -> "Reglas", "Integra" -> "Conexiones")

### P3 -- Contenido nuevo
18. Escribir copy para el onboarding de 7 dias (segun Master Plan seccion 5)
19. Escribir copy para las 10 ligas
20. Escribir copy para el Monthly Harvest Report
