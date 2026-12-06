import { getStop } from '../data.js';

// The original tints the gallery by art era; we tint it by memory.
export function getEra(id) {
	const stop = getStop(id);
	return stop ? stop.title : 'landing-page';
}

export function getTone(id) {
	const stop = getStop(id);
	return stop ? `tone-${stop.tone}` : 'landing-page';
}
