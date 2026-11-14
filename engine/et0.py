"""ET0 diaria de referencia, Penman-Monteith FAO-56 (capítulos 3 y 4).

Allen, Pereira, Raes y Smith (1998), FAO Irrigation and Drainage Paper 56.
https://www.fao.org/4/x0490e/x0490e07.htm (cap. 3) y x0490e08.htm (cap. 4).
Sin corrección de temperatura por altitud: `et0` usa las temperaturas que le pasen.
"""
from math import acos, cos, exp, pi, sin, sqrt, tan

GSC = 0.0820  # constante solar, MJ/m²/min (ec. 21)
SIGMA = 4.903e-9  # Stefan-Boltzmann, MJ/K⁴/m²/día (ec. 39)
ALBEDO = 0.23  # pasto de referencia (ec. 38)


def presion(altitud_m: float) -> float:
    """Presión atmosférica, kPa (ec. 7)."""
    return 101.3 * ((293 - 0.0065 * altitud_m) / 293) ** 5.26


def gamma(altitud_m: float) -> float:
    """Constante psicrométrica, kPa/°C (ec. 8)."""
    return 0.665e-3 * presion(altitud_m)


def es_sat(t: float) -> float:
    """Presión de vapor de saturación a la temperatura t, kPa (ec. 11)."""
    return 0.6108 * exp(17.27 * t / (t + 237.3))


def es_media(tmax: float, tmin: float) -> float:
    """Presión de vapor de saturación media diaria, kPa (ec. 12)."""
    return (es_sat(tmax) + es_sat(tmin)) / 2


def pendiente(t: float) -> float:
    """Pendiente de la curva de presión de vapor, kPa/°C (ec. 13)."""
    return 4098 * es_sat(t) / (t + 237.3) ** 2


def ea_desde_hr_media(tmax: float, tmin: float, hr_media: float) -> float:
    """Presión de vapor real, kPa, con solo HR media (ec. 19: ea = es·HRmedia/100).

    La ec. 19 es la menos recomendada por FAO-56 (prefiere 17 o 18); POWER solo da RH2M.
    """
    return es_media(tmax, tmin) * hr_media / 100


def ra(lat_grados: float, dia_del_anio: int) -> float:
    """Radiación extraterrestre diaria, MJ/m²/día (ecs. 21 a 25)."""
    fi = lat_grados * pi / 180
    dr = 1 + 0.033 * cos(2 * pi * dia_del_anio / 365)
    delta = 0.409 * sin(2 * pi * dia_del_anio / 365 - 1.39)
    ws = acos(max(-1.0, min(1.0, -tan(fi) * tan(delta))))
    return (24 * 60 / pi * GSC * dr
            * (ws * sin(fi) * sin(delta) + cos(fi) * cos(delta) * sin(ws)))


def rso(altitud_m: float, ra_dia: float) -> float:
    """Radiación de cielo despejado, MJ/m²/día (ec. 37)."""
    return (0.75 + 2e-5 * altitud_m) * ra_dia


def rns(rs: float) -> float:
    """Radiación neta de onda corta, MJ/m²/día (ec. 38)."""
    return (1 - ALBEDO) * rs


def rnl(tmax: float, tmin: float, ea: float, rs: float, rso_dia: float) -> float:
    """Radiación neta de onda larga, MJ/m²/día (ec. 39); Rs/Rso se limita a 1."""
    tmax_k, tmin_k = tmax + 273.16, tmin + 273.16
    return (SIGMA * (tmax_k ** 4 + tmin_k ** 4) / 2
            * (0.34 - 0.14 * sqrt(ea)) * (1.35 * min(rs / rso_dia, 1.0) - 0.35))


def rn(rs: float, tmax: float, tmin: float, ea: float, lat_grados: float,
       altitud_m: float, dia_del_anio: int) -> float:
    """Radiación neta, MJ/m²/día (ec. 40)."""
    rso_dia = rso(altitud_m, ra(lat_grados, dia_del_anio))
    return rns(rs) - rnl(tmax, tmin, ea, rs, rso_dia)


def et0(tmax: float, tmin: float, ea: float, viento_2m: float, rs: float,
        lat_grados: float, altitud_m: float, dia_del_anio: int) -> float:
    """ET0 diaria en mm/día (ec. 6, con G = 0 para paso diario)."""
    t = (tmax + tmin) / 2
    delta, g = pendiente(t), gamma(altitud_m)
    rn_dia = rn(rs, tmax, tmin, ea, lat_grados, altitud_m, dia_del_anio)
    deficit = es_media(tmax, tmin) - ea
    return ((0.408 * delta * rn_dia + g * 900 / (t + 273) * viento_2m * deficit)
            / (delta + g * (1 + 0.34 * viento_2m)))
