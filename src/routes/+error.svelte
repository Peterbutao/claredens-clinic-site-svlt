<script lang="ts">
	import { page } from '$app/stores';
</script>

<div class="flex min-h-screen items-center justify-center bg-background px-4">
	<div class="max-w-md text-center">
		<h1 class="text-7xl font-bold text-foreground">
			{$page.status}
		</h1>
		<h2 class="mt-4 text-xl font-semibold text-foreground">
			{$page.error?.message ?? 'Something went wrong'}
		</h2>
		<p class="mt-2 text-sm text-muted-foreground">
			Something went wrong on our end. You can try refreshing or head back home.
		</p>
		<div class="mt-6 flex flex-wrap justify-center gap-2">
			<a
				href="/"
				class="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
			>
				Go home
			</a>
		</div>
	</div>
</div>
