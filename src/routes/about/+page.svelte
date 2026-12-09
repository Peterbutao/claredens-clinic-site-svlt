<script lang="ts">
	import Reveal from '$lib/components/Reveal.svelte';
	import Carousel from '$lib/components/Carousel.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const WHATSAPP_URL =
		'https://wa.me/260951596339?text=Hello%20Claradens%20Clinic%2C%20I%20would%20like%20to%20book%20a%20visit.';

	const VALUES: [string, string][] = [
		['Integrity and respect', 'Honesty, transparency and accountability — respecting the dignity, privacy and rights of every individual.'],
		['Teamwork', 'A cohesive, supportive team leveraging diverse skills through collaboration and mutual learning.'],
		['Professional excellence', 'The best quality of care, using the latest technology and evidence-based practices.'],
		['Customer centric', "Patients' needs at the realm of our care and decision making."],
		['Social responsibility', 'Social and charitable initiatives promoting community health, education and empowerment.'],
		['Community outreach', 'Accessible healthcare for rural and underserved areas, health camps and awareness programmes.']
	];

	const BOARD: [string, string][] = [
		['Dr. Chilungamika Nyendwa', 'Board Chair'],
		['James Robbie Phiri', 'Company Director'],
		['Alexey Kudlanov', 'Company Director'],
		['Counsel Milton Mulenga', 'Company Secretary (Legal)'],
		['Dr. Theodora Kabali Miti', 'Medical Officer, Non Executive Director (Technical)'],
		['Dr. Mazyanga Mazaba Liwewe, PhD', 'Non Executive Director (Policy)'],
		['Dr. Paul Mulenga', 'Non Executive Director (General Practice)'],
		['Lombe Lumbwe Kabwe', 'Non Executive Director (Finance)']
	];

	const ABOUT_IMAGES = [
		{ src: '/ABOUT/abt.png', alt: 'Claradens clinic — modern consultation room' },
		{ src: '/ABOUT/abt1.jpg', alt: 'Claradens clinical team at work' },
		{ src: '/ABOUT/abt2.jpg', alt: 'Claradens patient care environment' }
	];
</script>

<svelte:head>
	<title>About — Claradens Clinic</title>
	<meta name="description" content="About Claradens Clinic: our story, core values and board governance. Inspired by Clara, serving Lusaka with integrity and excellence." />
</svelte:head>

<main class="bg-background overflow-x-hidden max-w-full">

	<!-- About hero -->
	<section class="relative overflow-hidden pt-36 pb-16">
		<div class="mx-auto grid w-full max-w-6xl min-w-0 gap-14 overflow-hidden px-6 lg:grid-cols-2 lg:items-center">
			<div>
				
				<Reveal delay={60}>
					<h1 class="mt-6 text-5xl font-extrabold text-ink sm:text-6xl">
						CLARADENS CLINIC
						<span class="text-wide-caps mt-2 block text-3xl font-light text-muted-foreground sm:text-4xl">
							About Our Clinic
						</span>
					</h1>
				</Reveal>
				<Reveal delay={120}>
					<p class="mt-8 text-muted-foreground">
						Claradens Clinic is poised to be a leading provider of general medical services in Lusaka, Zambia. Our team of highly qualified doctors, nurses and staff is dedicated to the highest standards of integrity, professionalism and customer satisfaction.
					</p>
				</Reveal>
				<Reveal delay={180}>
					<p class="mt-5 text-muted-foreground">
						The clinic is a tribute to the founder's late mother, Clara — a name derived from the Latin for "bright" — who brought people together with her warm smile. Guided by Rotary's ethos of "Service Above Self", we honour her legacy one patient at a time.
					</p>
				</Reveal>
			</div>

			<div class="relative min-w-0">
				<Reveal>
					<Carousel images={ABOUT_IMAGES} autoplayInterval={4200} ariaLabel="About Claradens slideshow" />
				</Reveal>
			</div>
		</div>
	</section>

	<!-- Values -->
	<section id="values" class="py-28 overflow-hidden">
		<div class="mx-auto w-full max-w-6xl min-w-0 px-6">
			<Reveal>
				
				<h2 class="mt-6 text-5xl font-extrabold text-ink sm:text-6xl">
					CORE
					<span class="text-wide-caps mt-2 block text-2xl font-light text-muted-foreground sm:text-3xl">
						values &amp; goals
					</span>
				</h2>
				<p class="mt-4 max-w-2xl text-muted-foreground">The principles that guide every decision, every treatment and every patient we care for.</p>
			</Reveal>
			<div class="mt-14 grid gap-6 md:grid-cols-3">
				{#each VALUES as [title, note], i}
					<Reveal delay={i * 90}>
						<div class="glass-panel h-full p-8">
							<div class="font-display text-xl font-bold text-ink">{title}</div>
							<p class="mt-3 text-base leading-relaxed text-muted-foreground">{note}</p>
						</div>
					</Reveal>
				{/each}
			</div>
		</div>
	</section>

	<!-- Leadership -->
	<section id="leadership" class="py-28 overflow-hidden">
		<div class="mx-auto w-full max-w-6xl min-w-0 px-6">
			<Reveal>
				
				<h2 class="mt-6 text-5xl font-extrabold text-ink sm:text-6xl">Governance</h2>
				<p class="text-wide-caps mt-3 text-xs text-muted-foreground">board of directors</p>
				<p class="mt-4 max-w-2xl text-muted-foreground">Experienced leadership ensuring clinical excellence, strong governance and community impact.</p>
			</Reveal>
			<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each BOARD as [name, role], i}
					<Reveal delay={i * 70}>
						<div class="h-full border border-border bg-card p-6">
							<div class="sheen mb-5 h-20"></div>
							<div class="font-display text-lg font-bold text-ink">{name}</div>
							<div class="mt-2 text-sm leading-relaxed text-muted-foreground">{role}</div>
						</div>
					</Reveal>
				{/each}
			</div>
		</div>
	</section>

	<Footer />
</main>
