# Blog — plan editorial, prioridades y mapa anti-canibalización

Fuente: `KW research blog YouTransfers (EN).xlsx` y `KW research blog YouTransfers.xlsx` (hojas «Plan de contenidos» y «Keywords»).
Volúmenes y KD se copian del Excel; no se inventan. Fecha de revisión de datos: 14/12/2026.

## Publicados (EN + ES, con hreflang)

| # | Artículo | EN (ID Excel · KW principal · vol/KD) | ES (ID Excel · KW principal · vol/KD) | Por qué es prioritario |
|---|----------|---------------------------------------|---------------------------------------|------------------------|
| 1 | Guía del aeropuerto de Palma (pilar) | EN1 · palma airport · 14.000 / 12 | ES1 · aeropuerto de palma de mallorca · 3.600 / 30 | Mayor volumen del plan; hub que enlaza a todo el cluster aeropuerto |
| 2 | Taxi desde el aeropuerto: tarifa y precios | EN10 · taxi from palma airport · 250 / 3 | ES4 · taxi aeropuerto palma de mallorca · 60 / 4 (+ absorbe ES10 «taxi palma») | Intención casi de compra; comparativa taxi vs traslado |
| 3 | Aeropuerto → centro de Palma | EN9 · palma airport to palma city centre · 200 / 4 | ES2 · cómo ir del aeropuerto de palma al centro · 60 / 1 | Alta en ambos Excel; informacional |
| 4 | Bus del aeropuerto (A1, A2, TIB) | cluster bus EN | ES3 · bus aeropuerto palma · 250 / 4 | Alta ES; captura a quien compara precio |
| 5 | EES y colas de pasaporte | EN4 · palma airport border control delays · 400 / 0 | traducción (sin ID ES) | KD 0 y actualidad; mercado UK |
| 6 | Zonas más cercanas al aeropuerto | EN8 · resorts near palma airport · 200 / 0 | traducción (sin ID ES) | KD 0; cada zona enlaza a su ruta |
| 7 | Dónde alojarse en Mallorca | EN26 | ES31 · donde alojarse en mallorca · 450 / 0 | Hub que enlaza a todas las páginas de destino |
| 8 | ¿Hay Uber en Mallorca? | EN11 · is there uber in mallorca · 250 / 1 | ES11 · uber mallorca · 1.400 / 0 | KD 0–1, volumen ES alto |
| 9 | Tren de Sóller | EN23 | ES12 · tren de soller · 2.200 / 0 | ~5.000/mes de cluster con KD 0 |
| 10 | Puerto de Palma y cruceros | EN24 | ES17 · puerto de palma · 300 / 2 | Alta ES; traslados puerto ↔ aeropuerto |

Además se migraron al blog dos guías EN previas (privado vs compartido; traslado con niños).
Las guías sustituidas por artículos bilingües (taxi EN, precio taxi ES, autobús ES, taxi-o-transfer ES) se retiraron.

## Lo que NO se ha publicado y por qué

- **Artículos de ruta (EN13–22, ES21–24):** competirían con las páginas de destino ya existentes
  (`/en/palma-airport-to-alcudia/`, etc.), que ya atacan «taxi from palma airport to X» / «palma airport to X».
  Recomendación: reforzar esas páginas de destino con bloques de distancia, bus y taxi, en lugar de crear posts de ruta.
- **Llegadas/salidas (EN2), huelgas (EN3):** intención en tiempo real; difícil de ganar y requiere mantenimiento continuo.
- **Qué ver / qué hacer (ES27–30):** mucho volumen pero baja conversión; siguiente fase.
- **Parking (ES6), ferry (ES18), TIB/tren general (ES13–14):** siguiente fase; requieren datos verificados que hoy no tenemos.

## Reglas anti-canibalización (comprobadas por tests)

`tests/unit/blog.test.ts` falla si:

1. La misma keyword (principal o secundaria) está asignada a dos URLs del mismo idioma (servicios, destinos, páginas estáticas y blog).
2. Un artículo del blog ataca una keyword de ruta «aeropuerto → destino» (pertenece a la página de destino).
3. Un artículo no enlaza en el cuerpo a al menos una página de servicio, una de destino y otro artículo.
4. Hay enlaces internos rotos o artículos huérfanos.

Cambios aplicados al introducir el blog:

- La página de servicio *Traslados aeropuerto* deja de atacar «taxi from palma airport / palma airport taxi» (pasan al artículo del taxi; además, youtransfers no debe presentarse como taxi).
- La página de destino *Palma* se queda solo con la intención transaccional («transfer/traslado»); «cómo ir / city centre / taxi» pasa al artículo 3.
- «resort transfers majorca» queda solo en la Home.
- Se eliminaron del blog las FAQ que duplicaban las de páginas de destino (distancias a Magaluf o al centro).

## Datos que conviene revisar periódicamente

- Tarifa de taxi: no constaba la de 2026 a 14/12/2026 (se usa el Decreto 20/2025).
- Precios de EMT/TIB: los operadores los publican en imágenes; los artículos remiten a sus webs.
- Tren de Sóller: cierre 23/11/2026–01/02/2027; actualizar horarios y precios en la reapertura.
- EES: actualizar con nuevas cifras o medidas en Palma.
- Bolt/Cabify: no figuran en la lista VTC de Aena; revisar.
