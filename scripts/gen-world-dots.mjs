// Generates a dotted world map (equirectangular, 2° grid) from Natural Earth land data.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)));
const land = feature(topo, topo.objects.land);
const step = 2.2, dots = [];
for (let lat = 78; lat >= -56; lat -= step)
  for (let lon = -170; lon <= 180; lon += step)
    if (geoContains(land, [lon, lat])) dots.push([+lon.toFixed(1), +lat.toFixed(1)]);
writeFileSync(new URL('../src/data/worldDots.json', import.meta.url), JSON.stringify(dots));
console.log('dots', dots.length);
