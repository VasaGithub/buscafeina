// Las empresas de la práctica. Cada una trae sus propios documentos, problemas, soluciones y hojas de cálculo.
import taller from './taller.js';
import comercio from './comercio.js';
import servicios from './servicios.js';
import { HOJAS } from './hojas.js';

export const ESCENARIOS = [taller, comercio, servicios].map((e) => ({ ...e, hojas: HOJAS[e.id] || [] }));
export const escenario = (id) => ESCENARIOS.find((e) => e.id === id) || null;
