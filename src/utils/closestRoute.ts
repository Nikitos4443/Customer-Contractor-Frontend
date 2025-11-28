import { levenshtein } from './levenshtein';

export function getClosestRoute(input: string, routes: string[]): string {
  let minDist = Infinity;
  let closest = routes[0];
  for (const route of routes) {
    const dist = levenshtein(input, route);
    if (dist < minDist) {
      minDist = dist;
      closest = route;
    }
  }
  return closest;
}

