// "npm run dev" en la carpeta principal arranca el backend y el frontend juntos.
// "npm run celular" hace lo mismo pero sirve la app con https (el GPS del celular lo exige).
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const env = process.argv.includes('--https') ? { ...process.env, YOLAVO_HTTPS: '1' } : process.env;

const procesos = ['Backend', 'FrontEnd'].map((carpeta) => {
  if (!existsSync(`${carpeta}/node_modules`)) {
    console.error(`Faltan las dependencias de ${carpeta}. Ejecuta: npm run instalar`);
    process.exit(1);
  }
  return spawn('npm run dev', { cwd: carpeta, stdio: 'inherit', shell: true, env });
});

const cerrar = () => procesos.forEach((p) => p.kill());
process.on('SIGINT', cerrar);
process.on('SIGTERM', cerrar);
procesos.forEach((p) => p.on('exit', (codigo) => { if (codigo) { cerrar(); process.exitCode = codigo; } }));
