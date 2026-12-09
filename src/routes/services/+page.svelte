<script lang="ts">
	import Reveal from '$lib/components/Reveal.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { CLINIC, LAB } from '$lib/services';

	const WHATSAPP_URL =
		'https://wa.me/260951596339?text=Hello%20Claradens%20Clinic%2C%20I%20would%20like%20to%20book%20a%20visit.';
</script>

<svelte:head>
	<title>Services — Claradens Clinic</title>
	<meta name="description" content="Claradens Clinic services in Lusaka: outpatient consultations, child health, antenatal, chronic care and on-site medical lab. Tap any service for details." />
</svelte:head>

<main class="bg-background overflow-x-hidden max-w-full">

	<section class="relative overflow-hidden pt-28 pb-8">
		<div class="pointer-events-none absolute -top-40 right-[-10%] h-[min(30rem,80vw)] w-[min(30rem,80vw)] rounded-full sheen blur-3xl opacity-50"></div>
		<div class="relative mx-auto w-full max-w-6xl px-6">
			<Reveal>
				
				<h1 class="mt-4 text-4xl font-extrabold leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
					SERVICES <span class="text-wide-caps mt-2 block text-2xl font-light text-muted-foreground sm:text-3xl">clinic & medical lab</span>
				</h1>
				<p class="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
					{CLINIC.length + LAB.length} services — {CLINIC.length} clinic services and {LAB.length} lab & pharmacy services, all at Jesmondine, Lusaka. Every card links to a detailed page with procedure steps and highlights.
				</p>
				<div class="mt-6 flex flex-wrap gap-3">
					<a href="#clinic" class="border border-border bg-background px-5 py-2.5 text-sm font-medium hover:border-primary/30">Clinic ({CLINIC.length}) ↓</a>
					<a href="#lab" class="border border-border bg-background px-5 py-2.5 text-sm font-medium hover:border-primary/30">Medical lab ({LAB.length}) ↓</a>
				</div>
			</Reveal>
		</div>
	</section>

	<section id="clinic" class="scroll-mt-28 py-10">
		<div class="mx-auto w-full max-w-6xl px-6">
			<Reveal>
				<div class="flex items-baseline gap-3">
					<h2 class="text-3xl font-extrabold text-ink sm:text-4xl">Clinic</h2>
					<span class="text-sm text-muted-foreground">{CLINIC.length} outpatient services</span>
				</div>
			</Reveal>
			<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each CLINIC as service, i}
					<Reveal delay={i * 25}>
						<a href="/services/{service.slug}" class="group flex h-full flex-col border border-border/60 bg-white/60 p-4 backdrop-blur-sm transition hover:bg-white/90 hover:shadow-sm hover:border-primary/15 sm:p-5">
							<img src={service.image} alt={service.name} width={480} height={300} class="h-36 w-full object-cover" loading="lazy" />
							<h3 class="mt-3 font-display text-[15px] font-semibold leading-tight text-ink group-hover:text-primary">{service.name}</h3>
							<p class="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
							<span class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">Read more <span class="transition-transform group-hover:translate-x-0.5">→</span></span>
						</a>
					</Reveal>
				{/each}
			</div>
		</div>
	</section>

	<section id="lab" class="scroll-mt-28 bg-muted/30 py-10">
		<div class="mx-auto w-full max-w-6xl px-6">
			<Reveal>
				<div class="flex items-baseline gap-3">
					<h2 class="text-3xl font-extrabold text-ink sm:text-4xl">Medical lab</h2>
					<span class="text-sm text-muted-foreground">{LAB.length} on-site tests & pharmacy</span>
				</div>
				<p class="mt-2 max-w-2xl text-sm text-muted-foreground">Our on-site lab and dispensary run essential tests and dispense quality medicines for faster diagnosis and treatment.</p>
			</Reveal>
			<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each LAB as service, i}
					<Reveal delay={i * 25}>
						<a href="/services/{service.slug}" class="group flex h-full flex-col border border-border/60 bg-white/80 p-4 backdrop-blur-sm transition hover:bg-white hover:shadow-sm hover:border-primary/15 sm:p-5">
							<img src={service.image} alt={service.name} width={480} height={300} class="h-36 w-full object-cover" loading="lazy" />
							<h3 class="mt-3 font-display text-[15px] font-semibold leading-tight text-ink group-hover:text-primary">{service.name}</h3>
							<p class="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
							<span class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">Read more <span class="transition-transform group-hover:translate-x-0.5">→</span></span>
						</a>
					</Reveal>
				{/each}
			</div>
		</div>
	</section>

	<section class="py-12">
		<div class="mx-auto w-full max-w-6xl px-6">
			<div class="glass-panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
				<div>
					<h2 class="font-display text-xl font-bold text-ink">Not sure which service you need?</h2>
					<p class="mt-1 text-sm text-muted-foreground">Book a consultation at Jesmondine — we’ll examine, advise and plan your care.</p>
				</div>
				<a
					href={WHATSAPP_URL}
					target="_blank"
					rel="noopener noreferrer"
					class="shrink-0 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground text-center">Book a consultation →</a
				>
			</div>
		</div>
	</section>

	<Footer />
</main>
