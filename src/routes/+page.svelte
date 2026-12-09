<script lang="ts">
	import Reveal from '$lib/components/Reveal.svelte';
	import Carousel from '$lib/components/Carousel.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { createScrollProgress } from '$lib/scrollProgress.svelte';
	import { CLINIC, LAB } from '$lib/services';
	import heartImg from '@/assets/heart.png';
	import brainSpinalCord from '@/assets/brain.png';
	

	const WHATSAPP_URL =
		'https://wa.me/260951596339?text=Hello%20Claradens%20Clinic%2C%20I%20would%20like%20to%20book%20a%20visit.';

	const DIFFERENCE: [string, string, string][] = [
		['01', 'Patient-centricity', 'Care tailored to each individual\'s needs, with compassion and respect at every visit.'],
		['02', 'Patient autonomy', 'Clear, comprehensive information on every treatment option so you can choose confidently.'],
		['03', 'Effective delivery', 'Minimised wait times and optimised processes — smooth, hassle-free appointments.'],
		['04', 'Exceptional service', 'More than a clinic: a care family in a warm, welcoming atmosphere.'],
		['05', 'Quality care', 'Only proven treatments and quality medicines, for safe results and lasting health.']
	];



	const PARTNERS = [
		{ src: '/PARTNERS/partner-1.png', alt: 'Partner 1' },
		{ src: '/PARTNERS/partner-2.png', alt: 'Partner 2' },
		{ src: '/PARTNERS/partner-3.png', alt: 'Partner 3' },
		{ src: '/PARTNERS/partner-4.png', alt: 'Partner 4' },
		{ src: '/PARTNERS/partner-5.png', alt: 'Partner 5' },
		{ src: '/PARTNERS/partner-6.png', alt: 'Partner 6' }
	];

	const ABOUT_IMAGES = [
		{ src: '/ABOUT/abt.png', alt: 'Claradens clinic — modern consultation room' },
		{ src: '/ABOUT/abt1.jpg', alt: 'Claradens clinical team at work' },
		{ src: '/ABOUT/abt2.jpg', alt: 'Claradens patient care environment' }
	];

	// Scroll progress instances
	const hero = createScrollProgress<HTMLElement>();
	const about = createScrollProgress<HTMLElement>();
	const partners = createScrollProgress<HTMLElement>();
	const services = createScrollProgress<HTMLElement>();
	const difference = createScrollProgress<HTMLElement>();
	const contacts = createScrollProgress<HTMLElement>();

	// Active partner for sequential color animation — gray by default, one colored at a time
	let activePartner = $state(0);
	$effect(() => {
		if (typeof window === 'undefined') return;
		const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mql.matches) return;
		const id = setInterval(() => {
			activePartner = (activePartner + 1) % PARTNERS.length;
		}, 1400);
		return () => clearInterval(id);
	});

	let phone = $state('');
	function handleWhatsappRequest(e: SubmitEvent) {
		e.preventDefault();
		const msg = phone.trim()
			? `Hello Claradens Clinic, please call me back at ${phone.trim()}. I would like to book a visit.`
			: 'Hello Claradens Clinic, please call me back. I would like to book a visit.';
		window.open(`https://wa.me/260951596339?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
	}


</script>

<svelte:head>
	<title>Claradens Clinic — Lusaka, Zambia</title>
	<meta name="description" content="Claradens Clinic in Jesmondine, Lusaka: general consultations, child health, antenatal, chronic care, minor procedures and on-site medical lab. Insurance and corporate partners welcome." />
	<meta property="og:title" content="Claradens Clinic — Lusaka, Zambia" />
	<meta property="og:description" content="Excellence in general medical care in a professional, calming environment. Outpatient services and an on-site medical lab in Lusaka." />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main class="bg-background overflow-x-clip max-w-full">

	<!-- Hero -->
	<section
		id="top"
		bind:this={hero.ref}
		class="relative flex min-h-screen items-center overflow-x-clip pt-32 pb-20"
	>
		<div
			class="pointer-events-none absolute -top-40 right-[-10%] h-[min(45rem,120vw)] w-[min(45rem,120vw)] rounded-full sheen blur-3xl opacity-70"
			style:transform="translateY({Math.min(1, Math.max(0, (hero.progress - 0.5) * 2)) * 120}px)"
		></div>
		<div class="relative mx-auto grid w-full max-w-6xl min-w-0 items-center gap-10 px-6 lg:grid-cols-[1.05fr_1fr]">
			<div class="min-w-0 max-w-full">
				
				<Reveal delay={80}>
					<h1 class="mt-7 max-w-full break-words text-5xl leading-[0.92] font-extrabold text-ink sm:text-6xl lg:text-8xl">
						CLARADENS
						<br />
						<span class="text-wide-caps block max-w-full break-words text-2xl font-light text-muted-foreground sm:text-4xl lg:text-5xl">
							general clinic
						</span>
					</h1>
				</Reveal>
				<Reveal delay={160}>
					<p class="mt-5 max-w-md text-lg text-muted-foreground">
						We put the needs of our clients at the realm of our care.
						HPCZ Licensed general clinic · NHIMA compliant
					</p>
				</Reveal>
				<Reveal delay={240}>
					<div class="mt-5 flex flex-wrap items-center gap-2">
						<div class="text-sm text-muted-foreground">
							<!-- <div class="font-display text-2xl font-bold text-ink">HPCZ Licensed</div> -->
							<!-- HPCZ Licensed general clinic · NHIMA compliant -->
						</div>
						<a
							href={WHATSAPP_URL}
							target="_blank"
							rel="noopener noreferrer"
							class="w-full rounded-full bg-primary px-15 py-4 text-center font-semibold text-primary-foreground shadow-[var(--shadow-glass)] transition-transform hover:-translate-y-1 sm:w-auto"
						>
				
				        Book a consultation
						</a>
					</div>
				</Reveal>
			</div>

			<div class="relative order-first lg:order-last">
				{#if true}
					{@const p = Math.min(1, Math.max(0, (hero.progress - 0.5) * 2))}
					<div
						class="heart-glow-wrap relative isolate"
						style="transform: translateY({p * -70}px) rotate({p * -8}deg) scale({1 + p * 0.08}); transition: transform 0.15s linear;"
					>
						<div class="heart-glow" aria-hidden="true"></div>
						<div class="heart-ring heart-ring-1" aria-hidden="true"></div>
						<div class="heart-ring heart-ring-2" aria-hidden="true"></div>
						<img
							src={heartImg}
							alt="Glass heart model with warm glow"
							width={1200}
							height={1200}
							loading="eager"
							decoding="async"
							fetchpriority="high"
							class="heart-beat relative z-10 w-full drop-shadow-[0_40px_60px_rgba(185,122,80,0.25)]"
						/>
					</div>
				{/if}
			</div>
		</div>
		<div class="text-wide-caps absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
			claradens clinic
		</div>
	</section>

	<!-- About -->
	<section id="about" bind:this={about.ref} class="relative overflow-hidden py-28">
		<div class="mx-auto grid w-full max-w-6xl min-w-0 gap-14 overflow-hidden px-6 lg:grid-cols-2 lg:items-center">
			<div>
				
				<Reveal delay={60}>
					<h2 class="mt-6 text-5xl font-extrabold text-ink sm:text-6xl">
						CLARADENS CLINIC
						<span class="text-wide-caps mt-2 block text-3xl font-light text-muted-foreground sm:text-4xl">
							About Our Clinic
						</span>
					</h2>
				</Reveal>
				<Reveal delay={120}>
					<p class="mt-8 text-muted-foreground">
						Claradens Clinic is poised to be a leading provider of general medical services in
						Lusaka, Zambia. Our team of highly qualified doctors, nurses and staff is dedicated to the
						highest standards of integrity, professionalism and customer satisfaction.
					</p>
				</Reveal>
				<Reveal delay={180}>
					<p class="mt-5 text-muted-foreground">
						The clinic is a tribute to the founder's late mother, Clara — a name derived from
						the Latin for "bright" — who brought people together with her warm smile.
						Guided by Rotary's ethos of "Service Above Self", we honour her
						legacy one patient at a time.
					</p>
				</Reveal>
			
			</div>

			<div
				class="relative min-w-0"
				style="transform: translateY({(about.progress - 0.5) * 40}px)"
			>
				<Reveal>
					<Carousel images={ABOUT_IMAGES} autoplayInterval={4200} ariaLabel="About Claradens slideshow" />
				</Reveal>
			</div>
		</div>
	</section>

	<!-- Partners -->
	<section id="partners" bind:this={partners.ref} class="relative overflow-hidden pb-28" style="background-image: linear-gradient(to bottom, transparent 30%, white 100%), linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.45)), url('/ABOUT/abt3.jpg'); background-size: cover; background-position: center; background-repeat: no-repeat;">
		<!-- heart as soft background for partner logos -->
		<div
			class="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 flex w-[min(58rem,140vw)] max-w-none items-center justify-center select-none"
			aria-hidden="true"
			style="transform: translate(-50%, -50%) translateY({(0.5 - partners.progress) * 40}px)"
		>
			<div class="relative opacity-[0.13]">
				<img
					src={heartImg}
					alt=""
					width={1200}
					height={1200}
					loading="lazy"
					class="w-[min(20rem,100vw)] max-w-none object-contain opacity-[0.85] blur-[0.2px]"
				/>
			</div>
		</div>
		<div
			class="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[22rem] max-w-3xl -translate-y-1/2 rounded-[50%] sheen blur-3xl opacity-40"
		></div>
		<div class="relative mx-auto w-full max-w-6xl min-w-0 px-6">
			<Reveal delay={60}>
					<h2 class="mt-6 text-5xl font-extrabold text-white sm:text-6xl">
						OUR PARTNERS
						<span class="text-wide-caps mt-2 block text-3xl font-light text-white/90 sm:text-4xl">
							Trusted partners · insurers & corporates
						</span>
					</h2>
				</Reveal>
			<Reveal>				
				<div class="mt-3 flex flex-wrap items-baseline gap-3">	
					<p class="text-base leading-relaxed text-white/90">
						Proudly working with leading insurers and corporates to make quality healthcare accessible.
					</p>
				</div>
			</Reveal>

			<div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
				{#each PARTNERS as partner, i}
					{@const isActive = activePartner === i}
					<Reveal delay={i * 70}>
						<div
							class="glass-logo group relative isolate flex h-28 items-center justify-center overflow-hidden rounded-[1.75rem] p-5 transition-all duration-700 sm:h-32 {isActive
								? '-translate-y-1 shadow-[0_18px_44px_-18px_oklch(0.45_0.14_260_/_32%),inset_0_1px_0_oklch(1_0_0_/_28%)] bg-white/20 border-white/40'
								: 'shadow-none opacity-95 hover:-translate-y-1 hover:shadow-[0_18px_44px_-18px_oklch(0.45_0.14_260_/_20%),inset_0_1px_0_oklch(1_0_0_/_22%)]'}"
						>
							<!-- hairline edge -->
							<div
								class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
							></div>
							<!-- subtle sheen - no white fill -->
							<div
								class="pointer-events-none absolute inset-0 rounded-[inherit] sheen opacity-[0.04] mix-blend-overlay transition-opacity duration-700 {isActive
									? 'opacity-[0.1]'
									: 'group-hover:opacity-[0.08]'}"
							></div>
							<!-- diagonal shine sweep on hover - very subtle -->
							<div
								class="pointer-events-none absolute inset-0 -translate-x-full rounded-[inherit] opacity-0 transition duration-700 {isActive
									? 'translate-x-0 opacity-30'
									: 'group-hover:translate-x-0 group-hover:opacity-40'} glass-shine"
							></div>

							<img
								src={partner.src}
								alt={partner.alt}
								width={240}
								height={120}
								loading="lazy"
								class="relative z-10 max-h-11 w-auto max-w-full object-contain drop-shadow-[0_8px_16px_oklch(0.55_0.14_260_/_22%)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:max-h-12 {isActive
									? 'grayscale-0 opacity-100 saturate-100 scale-[1.06]'
									: 'grayscale opacity-60 saturate-0 contrast-110 group-hover:grayscale-0 group-hover:opacity-100 group-hover:saturate-100 group-hover:scale-[1.02]'}"
							/>
						</div>
					</Reveal>
				{/each}
			</div>

			<!-- subtle glass edge highlight -->
			<div class="pointer-events-none mt-10 hidden justify-center lg:flex">
				<div class="h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
			</div>
		</div>
	</section>

	<!-- Services -->
	<section id="services" bind:this={services.ref} class="relative overflow-hidden py-28">
		<div
			class="pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[30rem] max-w-4xl sheen rounded-[50%] blur-3xl opacity-60"
			style="transform: scale({0.8 + services.progress * 0.4})"
		></div>
		<div class="relative mx-auto w-full max-w-6xl min-w-0 px-6">
			<Reveal>
				
				<h2 class="mt-6 text-5xl font-extrabold text-ink sm:text-6xl">
					SERVICES OFFERED
					<span class="text-wide-caps mt-2 block text-3xl font-light text-muted-foreground sm:text-4xl">
						&amp; medical lab
					</span>
				</h2>
			</Reveal>
			<div
				class="relative mx-auto mt-10 max-w-2xl"
				style="transform: translateY({(0.5 - services.progress) * 90}px) rotate({(0.5 - services.progress) * 8}deg)"
			>
				<img
					src={brainSpinalCord}
					alt="Amber glass brain and spinal cord model"
					width={1200}
					height={1200}
					loading="lazy"
					class="services-image w-full"
				/>
			</div>
			<div class="mt-8 grid gap-6 lg:grid-cols-2">
				{#each [{ title: 'Clinic', items: CLINIC.slice(0, 6), total: CLINIC.length, note: `${CLINIC.length} outpatient services` }, { title: 'Medical lab', items: LAB.slice(0, 6), total: LAB.length, note: `${LAB.length} on-site tests & pharmacy` }] as group, gi}
					<Reveal delay={gi * 120}>
						<div class="glass-panel flex h-full flex-col p-6 sm:p-8">
							<div class="text-wide-caps text-xs text-primary">{group.title}</div>
							<p class="mt-1 text-sm text-muted-foreground">{group.note} — showing 6 of {group.total} · tap Read more for details.</p>
							<ul class="mt-6 space-y-3">
								{#each group.items as service, si (service.slug)}
									{@const num = String(si + 1).padStart(2, '0')}
									<li
										id="service-{service.slug}"
										class="group/service border border-border/60 bg-white/60 p-4 backdrop-blur-sm transition hover:bg-white/90 hover:shadow-sm hover:border-primary/15 sm:p-5"
									>
										<div class="flex items-start gap-3">
											<span
												class="mt-0.5 shrink-0 font-display text-sm font-bold leading-none text-primary"
												aria-hidden="true">{num}</span
											>
											<h3 class="font-display pr-2 text-[15px] font-semibold leading-tight text-ink">
												{service.name}
											</h3>
										</div>
										<p id="desc-{service.slug}" class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
											{service.desc}
										</p>
										<a
											href="/services/{service.slug}"
											class="mt-2.5 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
										>
											Read more
											<span aria-hidden="true" class="inline-block transition-transform group-hover/service:translate-x-0.5">→</span>
										</a>
									</li>
								{/each}
							</ul>
							<div class="mt-6 flex flex-wrap gap-3">
								<a
									href="/services#{group.title === 'Clinic' ? 'clinic' : 'lab'}"
									class="shake-btn inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glass)] transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
									aria-label="More {group.title.toLowerCase()} services — view all {group.total}"
								>
									More clinic services
									<span class="text-xs opacity-80">({group.total - 6} more →)</span>
								</a>
								<a
									href={WHATSAPP_URL}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex self-start border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/30 hover:text-primary"
								>
									Book visit →
								</a>
							</div>
						</div>
					</Reveal>
				{/each}
			</div>
		</div>
	</section>

	<!-- Difference -->
	<section id="difference" bind:this={difference.ref} class="py-28 overflow-hidden">
		<div class="mx-auto w-full max-w-6xl min-w-0 px-6">
			<Reveal>
				<h2 class="max-w-2xl text-5xl font-extrabold text-ink sm:text-6xl">
					How are we
					<span class="text-muted-foreground"> different?</span>
				</h2>
					<p class="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
					We also work closely with insurance companies and corporates to bring our healthcare to
					their members and employees.
				</p>
			</Reveal>
			<div class="relative mt-16">
				<div class="absolute top-0 left-[7px] hidden h-full w-px bg-border md:block"></div>
				<div
					class="absolute top-0 left-[7px] hidden w-px bg-primary md:block"
					style="height: {Math.min(100, difference.progress * 140)}%"
				></div>
				<div class="space-y-14 md:pl-16">
					{#each DIFFERENCE as [num, title, note], i}
						<Reveal delay={i * 80}>
							<div class="relative grid gap-3 md:grid-cols-[6rem_1fr]">
								<span class="absolute top-2 -left-16 hidden h-4 w-4 rounded-full border-2 border-primary bg-background md:block"></span>
								<span class="font-display text-3xl font-bold text-primary">{num}</span>
								<div>
									<h3 class="text-2xl font-bold text-ink">{title}</h3>
									<p class="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">{note}</p>
								</div>
							</div>
						</Reveal>
					{/each}
				</div>
			</div>
			<!-- Address + Map — under How are we different -->
			<div class="mt-16 grid gap-6 lg:grid-cols-[380px_1fr]">
				<Reveal>
					<div class="border border-border bg-white p-6 shadow-sm">
						<h3 class="font-display text-lg font-bold text-ink">Address</h3>
						<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
							20 Mupapa, Near Mika Lodge<br />
							Jesmondine, Lusaka, Zambia 10101
						</p>
						<a
							href="https://www.google.com/maps/search/?api=1&query=20+Mupapa+Jesmondine+Lusaka+Zambia+10101+Mika+Lodge"
							target="_blank"
							rel="noopener noreferrer"
							class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
						>
							Open in Google Maps →
						</a>

						<h3 class="mt-8 font-display text-base font-bold text-ink">Hours</h3>
						<div class="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
							<div>
								<div class="font-medium text-ink">Monday – Friday</div>
								<div>8:00 AM – 5:00 PM</div>
							</div>
							<div>
								<div class="font-medium text-ink">Saturday</div>
								<div>9:00 AM – 1:00 PM</div>
							</div>
							<div>
								<div class="font-medium text-ink">Sunday &amp; public holidays</div>
								<div>Closed</div>
							</div>
						</div>

						<h3 class="mt-8 font-display text-base font-bold text-ink">Phone &amp; email</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">Call us to book or ask about treatment — tap to dial on mobile.</p>
						<a href="tel:+260951596339" class="mt-3 flex items-center gap-2 text-sm font-semibold text-ink hover:text-primary">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.07 8.81 19.8 19.8 0 0 1 2 0.18 2 2 0 0 1 4 0h3a2 2 0 0 1 2 1.72c.12 1.08.37 2.15.73 3.18a2 2 0 0 1-.57 2.05l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.05-.57c.96.36 1.96.61 3 .73A2 2 0 0 1 22 14z" /></svg>
							+260 951596339
						</a>
						<a href="mailto:info@claradens.com" class="mt-2 block text-sm font-medium text-primary hover:underline">info@claradens.com</a>
						<a href="mailto:hello@claradensclinic.com" class="block text-sm text-muted-foreground hover:text-primary">hello@claradensclinic.com</a>
					</div>
				</Reveal>
				<Reveal delay={80}>
					<div class="overflow-hidden border border-border bg-card">
						<iframe
							title="Claradens Clinic — Mika Lodge, Jesmondine Lusaka map"
							src="https://www.openstreetmap.org/export/embed.html?bbox=28.287%2C-15.432%2C28.312%2C-15.415&layer=mapnik&marker=-15.4236%2C28.2993"
							width="100%"
							height="100%"
							loading="lazy"
							referrerpolicy="no-referrer-when-downgrade"
							class="h-[360px] w-full border-0 lg:h-[520px]"
							allowfullscreen
						></iframe>
						<div class="flex items-center justify-between border-t border-border bg-white px-3 py-2 text-xs text-muted-foreground">
							<span>Mika Lodge — plot no 106, central street, Jesmondine, Lusaka 10101</span>
							<a
								href="https://www.google.com/maps/search/?api=1&query=Mika+Lodge+Jesmondine+Lusaka"
								target="_blank"
								rel="noopener noreferrer"
								class="font-medium text-primary hover:underline"
								>Open →</a
							>
						</div>
					</div>
				</Reveal>
			</div>
		</div>
	</section>

	<!-- Contacts -->
	<section id="contacts" bind:this={contacts.ref} class="relative overflow-hidden py-28">
		<div class="mx-auto w-full max-w-6xl min-w-0 px-6">
			<div class="glass-panel relative overflow-hidden rounded-4xl px-6 py-16 sm:px-14">
				<img
					src={heartImg}
					alt=""
					aria-hidden="true"
					width={1200}
					height={1200}
					loading="lazy"
					class="pointer-events-none absolute -right-16 -bottom-24 w-[min(28rem,80vw)] max-w-full opacity-40"
					style="transform: translateY({(0.5 - contacts.progress) * 90}px)"
				/>
				<div class="relative max-w-xl">
					<h2 class="text-5xl font-extrabold text-ink">Let's work together</h2>
					<p class="mt-5 text-base leading-relaxed text-muted-foreground">
						Book an appointment, or talk to us about insurance and corporate health cover for your
						members and employees.
					</p>
					<form
						class="mt-10 flex flex-col gap-4 sm:flex-row"
						onsubmit={handleWhatsappRequest}
					>
						<input
							type="tel"
							required
							bind:value={phone}
							placeholder="+260 951596339"
							aria-label="Phone"
							class="flex-1 rounded-full border border-input bg-background px-6 py-4 outline-none focus:border-primary"
						/>
						<button
							type="submit"
							class="rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
						>
							Request a call
						</button>
					</form>
					<div class="mt-8 grid gap-2 text-base leading-relaxed text-muted-foreground">
						<span>20 First Street, Mupapa, Jesmondine, Lusaka (near Mika Lodge)</span>
						<a href="tel:+260951596339" class="hover:text-foreground">
							+260 951596339
						</a>
						<a href="mailto:info@claradens.com" class="hover:text-foreground">
							info@claradens.com
						</a>
						<span>Instagram &amp; Facebook: Claradens clinic</span>
					</div>
				</div>
			</div>
		</div>
	</section>

	<Footer />
</main>

<style>
	.services-image {
		-webkit-mask-image: linear-gradient(to bottom, #000 78%, transparent 100%);
		mask-image: linear-gradient(to bottom, #000 78%, transparent 100%);
	}

	@keyframes services-shake {
		0%,
		100% {
			transform: translateX(0);
		}
		15% {
			transform: translateX(-1.5px);
		}
		30% {
			transform: translateX(1.5px);
		}
		45% {
			transform: translateX(-1px);
		}
		60% {
			transform: translateX(1px);
		}
		75% {
			transform: translateX(0);
		}
	}
	@keyframes services-radiate {
		0% {
			box-shadow:
				0 0 0 0 rgba(185, 122, 80, 0.32),
				0 0 0 0 rgba(185, 122, 80, 0.18),
				0 4px 20px rgba(185, 122, 80, 0.14);
		}
		45% {
			box-shadow:
				0 0 0 18px rgba(185, 122, 80, 0.14),
				0 0 0 32px rgba(185, 122, 80, 0.07),
				0 4px 20px rgba(185, 122, 80, 0.12);
		}
		70% {
			box-shadow:
				0 0 0 28px rgba(185, 122, 80, 0),
				0 0 0 48px rgba(185, 122, 80, 0),
				0 4px 20px rgba(185, 122, 80, 0.08);
		}
		100% {
			box-shadow:
				0 0 0 0 rgba(185, 122, 80, 0),
				0 0 0 0 rgba(185, 122, 80, 0),
				0 4px 20px rgba(185, 122, 80, 0.12);
		}
	}
	:global(.shake-btn) {
		position: relative;
		isolation: isolate;
		animation:
			services-shake 1.6s ease-in-out infinite,
			services-radiate 2.4s ease-out infinite;
		transform-origin: center;
	}
	/* faint radiating ring via pseudo-element for larger parse effect */
	:global(.shake-btn)::after {
		content: '';
		position: absolute;
		inset: -4px;
		border: 1px solid rgba(185, 122, 80, 0.22);
		pointer-events: none;
		animation: services-ring 2.4s ease-out infinite;
	}
	@keyframes services-ring {
		0% {
			opacity: 0.5;
			transform: scale(0.96);
		}
		55% {
			opacity: 0.18;
			transform: scale(1.18);
		}
		100% {
			opacity: 0;
			transform: scale(1.32);
		}
	}
	/* Beating heart + faint primary glow radiating from behind */
	.heart-glow-wrap {
		isolation: isolate;
	}
	.heart-glow {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 72%;
		aspect-ratio: 1;
		translate: -50% -50%;
		border-radius: 9999px;
		background: radial-gradient(
			circle at 50% 50%,
			rgba(185, 122, 80, 0.38) 0%,
			rgba(185, 122, 80, 0.16) 38%,
			rgba(185, 122, 80, 0.06) 55%,
			transparent 70%
		);
		filter: blur(28px);
		z-index: 0;
		pointer-events: none;
		animation: heart-glow-pulse 1.8s ease-in-out infinite;
	}
	.heart-ring {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 58%;
		aspect-ratio: 1;
		translate: -50% -50%;
		border-radius: 9999px;
		border: 1px solid rgba(185, 122, 80, 0.28);
		z-index: 0;
		pointer-events: none;
		opacity: 0;
		animation: heart-radiate 2.6s ease-out infinite;
	}
	.heart-ring-2 {
		animation-delay: 1.3s;
	}
	.heart-beat {
		animation: heart-beat 1.8s ease-in-out infinite;
		transform-origin: 50% 50%;
		will-change: transform;
	}
	@keyframes heart-beat {
		0%,
		100% {
			transform: scale(1);
		}
		14% {
			transform: scale(1.07);
		}
		28% {
			transform: scale(1);
		}
		42% {
			transform: scale(1.11);
		}
		70% {
			transform: scale(1);
		}
	}
	@keyframes heart-glow-pulse {
		0%,
		100% {
			opacity: 0.55;
			transform: scale(0.96);
		}
		14% {
			opacity: 0.85;
			transform: scale(1.03);
		}
		28% {
			opacity: 0.6;
			transform: scale(0.98);
		}
		42% {
			opacity: 0.9;
			transform: scale(1.06);
		}
		70% {
			opacity: 0.6;
			transform: scale(0.99);
		}
	}
	@keyframes heart-radiate {
		0% {
			opacity: 0.45;
			transform: scale(0.6);
		}
		70% {
			opacity: 0.12;
			transform: scale(1.1);
		}
		100% {
			opacity: 0;
			transform: scale(1.28);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(.shake-btn),
		:global(.shake-btn)::after,
		.heart-beat,
		.heart-glow,
		.heart-ring {
			animation: none;
		}
		.heart-ring {
			opacity: 0;
		}
	}
</style>
