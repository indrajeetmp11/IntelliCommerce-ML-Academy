import {lessons} from './core.mjs';

// Recommended order for the four available starter lessons, not the full curriculum.
export const starterPath = Object.freeze([
  Object.freeze({id:'C02-01',requires:Object.freeze([])}),
  Object.freeze({id:'C07-01',requires:Object.freeze(['C02-01'])}),
  Object.freeze({id:'C13-01',requires:Object.freeze(['C07-01'])}),
  Object.freeze({id:'C11-01',requires:Object.freeze(['C13-01'])})
]);
export function validatePath(path, available) {
  const ids = new Set(available);
  const entries = new Map();
  for (const node of path) {
    if (!ids.has(node.id) || entries.has(node.id) || !Array.isArray(node.requires)) throw new Error('Invalid or duplicate lesson: '+node.id);
    if (new Set(node.requires).size !== node.requires.length) throw new Error('Duplicate prerequisite: '+node.id);
    entries.set(node.id,node.requires);
  }
  if (entries.size !== ids.size) throw new Error('Missing lesson in path');
  const visited = new Set(), visiting = new Set();
  function visit(id) {
    if (visiting.has(id)) throw new Error('Prerequisite cycle: '+id);
    if (visited.has(id)) return;
    if (!entries.has(id)) throw new Error('Unknown prerequisite: '+id);
    visiting.add(id);
    for (const required of entries.get(id)) visit(required);
    visiting.delete(id); visited.add(id);
  }
  for (const id of entries.keys()) visit(id);
  return true;
}
validatePath(starterPath,lessons.map(l=>l.id));
export function learningPlan(completed, path=starterPath) {
  const done = new Set(completed);
  return path.map(node=>({id:node.id,complete:done.has(node.id),missing:node.requires.filter(id=>!done.has(id))}));
}
export function nextLesson(completed,path=starterPath) {
  return learningPlan(completed,path).find(node=>!node.complete && node.missing.length===0)?.id ?? null;
}
