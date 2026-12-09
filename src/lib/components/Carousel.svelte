<script lang="ts">
	import emblaCarouselSvelte from 'embla-carousel-svelte';
	import type { EmblaCarouselType } from 'embla-carousel';

	type Image = { src: string; alt: string };

	let {
		images,
		autoplayInterval = 3800,
		loop = true,
		ariaLabel = 'Image carousel'
	}: {
		images: Image[];
		autoplayInterval?: number;
		loop?: boolean;
		ariaLabel?: string;
	} = $props();

	let emblaApi = $state<EmblaCarouselType | undefined>(undefined);
	let selectedIndex = $state(0);
	let scrollSnaps = $state<number[]>([]);

	let isHovering = $state(false);
	let timer: ReturnType<typeof setInterval> | undefined = undefined;

function onInit(event: CustomEvent<EmblaCarouselType>) {
		emblaApi = event.detail;
		// Limit snap points to show only a partial preview (e.g., 2-3 snap points)
		scrollSnaps = emblaApi.scrollSnapList({
			snapList: 3,
			loop,
			align: 'start',
			skipSnaps: false,
			dragFree: false,
			containScroll: 'trimSnaps'
		});
		selectedIndex = emblaApi.selectedScrollSnap();
		emblaApi.on('select', onSelect);
		emblaApi.on('reInit', onSelect);
	}

	function onSelect() {
		if (!emblaApi) return;
		selectedIndex = emblaApi.selectedScrollSnap();
		// Update scrollSnaps with limited snap points on reInit
		scrollSnaps = emblaApi.scrollSnapList({
			snapList: 3,
			loop,
			align: 'start',
			skipSnaps: false,
			dragFree: false,
			containScroll: 'trimSnaps'
		});
	}

	function scrollPrev() {
		emblaApi?.scrollPrev();
	}
	function scrollNext() {
		emblaApi?.scrollNext();
	}
	function scrollTo(index: number) {
		emblaApi?.scrollTo(index);
	}

	function startAutoplay() {
		stopAutoplay();
		if (!autoplayInterval || images.length <= 1) return;
		timer = setInterval(() => {
			if (isHovering || !emblaApi) return;
			// respect prefers-reduced-motion
			emblaApi.scrollNext();
		}, autoplayInterval);
	}

	function stopAutoplay() {
		if (timer) clearInterval(timer);
		timer = undefined;
	}

	$effect(() => {
		// restart autoplay when api or interval changes
		if (emblaApi) {
			startAutoplay();
		}
		return () => stopAutoplay();
	});

	// handle visibility / reduced motion
	$effect(() => {
		const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (mql.matches) stopAutoplay();
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			scrollPrev();
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			scrollNext();
		}
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
	class="carousel-root group relative overflow-hidden bg-card shadow-[var(--shadow-glass)]"
	role="region"
	aria-roledescription="carousel"
	aria-label={ariaLabel}
	aria-live="polite"
	onmouseenter={() => (isHovering = true)}
	onmouseleave={() => (isHovering = false)}
	onfocusin={() => (isHovering = true)}
	onfocusout={() => (isHovering = false)}
	onkeydown={onKeydown}
	tabindex="0"
>
	<!-- Embla viewport -->
	<div
		class="embla overflow-hidden"
		use:emblaCarouselSvelte={{
			options: {
				loop,
				align: 'start',
				skipSnaps: false,
				dragFree: false,
				containScroll: 'trimSnaps'
			},
			plugins: []
		}}
		onemblaInit={onInit}
	>
		<div class="embla__container flex touch-pan-y">
			{#each images as img, i (img.src)}
				<div class="embla__slide min-w-0 flex-[0_0_100%] relative">
					<img
						src={img.src}
						alt={img.alt}
						width={1408}
						height={912}
						loading={i === 0 ? 'eager' : 'lazy'}
						decoding="async"
						class="h-[24rem] w-full object-cover sm:h-[34rem]"
						draggable="false"
					/>
					<!-- subtle glass sheen overlay at bottom for dots legibility -->
					<div
						class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 via-black/10 to-transparent"
					></div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Prev / Next -->
	{#if images.length > 1}
		<button
			type="button"
			aria-label="Previous slide"
			onclick={scrollPrev}
			class="absolute left-3 top-1/2 -translate-y-1/2 hidden h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur border border-white/60 text-ink shadow-lg transition hover:bg-white hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
		>
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="m15 18-6-6 6-6" />
			</svg>
		</button>
		<button
			type="button"
			aria-label="Next slide"
			onclick={scrollNext}
			class="absolute right-3 top-1/2 -translate-y-1/2 hidden h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur border border-white/60 text-ink shadow-lg transition hover:bg-white hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
		>
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="m9 18 6-6-6-6" />
			</svg>
		</button>
	{/if}

	<!-- Dots -->
	{#if images.length > 1}
		<div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
			{#each scrollSnaps.length ? scrollSnaps : images as _, idx}
				<button
					type="button"
					aria-label="Go to slide {idx + 1}"
					aria-current={selectedIndex === idx}
					onclick={() => scrollTo(idx)}
					class="h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 {selectedIndex === idx
						? 'w-8 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.25)]'
						: 'w-2.5 bg-white/60 hover:bg-white/90'}"
				></button>
			{/each}
		</div>
	{/if}

	<!-- progress bar autoplay — restarts on slide change -->
	{#if autoplayInterval && images.length > 1}
		<div class="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
			{#key selectedIndex}
				<div
					class="h-full bg-white"
					style="width: 100%; animation: carousel-progress {autoplayInterval}ms linear forwards; animation-play-state: {isHovering
						? 'paused'
						: 'running'}"
				></div>
			{/key}
		</div>
	{/if}
</div>

<style>
	@keyframes carousel-progress {
		from {
			transform: scaleX(0);
			transform-origin: left;
		}
		to {
			transform: scaleX(1);
			transform-origin: left;
		}
	}
	/* restart animation on slide change via key trick - we rely on infinite linear */
	.embla__container {
		will-change: transform;
	}
</style>
