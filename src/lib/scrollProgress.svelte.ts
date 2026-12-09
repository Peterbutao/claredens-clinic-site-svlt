/**
 * Svelte 5 rune-based scroll progress.
 * Usage:
 *   const { ref, progress } = createScrollProgress();
 *   <section bind:this={ref}> ... {progress} ...
 */
export function createScrollProgress<T extends HTMLElement = HTMLDivElement>() {
	let el: T | null = $state(null);
	let progress = $state(0);

	$effect(() => {
		const target = el;
		if (!target) return;

		let frame = 0;

		const measure = () => {
			frame = 0;
			const rect = target.getBoundingClientRect();
			const vh = window.innerHeight || 1;
			const total = rect.height + vh;
			const p = (vh - rect.top) / total;
			progress = Math.min(1, Math.max(0, p));
		};

		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(measure);
		};

		measure();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (frame) cancelAnimationFrame(frame);
		};
	});

	return {
		get ref() {
			return el;
		},
		set ref(value: T | null) {
			el = value;
		},
		get progress() {
			return progress;
		}
	};
}
