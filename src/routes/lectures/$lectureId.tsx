import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Languages, MapPin } from "lucide-react";
import { Button } from "#/components/ui/button";
import { Separator } from "#/components/ui/separator";
import { getLectureById } from "#/server/lectures.functions";

export const Route = createFileRoute("/lectures/$lectureId")({
	loader: async ({ params: { lectureId } }) => {
		const id = Number(lectureId);
		if (!Number.isInteger(id) || id <= 0) {
			return { lecture: null };
		}
		return { lecture: await getLectureById({ data: { id } }) };
	},
	head: ({ loaderData }) => ({
		meta: [
			{
				title: loaderData?.lecture
					? `${loaderData.lecture.title} | Beinsa.de`
					: "Vortrag nicht gefunden | Beinsa.de",
			},
		],
	}),
	component: RouteComponent,
});

function splitIntoParagraphs(content: string): string[] {
	const normalized = content.replace(/\r\n?/g, "\n").trim();
	if (!normalized) {
		return [];
	}

	// Stored transcripts have no newlines: paragraph breaks appear as runs of
	// two or more spaces. Also support blank-line and single-newline separated text.
	const blocks = normalized
		.split(/\n[ \t]*\n+/)
		.flatMap((block) => block.split(/ {2,}/))
		.map((block) => block.replace(/\n+/g, " ").trim())
		.filter(Boolean);

	if (blocks.length === 1 && normalized.includes("\n")) {
		return normalized
			.split(/\n+/)
			.map((block) => block.trim())
			.filter(Boolean);
	}

	return blocks;
}

function toParagraphItems(paragraphs: string[]) {
	const counts = new Map<string, number>();
	return paragraphs.map((text) => {
		const occurrence = counts.get(text) ?? 0;
		counts.set(text, occurrence + 1);
		return { key: `${occurrence}:${text.slice(0, 80)}`, text };
	});
}

function RouteComponent() {
	const { lecture } = Route.useLoaderData();

	if (!lecture) {
		return (
			<div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-20 text-center sm:px-6">
				<h1 className="font-heading text-3xl font-semibold tracking-tight">
					Vortrag nicht gefunden
				</h1>
				<p className="text-muted-foreground">
					Dieser Vortrag existiert nicht oder wurde entfernt.
				</p>
				<Link to="/lectures">
					<Button variant="outline">Zurück zu den Vorträgen</Button>
				</Link>
			</div>
		);
	}

	const paragraphs = toParagraphItems(splitIntoParagraphs(lecture.content));

	return (
		<article className="relative mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
			<div className="mx-auto max-w-3xl text-left">
				<Link
					to="/lectures"
					className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<ArrowLeft className="size-4" />
					Zurück zu den Vorträgen
				</Link>

				<header className="mt-8 flex flex-col gap-5">
					<span className="w-fit rounded bg-primary/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-primary">
						{lecture.category}
					</span>
					<h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
						{lecture.title}
					</h1>
					<dl className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
						<div className="flex items-center gap-1.5">
							<Calendar className="size-4 shrink-0" />
							<dt className="sr-only">Datum</dt>
							<dd>{lecture.date}</dd>
						</div>
						<div className="flex items-center gap-1.5">
							<MapPin className="size-4 shrink-0" />
							<dt className="sr-only">Ort</dt>
							<dd>{lecture.location}</dd>
						</div>
						<div className="flex items-center gap-1.5">
							<Languages className="size-4 shrink-0" />
							<dt className="sr-only">Übersetzung</dt>
							<dd>Übersetzt von {lecture.translator}</dd>
						</div>
					</dl>
				</header>

				<Separator className="my-10" />

				<section
					aria-label="Vortragstext"
					className="space-y-6 text-[17px] leading-[1.85] tracking-[-0.005em] text-pretty text-foreground/90 sm:text-lg"
				>
					{paragraphs.map(({ key, text }) => (
						<p key={key} className="block">
							{text}
						</p>
					))}
				</section>
			</div>
		</article>
	);
}
