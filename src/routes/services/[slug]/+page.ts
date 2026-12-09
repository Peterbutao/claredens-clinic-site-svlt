import { error } from '@sveltejs/kit';
import { getServiceBySlug, ALL_SERVICES } from '$lib/services';
import type { PageLoad } from './$types';

export const prerender = true;

export async function entries() {
	return ALL_SERVICES.map((s) => ({ slug: s.slug }));
}

export const load: PageLoad = ({ params }) => {
	const service = getServiceBySlug(params.slug);
	if (!service) throw error(404, `Service "${params.slug}" not found`);
	const related = ALL_SERVICES.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 4);
	return { service, related };
};
