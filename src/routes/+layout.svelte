<script lang="ts">
	import '../app.css';
	let { children } = $props();

	const WHATSAPP_URL =
		'https://wa.me/260951596339?text=Hello%20Claradens%20Clinic%2C%20I%20would%20like%20to%20book%20a%20visit.';

	const NAV = [
		{ label: 'About', href: '/about' },
		{ label: 'Services', href: '/services' },
		{ label: 'Difference', href: '/#difference' },
		{ label: 'Values', href: '/about#values' },
		{ label: 'Leadership', href: '/about#leadership' },
		{ label: 'Contact', href: WHATSAPP_URL }
	];

	let mobileOpen = $state(false);
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>Claradens Clinic — Lusaka, Zambia</title>
	<meta name="description" content="Claradens Clinic in Jesmondine, Lusaka: general consultations, child health, antenatal, chronic care, minor procedures and on-site medical lab. Insurance and corporate partners welcome." />
	<meta property="og:title" content="Claradens Clinic — Lusaka, Zambia" />
	<meta property="og:description" content="Excellence in general medical care in a professional, calming environment. Outpatient services and an on-site medical lab in Lusaka." />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<header class="fixed inset-x-0 top-0 z-50 px-4 pt-4">
	<div class="glass-panel mx-auto flex max-w-6xl max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full px-4 py-3 sm:gap-6 sm:px-6">
		<a href="/" class="flex min-w-0 shrink items-center gap-3">
			<img
				src="/logo.png"
				alt="Claradens Clinic — Lusaka, Zambia"
				width={270}
				height={66}
				class="h-12 w-auto max-w-[42vw] shrink object-contain sm:h-[60px] sm:max-w-none"
			/>
		</a>
		<nav class="ml-auto hidden items-center gap-7 md:flex" aria-label="Primary">
			{#each NAV as item}
				<a
					href={item.href}
					target={item.href.startsWith('http') ? '_blank' : undefined}
					rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
					class="text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					{item.label}
				</a>
			{/each}
		</nav>
		<div class="ml-auto flex items-center gap-2 md:ml-0">
			<a
				href={WHATSAPP_URL}
				target="_blank"
				rel="noopener noreferrer"
				class="shrink-0 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:px-5"
			>
				Book visit
			</a>
			<button
				type="button"
				aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={mobileOpen}
				aria-controls="mobile-nav"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="inline-flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 border border-border bg-background md:hidden"
			>
				<span class="block h-0.5 w-5 bg-foreground transition-all {mobileOpen ? 'translate-y-2 rotate-45' : ''}"></span>
				<span class="block h-0.5 w-5 bg-foreground transition-opacity {mobileOpen ? 'opacity-0' : 'opacity-100'}"></span>
				<span class="block h-0.5 w-5 bg-foreground transition-all {mobileOpen ? '-translate-y-2 -rotate-45' : ''}"></span>
			</button>
		</div>
	</div>
	{#if mobileOpen}
		<div class="mx-auto mt-2 max-w-6xl max-w-[calc(100vw-2rem)] md:hidden">
			<nav id="mobile-nav" class="glass-panel flex flex-col gap-1 p-4" aria-label="Mobile navigation">
				{#each NAV as item}
					<a
						href={item.href}
						target={item.href.startsWith('http') ? '_blank' : undefined}
						rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
						onclick={() => (mobileOpen = false)}
						class="px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/60 hover:text-primary"
					>
						{item.label}
					</a>
				{/each}
				<a
					href={WHATSAPP_URL}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => (mobileOpen = false)}
					class="mt-2 inline-flex items-center justify-center bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
				>
					Book visit — WhatsApp
				</a>
			</nav>
		</div>
	{/if}
</header>

{@render children()}
