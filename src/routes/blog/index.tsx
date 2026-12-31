import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="relative mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-8 sm:px-6 sm:py-10">
			<h1 className="text-4xl font-semibold tracking-tight">Blog</h1>
		</div>
	);
}
