import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CreateLectureForm } from "#/components/CreateLectureForm";

export const Route = createFileRoute("/lectures/new")({
	head: () => ({
		meta: [{ title: "Neuer Vortrag | Beinsa.de" }],
	}),
	component: CreateLectureComponent,
});

function CreateLectureComponent() {
	return (
		<div className="relative mx-auto max-w-4xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
			<Link
				to="/lectures"
				className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
			>
				<ArrowLeft className="size-4" />
				Zurück zu den Vorträgen
			</Link>

			<h1 className="font-heading mt-8 mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
				Neuen Vortrag erstellen
			</h1>

			<CreateLectureForm />
		</div>
	);
}
