// Las empresas de la práctica. Cada una trae sus propios documentos, problemas y soluciones.
import taller from './taller.js';
import comercio from './comercio.js';
import servicios from './servicios.js';

export const ESCENARIOS = [taller, comercio, servicios];
export const escenario = (id) => ESCENARIOS.find((e) => e.id === id) || null;
