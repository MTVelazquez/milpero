# Modelos de Monetizacion en Apps Gamificadas: Benchmark para SmartGrow

> Investigacion de mercado con datos reales de Duolingo, agtech startups y el contexto rural mexicano.
>
> Autor: Business Analyst | Fecha: 2026-03-31
> Complementa: `docs/BIZ_REVENUE.md`

---

## Indice

1. [Modelo Freemium (Caso Duolingo)](#1-modelo-freemium-caso-duolingo)
2. [Modelo B2B / Enterprise](#2-modelo-b2b--enterprise)
3. [Modelo Suscripcion](#3-modelo-suscripcion)
4. [Data-as-a-Service](#4-data-as-a-service)
5. [Marketplace / Transaccional](#5-marketplace--transaccional)
6. [Comparacion para SmartGrow](#6-comparacion-para-smartgrow)
7. [Recomendacion por Etapa](#7-recomendacion-por-etapa)
8. [Datos de Referencia](#8-datos-de-referencia)
9. [Fuentes](#9-fuentes)

---

## 1. MODELO FREEMIUM (Caso Duolingo)

### Como funciona Duolingo

Duolingo es el caso de estudio mas relevante para SmartGrow porque comparte la tesis central: **gamificacion para democratizar conocimiento en poblaciones de bajo ingreso**.

**Metricas clave (2025-2026):**

| Metrica | Valor |
|---------|-------|
| Ingresos anuales | >USD $1,000 millones (2025) |
| Usuarios activos diarios (DAU) | >50 millones |
| Usuarios activos mensuales (MAU) | ~135 millones |
| Suscriptores de pago | ~6.6 millones |
| Tasa de conversion free-to-paid | 5% a 8.8% (creciendo) |
| ARPU (ingreso promedio por usuario) | ~$7.60 USD/ano (todos los usuarios) |
| Crecimiento de ingresos 2025 | +33% YoY |
| Proyeccion 2026 | +15-18% ingresos, margen EBITDA ~25% |

### Que es gratis vs. que es de pago

**Gratis (con anuncios):**
- Todas las lecciones y contenido educativo
- Sistema de gamificacion completo (rachas, XP, ligas)
- Progreso ilimitado (con limite de "vidas"/corazones)

**Super Duolingo ($12.99/mes o $59.99/ano = $5/mes):**
- Sin anuncios
- Corazones ilimitados (sin penalizacion por errores)
- Acceso offline
- Sesiones de practica personalizadas

**Duolingo Max ($29.99/mes o $167.99/ano = $14/mes):**
- Todo lo de Super
- Video Call con IA (conversacion simulada)
- Roleplay con IA (escenarios interactivos)
- Explain My Answer (explicaciones detalladas con IA) -- ahora parcialmente gratis

**Plan Familiar:**
- Super Family: $119.88/ano (hasta 6 usuarios = $1.67/mes por persona)
- Max Family: $239.99/ano (hasta 6 usuarios)

### Leccion para SmartGrow

La clave de Duolingo: **nunca pusieron el contenido educativo detras del paywall**. Lo que cobran son mejoras de experiencia (sin anuncios, sin limites) y funcionalidades IA premium. Esto permitio escalar a 135M de usuarios antes de monetizar agresivamente.

**Conversion rates de referencia para apps educativas:**
- Promedio industria freemium: 2-5%
- Apps educativas bien ejecutadas: 5-8%
- Con trial gratuito (hard paywall): hasta 22%
- Duolingo especificamente: 5% --> 8.8% en 2025

---

## 2. MODELO B2B / ENTERPRISE

### Venta a cooperativas, gobiernos y ONGs

Este modelo es especialmente relevante para Mexico, donde el 75% del presupuesto de SADER ($3.6B USD en 2025) va a programas de apoyo a pequenos productores.

**Como funciona:**
- La app gamificada se ofrece gratis al agricultor individual
- Se cobra una licencia institucional a la entidad que quiere capacitar/monitorear a sus agricultores
- El comprador (cooperativa, gobierno, ONG) paga por dashboard de administracion, reportes, y analytics

**Modelos de precio B2B en agtech:**

| Modelo | Precio tipico | Ejemplo |
|--------|---------------|---------|
| Por asiento/usuario/mes | $5-25 USD/usuario/mes | Cropin, FarmLogs |
| Por hectarea monitoreada | $1-5 USD/ha/ano | Farmonaut, EOSDA |
| Licencia enterprise anual | $2,500-50,000 USD/ano | Plataformas SaaS agro |
| Por agricultor capacitado | $10-50 USD/agricultor | Programas de extension |

**Compradores potenciales en Mexico:**
- **SADER/Secretaria de Agricultura**: Presupuesto 2025 de MXN $65B (~$3.6B USD). El programa "Produccion para el Bienestar" llega a >2 millones de productores
- **FIRCO**: Financiamiento para proyectos de tecnificacion agropecuaria
- **Programa Nacional de Riego**: MXN $7.71B en 2025 para modernizar >200,000 hectareas
- **Fundaciones internacionales**: Rabo Foundation, Bill & Melinda Gates Foundation (activos en agtech LatAm via Dalberg)
- **Cooperativas agricolas**: Mexico tiene >30,000 unidades de produccion asociadas
- **Agroindustrias**: Empresas como Driscoll's, Bayer Crop Science (activa en Mexico desde 2025), que buscan mejorar practicas de sus proveedores

**Ventaja competitiva B2B de SmartGrow:**
El gobierno mexicano gasta miles de millones en "extension agricola" (capacitacion a agricultores). SmartGrow gamificado puede ser la herramienta digital de esos programas -- medible, escalable, y con datos de impacto que los subsidios tradicionales no generan.

---

## 3. MODELO SUSCRIPCION

### Estrategias de precio

**Tendencias globales 2025:**
- Las suscripciones generan el **82% de los ingresos** de apps no-gaming
- Suscripciones semanales representan el 47% de ingresos por suscripcion (creciendo 10% YoY)
- El modelo hibrido (freemium + suscripcion + ads) es el mas resiliente

**Que features van detras del paywall -- mejores practicas:**

| Categoria | Gratis | Premium |
|-----------|--------|---------|
| Contenido educativo | Todo el contenido base | Cursos avanzados, certificaciones |
| Gamificacion | XP, rachas, ligas basicas | Ligas premium, recompensas exclusivas |
| Datos de campo | NDVI basico, alertas clima | Mapas historicos, predicciones IA, reporte semanal PDF |
| Limites | 1-2 parcelas, datos de 30 dias | Parcelas ilimitadas, historial completo |
| Experiencia | Con anuncios | Sin anuncios, modo offline |
| Soporte | Comunidad/foro | Chat con agronomo, WhatsApp priority |

**Precios sugeridos para Mexico rural:**

El ingreso mensual disponible para tecnologia de un pequeno agricultor mexicano (<5 ha) es de MXN $50-200/mes (~$2.75-$11 USD). Un agricultor mediano (5-20 ha) puede destinar MXN $200-500/mes.

| Plan | Precio sugerido | Target |
|------|----------------|--------|
| Brote Gratis | $0 | Todos -- acquisition |
| Brote Plus (mensual) | MXN $49/mes (~$2.70 USD) | Pequenos agricultores |
| Brote Plus (anual) | MXN $399/ano (~$22 USD = $1.84/mes) | Descuento por compromiso |
| SmartGrow Pro | MXN $199/mes (~$11 USD) | Agronomos, medianos |
| SmartGrow Pro (anual) | MXN $1,499/ano (~$83 USD = $6.90/mes) | Profesionales |

**Modelo estacional:**
El 62% de agricultores prefiere modelos de precio por niveles. Para Mexico, considerar:
- Pago post-cosecha (cuando hay flujo de efectivo)
- Suscripcion estacional (solo meses de cultivo activo)
- Precios por ciclo agricola en vez de por mes calendario

---

## 4. DATA-AS-A-SERVICE

### Vendiendo datos agricolas

**Oportunidad:**
Cada agricultor que usa SmartGrow genera datos valiosos: que cultiva, cuando, donde, rendimientos, problemas fitosanitarios, condiciones climaticas locales. Agregados y anonimizados, estos datos tienen valor para:

| Comprador | Que datos quiere | Disposicion a pagar |
|-----------|-----------------|---------------------|
| Aseguradoras (Agroasemex) | Datos de rendimiento, clima, riesgo | $0.50-2 USD/ha/ano |
| Empresas de insumos (Bayer, Syngenta) | Patrones de compra, plagas, practicas | $1-5 USD/agricultor/ano |
| Gobierno (SIAP, CONAGUA) | Datos de produccion en tiempo real | Contratos de datos |
| Investigadores/universidades | Datasets anonimizados | $5,000-50,000 USD/dataset |
| Traders/commodity markets | Estimaciones de cosecha | Alto valor, contratos |

**Referencia -- Farmobile:**
Farmobile (EE.UU.) creo un modelo donde los agricultores suben datos de maquinaria y campo, y Farmobile los comercializa en un marketplace de datos, **compartiendo ingresos con el agricultor**. Esto alinea incentivos: el agricultor gana dinero por sus propios datos.

**Consideraciones de privacidad:**

Esto es critico y puede destruir confianza si se hace mal:

1. **Consentimiento explicito**: El agricultor debe saber exactamente que datos se comparten y con quien
2. **Anonimizacion**: Nunca vender datos que identifiquen a un agricultor individual sin su permiso expreso
3. **Revenue sharing**: Compartir un % de los ingresos por datos con el agricultor (modelo Farmobile)
4. **Ag Data Transparent**: Seguir los principios de la American Farm Bureau Federation para proteccion de datos agricolas
5. **Regulacion mexicana**: Cumplir con la Ley Federal de Proteccion de Datos Personales en Posesion de los Particulares (LFPDPPP)

**Recomendacion:** No activar este modelo hasta tener >5,000 usuarios activos y haber construido confianza. Iniciar con datos anonimizados y agregados solamente. Siempre opt-in, nunca opt-out.

---

## 5. MARKETPLACE / TRANSACCIONAL

### Vendiendo productos a traves de la app

**Modelos de referencia:**
- **AgroStar (India)**: App de asesoria agronomica + marketplace de insumos. Los agricultores piden semillas, fertilizantes y agroquimicos directamente desde la app. Valuacion >$300M USD.
- **BigHaat (India)**: E-commerce de insumos agricolas via app movil
- **FBN (Farmers Business Network, EE.UU.)**: Los agricultores compran insumos directamente de fabricantes a precios mas bajos. >100,000 miembros.

**Estructura de comisiones tipica:**

| Tipo de producto | Comision tipica | Volumen potencial |
|-----------------|----------------|-------------------|
| Semillas | 5-15% | Alto (compra recurrente) |
| Fertilizantes | 3-8% | Alto |
| Agroquimicos/biocontrol | 8-20% | Medio |
| Equipo pequeno | 10-25% | Bajo |
| Servicios (analisis de suelo, drones) | 15-30% | Medio |
| Seguros agricolas | Referral fee $5-20 USD | Bajo pero creciente |

**Integracion con gamificacion:**
- "Completa 5 lecciones de manejo integrado de plagas y desbloquea 10% de descuento en biocontrol"
- "Tu racha de 30 dias te da envio gratis en tu proximo pedido de semillas"
- "Nivel Agricultor Experto = acceso anticipado a nuevas variedades"

**Retos en Mexico rural:**
- Logistica de ultima milla en zonas rurales es cara y compleja
- Muchos agricultores compran insumos fiados (a credito) en la tienda local
- La confianza en compras digitales es baja en >50 anos
- Solucion: alianzas con distribuidores locales existentes (comision por referencia, no por venta directa)

---

## 6. COMPARACION PARA SMARTGROW

| Modelo | Viabilidad para Mexico rural | Revenue potencial (Ano 3) | Complejidad de implementacion | Riesgo |
|--------|------------------------------|--------------------------|-------------------------------|--------|
| **Freemium + Ads** | Alta -- no requiere pago del usuario | Bajo: $0.50-2 USD/usuario/ano por ads | Baja | CPMs muy bajos en Mexico rural |
| **Suscripcion (Brote Plus)** | Media -- requiere valor percibido claro | Medio: $20-80 USD/suscriptor/ano | Baja | Conversion <5% en early stage |
| **B2B / Gobierno** | **Muy alta** -- hay presupuesto publico | **Alto: $50K-500K USD/contrato** | Media | Ciclos de venta largos (6-18 meses) |
| **SmartGrow Pro (SaaS)** | Alta para agronomos/medianos | Medio-Alto: $80-200 USD/usuario/ano | Media | Necesita features Pro diferenciados |
| **Data-as-a-Service** | Baja a corto plazo | Alto a largo plazo: $100K+/ano | Alta | Requiere escala + confianza |
| **Marketplace** | Baja a corto plazo | Alto a largo plazo | Muy Alta | Logistica + capital de trabajo |
| **Hibrido B2B + Freemium** | **Muy alta** | **Muy alto** | Media | Mejor relacion esfuerzo/retorno |

### Veredicto

El modelo optimo para SmartGrow es un **hibrido de 3 capas**:

1. **Capa de adquisicion**: App gamificada 100% gratis (sin paywall en contenido educativo)
2. **Capa de monetizacion B2C**: Suscripcion "Plus" para features premium (datos, sin ads, offline)
3. **Capa de monetizacion B2B**: Licencias a gobierno, cooperativas, agroindustrias

---

## 7. RECOMENDACION POR ETAPA

### Pre-seed / Piloto (Ahora - 6 meses)

**Objetivo:** Validar product-market fit, NO monetizar.

| Accion | Detalle |
|--------|---------|
| Precio | Todo gratis. Sin ads, sin paywall. |
| Metrica norte | 30 agricultores activos semanales (requisito inversor) |
| Revenue | $0. Y esta bien. |
| Lo que SI hacer | Medir engagement (DAU/MAU, sesiones/semana, lecciones completadas, NDVI views) |
| Preparar | Pipeline B2B: identificar 3 compradores potenciales (SADER estatal, cooperativa, fundacion) |
| Francisco Ibarra | El piloto Pro no necesita cobrar. El valor es el caso de estudio + testimonial. |

**KPIs para pasar a siguiente etapa:**
- 30+ usuarios activos semanales
- >3 sesiones/semana/usuario promedio
- NPS >40
- 1 carta de intencion B2B

---

### Seed / Primeros 1,000 usuarios (6-18 meses)

**Objetivo:** Primer ingreso recurrente, idealmente B2B.

| Stream | Target | Revenue estimado |
|--------|--------|-----------------|
| B2B Piloto gobierno | 1 contrato estatal SADER | MXN $200K-500K ($11K-$28K USD) |
| B2B ONG/Fundacion | 1 contrato tipo Rabo Foundation | $20K-50K USD |
| SmartGrow Pro suscripcion | 50 agronomos a MXN $199/mes | MXN $120K/ano ($6.6K USD) |
| Brote Plus suscripcion | 50 agricultores a MXN $49/mes | MXN $29K/ano ($1.6K USD) |
| **Total estimado Ano 1-2** | | **$40K-86K USD ARR** |

**Estrategia de precio en esta etapa:**
- Lanzar Brote Plus con trial de 30 dias gratis
- Precio de lanzamiento: MXN $29/mes (introductorio) -> $49/mes despues de 6 meses
- SmartGrow Pro: ofrecer 3 meses gratis a los primeros 20 agronomos -> $199/mes despues
- B2B: pricing basado en valor ("le ahorramos X en extension agricola por agricultor")

**Modelo de suscripcion estacional (innovacion clave):**
En vez de cobrar 12 meses, ofrecer suscripcion por ciclo agricola:
- Ciclo PV (primavera-verano): MXN $199 por 6 meses
- Ciclo OI (otono-invierno): MXN $199 por 6 meses
- Ambos ciclos (anual): MXN $349 (descuento del 12%)

Esto respeta el flujo de efectivo del agricultor y reduce churn involuntario.

---

### Series A / Escalamiento (18-36 meses)

**Objetivo:** $1M+ ARR, unit economics positivos.

| Stream | Target | Revenue estimado |
|--------|--------|-----------------|
| B2B Gobierno federal | 2-3 contratos SADER/FIRCO | $200K-500K USD |
| B2B Agroindustria | 3-5 empresas (Driscoll's, Bayer, etc.) | $150K-300K USD |
| SmartGrow Pro suscripcion | 500 agronomos | $66K USD |
| Brote Plus suscripcion | 2,000 agricultores | $44K USD |
| Data licensing (anonimizado) | 2-3 compradores | $50K-100K USD |
| Marketplace referrals | Comisiones insumos | $20K-50K USD |
| **Total estimado Ano 3** | | **$530K-$1.06M USD ARR** |

**Unit economics objetivo:**
- CAC (B2C): <$5 USD (via WhatsApp viral + referrals)
- CAC (B2B): <$2,000 USD (ventas directas)
- LTV (B2C suscriptor): $60 USD (3 anos x $20/ano)
- LTV (B2B): $50,000+ USD (contratos multianuales)
- LTV:CAC ratio: >10:1 (B2C), >25:1 (B2B)

---

## 8. DATOS DE REFERENCIA

### Que cobran startups agtech comparables

| Startup | Pais | Modelo | Precio | Usuarios |
|---------|------|--------|--------|----------|
| **Plantix** | India/Global | Freemium + B2B | Gratis (app) + licencia B2B | 30M+ descargas |
| **Apollo Agriculture** | Kenya/Zambia | Bundle (credito + insumos + asesoria) | Incluido en precio de insumos | 350,000 agricultores |
| **AgroStar** | India | Marketplace + asesoria | Gratis (asesoria) + margen en insumos | 7M+ agricultores |
| **Cropin** | India | SaaS B2B | $2-5 USD/ha/ano | 16M+ acres monitoreados |
| **FBN** | EE.UU. | Marketplace + datos | Membresia + margen en compras | 100,000+ granjas |
| **Farmonaut** | India/Global | Freemium SaaS | Gratis (basico) + $3-10/ha/ano | Creciendo |
| **EOSDA** | Global | B2B SaaS | $1-3 USD/ha/ano (satellite) | Enterprise |

### Disposicion a pagar de agricultores mexicanos

Segun el reporte Dalberg (2023) y datos de campo:

| Segmento | Ingreso anual neto estimado | Disposicion para tech/mes | Penetracion smartphone |
|----------|---------------------------|--------------------------|----------------------|
| Subsistencia (<2 ha) | MXN $30K-60K ($1.7K-3.3K USD) | MXN $0-30 ($0-1.65 USD) | 40-50% |
| Pequeno (2-5 ha) | MXN $60K-150K ($3.3K-8.3K USD) | MXN $30-100 ($1.65-5.50 USD) | 55-65% |
| Mediano (5-20 ha) | MXN $150K-500K ($8.3K-27.5K USD) | MXN $100-500 ($5.50-27.50 USD) | 70-80% |
| Comercial (>20 ha) | MXN $500K+ ($27.5K+ USD) | MXN $500-2,000 ($27.50-110 USD) | 85%+ |

**Dato clave:** Un estudio historico de FAO en Mexico encontro que agricultores estaban dispuestos a pagar MXN $100/mes (~$5.50 USD) por un servicio de informacion agricola. Este numero es consistente con el precio sugerido de Brote Plus (MXN $49/mes).

**Barrera principal:** El 31% de residentes rurales en Mexico nunca ha accedido al sistema financiero (Encuesta Nacional de Inclusion Financiera, 2021). Esto significa que cobrar con tarjeta de credito excluye a un tercio del mercado. Soluciones:
- Pago en OXXO (referencia de pago en tienda de conveniencia)
- Cargo a saldo de telefono (carrier billing via Telcel/AT&T Mexico)
- Transferencia SPEI/CoDi
- El modelo B2B evita este problema completamente (el gobierno/cooperativa paga)

### Programas de gobierno que financian adopcion de agtech

| Programa | Presupuesto 2025 | Relevancia para SmartGrow |
|----------|-----------------|--------------------------|
| **Produccion para el Bienestar** | ~MXN $13B (~$720M USD) | 2M+ productores beneficiados. SmartGrow podria ser herramienta digital del programa |
| **Fertilizantes para el Bienestar** | ~MXN $15.5B (~$860M USD) | 23.8% del presupuesto SADER. Podria incluir asesoria digital sobre uso |
| **Cosechando Soberania** | Nuevo (abr 2025) | Enfocado en produccion de basicos. Necesita herramientas de monitoreo |
| **Programa Nacional de Riego** | MXN $7.71B ($427M USD) | Modernizacion de >200K hectareas. Oportunidad de monitoreo satelital |
| **Banca de Desarrollo (FIRA, FND)** | Varios | Financiamiento a productores. Podrian subsidiar suscripciones |
| **Programas estatales** | Varia por estado | Zacatecas, Jalisco, Sinaloa tienen programas de innovacion agro |

**Estrategia con gobierno:** No vender "una app". Vender "reduccion medible en perdidas agricolas" o "extension agricola digital con 10x el alcance a 1/10 del costo". Los tomadores de decisiones en SADER responden a metricas de impacto, no a features tecnologicos.

---

## 9. FUENTES

- [Duolingo's Freemium Model Faces Its Biggest Test Yet - Motley Fool](https://www.fool.com/investing/2026/03/01/duolingos-freemium-model-faces-its-biggest-test/)
- [3 Key Takeaways From Duolingo's 2025 - Motley Fool](https://www.fool.com/investing/2026/02/16/3-key-takeaways-from-duolingos-2025/)
- [Duolingo Revenue and Usage Statistics (2026) - Business of Apps](https://www.businessofapps.com/data/duolingo-statistics/)
- [Duolingo Company Strategy Overview](https://investors.duolingo.com/company-strategy-overview-0)
- [Duolingo Pricing Guide 2025 - AI Exam Helper](https://aiexamhelper.com/blogs/do-you-have-to-pay-for-duolingo/)
- [Duolingo Max vs Super Comparison](https://duolingoguides.com/duolingo-max-vs-super/)
- [State of Subscription Apps 2025 - RevenueCat](https://www.revenuecat.com/state-of-subscription-apps-2025/)
- [Free-to-Paid Conversion Rates - CrazyEgg](https://www.crazyegg.com/blog/free-to-paid-conversion-rate/)
- [Freemium App Monetization Strategies - Adapty](https://adapty.io/blog/freemium-app-monetization-strategies/)
- [App Monetization Strategies 2025 - ASO Mobile](https://asomobile.net/en/blog/mobile-market-money-app-monetization-in-2025/)
- [AgTech SaaS Seasonal Pricing - Monetizely](https://www.getmonetizely.com/articles/how-can-agtech-saas-companies-adapt-pricing-models-for-seasonal-agricultural-cash-flow)
- [Agtech Startups: Strategies and Business Models - PitchDrive](https://www.pitchdrive.com/academy/agtech-startups-agritech-green-strategies-niches)
- [Landscape of AgTech for Smallholders in Mexico - Dalberg/Rabo Foundation](https://dalberg.com/wp-content/uploads/2023/08/AgTech-SHF-Mex-landscape-Summary-Report.pdf)
- [Challenges for Agtech in Mexico 2020 - Statista](https://www.statista.com/statistics/1177589/mexico-challenges-agricultural-technology-businesses/)
- [Bayer Agtech Strategy in Mexico 2025](https://www.agtechnavigator.com/Article/2025/11/04/bayers-agtech-vision-for-mexico-includes-crop-genetics-digital-farming/)
- [Mexico Agricultural Policy Monitoring 2025 - OECD](https://www.oecd.org/en/publications/agricultural-policy-monitoring-and-evaluation-2025_a80ac398-en/full-report/mexico_d3da8d9f.html)
- [Mexico 2025 Agricultural Budget - USDA FAS](https://www.fas.usda.gov/data/mexico-mexicos-2025-agricultural-budget-focuses-small-farms-and-social-assistance)
- [Agriculture Program Benefits 2M Producers 2025 - Mexico Business News](https://mexicobusiness.news/agribusiness/news/agriculture-program-benefits-two-million-rural-producers-2025)
- [Farmobile Data-as-a-Service - RealAgriculture](https://www.realagriculture.com/2019/01/unique-platform-allows-farmers-to-sell-access-to-their-farm-data/)
- [Agricultural Data Privacy - Frontiers](https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2022.903230/full)
- [Ag Data Transparent Principles](https://www.agdatatransparent.com/principles)
- [EOSDA & Agribest Driving Agtech in Mexico](https://eos.com/blog/eosda-and-agribest-driving-agtech-growth-in-mexico/)
- [Mexico Precision Agriculture - Farmonaut](https://farmonaut.com/precision-farming/mexicos-precision-agriculture-revolution-inspired-by-farmonauts-success)
- [SaaS & Subscriptions Transforming Farming - Robbie Baxter](https://robbiebax.medium.com/how-saas-subscriptions-are-transforming-farming-3534f0f79ea2)
- [Communication for Rural Development in Mexico - FAO](https://www.fao.org/4/w3616e/w3616e09.htm)

---

## Resumen Ejecutivo (para pitch deck)

> **SmartGrow monetiza en 3 capas:**
>
> 1. **Gratis para el agricultor** -- la app gamificada es el motor de adquisicion (como Duolingo gratis)
> 2. **Premium para el profesional** -- SmartGrow Pro cobra MXN $199/mes por datos satelitales, IA y reportes
> 3. **Enterprise para instituciones** -- gobierno, cooperativas y agroindustrias pagan $10K-500K USD/ano por alcance digital a sus agricultores
>
> **Por que funciona en Mexico:**
> - El gobierno gasta MXN $65B/ano en apoyo agricola pero no tiene herramientas digitales de monitoreo
> - El 62% de agricultores prefiere precios por niveles/estacionales
> - SmartGrow es la unica plataforma que combina gamificacion + datos satelitales + WhatsApp delivery
>
> **Proyeccion:** $40K-86K USD ARR en Ano 2, escalando a $530K-$1M+ USD ARR en Ano 3 con contratos B2B.
