import { createFileRoute, Link } from "@tanstack/react-router";
import { QuoteCard } from "#/components/QuoteCard";
import { Button } from "#/components/ui/button";

const quotes = [
	{
		id: "liebe-1",
		quote:
			"Die Wahrheit spricht mit den Sonnen. Die Weisheit spricht mit den Planeten. Und die Liebe ist so nachsichtig, dass sie sogar mit den kleinsten, unbedeutendsten Wesen spricht.",
		author: "Beinsa Douno",
		source: "Die Liebe",
		topic: "Liebe",
	},
	{
		id: "liebe-2",
		quote:
			"Die Wahrheit spricht mit den Sonnen. Die Weisheit spricht mit den Planeten. Und die Liebe ist so nachsichtig, dass sie sogar mit den kleinsten, unbedeutendsten Wesen spricht.",
		author: "Beinsa Douno",
		source: "Die Weisheit",
		topic: "Weisheit",
	},
	{
		id: "liebe-3",
		quote:
			"Die Wahrheit spricht mit den Sonnen. Die Weisheit spricht mit den Planeten. Und die Liebe ist so nachsichtig, dass sie sogar mit den kleinsten, unbedeutendsten Wesen spricht.",
		author: "Beinsa Douno",
		source: "Die Wahrheit",
		topic: "Wahrheit",
	},
];

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<>
			<section className="relative overflow-hidden border-b">
				<div className="bg-grid pointer-events-none absolute inset-0"></div>
				<div className="bg-grid pointer-events-none absolute inset-0"></div>
				<div className="relative mx-auto flex max-w-6xl flex-col items-center gap-7 px-4 pt-10 pb-16 text-center sm:px-6 sm:pt-14 sm:pb-20">
					<Link
						to="/lectures"
						className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
					>
						Regelmäßig neue Vorträge
					</Link>
					<h1 className="inline-block bg-linear-to-r from-foreground via-primary to-primary/70 bg-clip-text text-transparent max-w-4xl text-4xl font-semibold tracking-tighter text-balance sm:text-6xl">
						Beinsa Douno Bibliothek
					</h1>
					<p className="max-w-2xl text-balance text-muted-foreground sm:text-lg">
						Eine Biblithek mit Vorträgen von Beinsa Douno übersetzt ins Deutsche
					</p>

					<div className="flex flex-col gap-3 sm:flex-row">
						<Link to="/lectures">
							<Button className="px-6 py-5">Zu den Vorträgen</Button>
						</Link>
						<Link to="/blog">
							<Button className="px-6 py-5" variant="outline">
								Zum Blog
							</Button>
						</Link>
					</div>
				</div>
			</section>

			<section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
				<div className="grid gap-5 md:grid-cols-3">
					{quotes.map(({ id, ...item }) => (
						<QuoteCard key={id} {...item} />
					))}
				</div>
			</section>
			<section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
				<div className="relative overflow-hidden rounded-2xl border bg-card px-6 py-14 text-center">
					<div className="bg-glow pointer-events-none absolute inset-0"></div>
					<div className="relative flex flex-col items-center gap-5">
						<h2 className="max-w-xl text-3xl font-semibold tracking-tight text-balance">
							Über das Projekt
						</h2>
						<p className="text-muted-foreground">
							Im Laufe seiner fast 50-jährigen Tätigkeit hielt der Petar Danov
							über 4.000 Vorträge. Sie wurden stenografiert, entschlüsselt und
							anschließend gedruckt. Durch dieses Projekt möchten wir dem
							deutschen Leser eine Auswahl an deutschen Übersetzungen, die
							kontinuierlich erweitert wird, zugänglich machen.
						</p>
					</div>
				</div>
			</section>
		</>
	);
}
