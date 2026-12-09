<script lang="ts">
	import Reveal from '$lib/components/Reveal.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	let service = $derived(data.service);
	let related = $derived(data.related);

	const WHATSAPP_URL =
		'https://wa.me/260951596339?text=Hello%20Claradens%20Clinic%2C%20I%20would%20like%20to%20book%20a%20visit.';

	let categoryLabel = $derived(service.category === 'clinic' ? 'Clinic service' : 'Medical lab');
</script>

<svelte:head>
	<title>{service.name} — Claradens Clinic</title>
	<meta name="description" content="{service.desc}" />
</svelte:head>

<main class="bg-background overflow-x-hidden max-w-full">

	<!-- Hero -->
	<section class="relative overflow-hidden pt-28 pb-10">
		<div class="pointer-events-none absolute -top-40 right-[-10%] h-[min(30rem,80vw)] w-[min(30rem,80vw)] rounded-full sheen blur-3xl opacity-50"></div>
		<div class="relative mx-auto w-full max-w-6xl px-6">
			<Reveal>
				<a href="/#services" class="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">← Back to services</a>
				<div class="mt-4 flex flex-wrap items-center gap-3">
					<span class="text-wide-caps inline-block border border-border px-3 py-1.5 text-xs text-muted-foreground capitalize">{categoryLabel}</span>
					<span class="text-xs text-muted-foreground">Lusaka, Zambia · HPCZ Licensed</span>
				</div>
				<h1 class="mt-4 text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl">
					{service.name}
				</h1>
				<p class="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
					{service.desc}
				</p>
			</Reveal>
		</div>
	</section>

	<!-- Main image + detail -->
	<section class="pb-10">
		<div class="mx-auto grid w-full max-w-6xl gap-8 px-6 lg:grid-cols-[1.35fr_0.9fr]">
			<Reveal>
				<div class="overflow-hidden bg-card">
					<img src={service.image} alt={service.name} width={1200} height={800} class="h-[22rem] w-full object-cover sm:h-[28rem]" loading="eager" />
					<div class="grid grid-cols-2 gap-2 p-2">
						{#each service.gallery as g, i}
							<img src={g} alt="{service.name} detail {i+1}" width={600} height={400} class="h-40 w-full object-cover sm:h-48" loading="lazy" />
						{/each}
					</div>
				</div>
			</Reveal>

			<div class="min-w-0">
				<Reveal delay={100}>
					<div class="glass-panel p-6 sm:p-7">
						<h2 class="font-display text-xl font-bold text-ink">About this service</h2>
						<p class="mt-3 text-base leading-relaxed text-muted-foreground">
							{service.detail}
						</p>
						<div class="mt-6">
							<h3 class="text-sm font-semibold text-ink">What to expect</h3>
							<ol class="mt-2 space-y-2">
								{#each service.procedure as step, i}
									<li class="flex gap-3 text-sm leading-relaxed text-muted-foreground">
										<span class="flex h-6 w-6 shrink-0 items-center justify-center bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
										<span>{step}</span>
									</li>
								{/each}
							</ol>
						</div>
						<div class="mt-6">
							<h3 class="text-sm font-semibold text-ink">Highlights</h3>
							<ul class="mt-2 space-y-2">
								{#each service.highlights as h}
									<li class="flex gap-2 text-sm leading-relaxed text-muted-foreground">
										<span class="text-primary mt-0.5">✓</span>
										<span>{h}</span>
									</li>
								{/each}
							</ul>
						</div>
						<div class="mt-7 flex flex-wrap gap-3">
							<a
								href={WHATSAPP_URL}
								target="_blank"
								rel="noopener noreferrer"
								class="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glass)] transition hover:-translate-y-0.5"
								>Book this service</a
							>
							<a href="/#services" class="border border-border bg-background px-6 py-3 text-sm font-medium transition hover:border-primary/30">View all services</a>
						</div>
					</div>
				</Reveal>

				<Reveal delay={160}>
					<div class="mt-6 border border-border bg-card p-6">
						<h3 class="font-display text-base font-bold text-ink">Need advice?</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">Not sure if this is right for you? Talk to our team at Jesmondine, near Mika Lodge. Insurance & corporate partners welcome.</p>
						<div class="mt-4 space-y-1 text-sm text-muted-foreground">
							<a href="tel:+260951596339" class="block hover:text-foreground">+260 951596339</a>
							<a href="mailto:info@claradens.com" class="block hover:text-foreground">info@claradens.com</a>
							<span class="block">20 First Street, Mupapa, Jesmondine, Lusaka</span>
						</div>
					</div>
				</Reveal>
			</div>
		</div>
	</section>

	<!-- Related -->
	{#if related.length}
		<section class="pb-20">
			<div class="mx-auto w-full max-w-6xl px-6">
				<Reveal>
					<h2 class="text-2xl font-extrabold text-ink">Related {service.category === 'clinic' ? 'treatments' : 'lab services'}</h2>
				</Reveal>
				<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{#each related as r}
						<a href="/services/{r.slug}" class="group border border-border bg-white/60 p-4 transition hover:bg-white/90 hover:shadow-sm hover:border-primary/15">
							<img src={r.image} alt={r.name} width={400} height={260} class="h-28 w-full object-cover" loading="lazy" />
							<div class="mt-3 font-display text-sm font-semibold text-ink group-hover:text-primary">{r.name}</div>
							<div class="mt-1 line-clamp-2 text-sm text-muted-foreground">{r.desc}</div>
							<span class="mt-2 inline-flex text-sm font-medium text-primary">Read more →</span>
						</a>
					{/each}
				</div>
			</div>
		</section>
	{/if}

	<Footer />
</main>
