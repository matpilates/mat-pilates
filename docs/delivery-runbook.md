# Mantenimiento

1. Actualizá `main` con `git pull --ff-only`. Corré `npm ci` si cambió el lockfile.
2. Corré `npm run lint`, `npm run build` y las pruebas del cambio.
3. Pusheá a `main`. Verificá **Main checks** y el despliegue en Vercel cuando corresponda.

La acción **Manual validation** ejecuta la matriz completa. Para las comparaciones visuales locales, usá Chromium en Windows.

En producción, configurá `SITE_URL=https://matpilatescn.com` y `SITE_INDEXING_ENABLED=true`.
