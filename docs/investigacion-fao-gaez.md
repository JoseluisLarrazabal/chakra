# Investigación FAO GAEZ para CHAKRA (borrador en curso, 2026-11-14)

**Respuesta en dos líneas (provisional):** el enlace oficial (https://gaez.fao.org/) es el portal de GAEZ v4, pero la versión vigente es GAEZ v5 (FAO/IIASA 2025), con rásteres GeoTIFF anónimos y licencia CC BY 4.0 en un bucket público de Google Cloud. Se pudo leer píxeles remotos con rasterio; los valores por zona se completan abajo.

## Acceso (verificado)

| Qué | URL | Formato | Resolución | Licencia |
|---|---|---|---|---|
| Enlace en referencias.md (GAEZ v4) | https://gaez.fao.org/ (título "GAEZ v4 Data Portal") | visor web | - | - |
| GAEZ v5 plataforma | https://data.apps.fao.org/gaez/?lang=en | visor + catálogo STAC | 30 arc-seg (~1 km) en salidas clave; 5 arc-min (~9 km) en el resto | CC BY 4.0 |
| Datos v5 (bucket público, sin cuenta) | https://storage.googleapis.com/fao-gismgr-gaez-v5-data/DATA/GAEZ-V5/MAPSET/<VARIABLE>/<archivo>.tif | GeoTIFF LZW, EPSG:4326, global | 5 arc-min: 2160x4320 px; 30AS: 21600x43200 px | CC BY 4.0 |
| Documentación | https://github.com/un-fao/gaezv5/wiki ; guía https://github.com/un-fao/gaezv5/wiki/21.-GAEZ-v5-Platform-User-Guide | | | |

Cita exigida (README oficial https://github.com/un-fao/gaezv5/blob/main/GAEZ-v5-Platform/README.md): FAO & IIASA. 2025. *Global Agro-Ecological Zoning version 5*. [Accessed on DD Month YYYY]. https://data.apps.fao.org/gaez/. Licence: CC BY 4.0.

Periodos: histórico HP8100 (1981-2000) y HP0120 (2001-2020, AgERA5); futuros FP2140, FP4160, FP6180, FP8100; escenarios SSP126, SSP370, SSP585; modelos GFDL-ESM4, IPSL-CM6A-LR, MPI-ESM1-2-HR, MRI-ESM2-0, UKESM1-0-LL y ENSEMBLE.

(Documento en construcción: faltan valores por zona y límites.)
