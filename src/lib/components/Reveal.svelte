<script lang="ts">
	import { onMount } from 'svelte';
	import { cn } from '$lib/utils';

	let {
		children,
		class: className = '',
		delay = 0
	}: {
		children: import('svelte').Snippet;
		class?: string;
		delay?: number;
	} = $props();

	let visible = $state(false);
	let el: HTMLDivElement | undefined = $state(undefined);

	onMount(() => {
		if (!el) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						visible = true;
						observer.disconnect();
					}
				}
			},
			{ threshold: 0.15 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<div
	bind:this={el}
	class={cn('reveal', visible && 'is-visible', className)}
	style:transition-delay="{delay}ms"
>
	{@render children()}
</div>
