export interface QuoteCardProps {
	quote: string;
	author: string;
	source: string;
	topic?: string;
}

export function QuoteCard({ quote, author, source, topic }: QuoteCardProps) {
	return (
		<figure className="flex h-full flex-col justify-between gap-8 rounded-2xl border bg-card p-6 transition-colors duration-200 hover:border-primary/25">
			<div className="flex flex-col gap-4">
				{topic ? (
					<span className="font-mono text-[12px] text-primary font-medium tracking-widest text-muted-foreground uppercase">
						{topic}
					</span>
				) : null}
				<blockquote className="text-[15px] leading-[1.75] tracking-[-0.01em] text-pretty text-muted-foreground sm:text-base">
					{quote}
				</blockquote>
			</div>
			<figcaption className="flex items-center gap-1.5 text-xs text-muted-foreground">
				<span className="shrink-0 font-medium text-muted-foreground">
					{author}
				</span>
				<span aria-hidden="true" className="opacity-40">
					·
				</span>
				<span className="truncate ">{source}</span>
			</figcaption>
		</figure>
	);
}
