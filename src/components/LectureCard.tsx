import { Link } from "@tanstack/react-router";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent } from "#/components/ui/card";
import type { Lectures } from "#/db/schema";

interface LectureCardProps {
	lecture: Lectures;
}

// Explicit abbreviations for categories that differ from the generic rule
const categoryAbbreviations: Record<string, string> = {
	Sonntagsvorträge: "SV",
};

// Helper function to abbreviate category to 2 characters
function abbreviateCategory(category: string): string {
	const known = categoryAbbreviations[category.trim()];
	if (known) {
		return known;
	}

	const words = category.split(" ");
	if (words.length >= 2) {
		// Take first letter of first two words
		return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
	}
	// If single word, take first two letters
	return category.substring(0, 2).toUpperCase();
}

export function LectureCard({ lecture }: LectureCardProps) {
	const categoryAbbr = abbreviateCategory(lecture.category);

	return (
		<Link to="/lectures/$lectureId" params={{ lectureId: String(lecture.id) }}>
			<Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer">
				<CardContent className="pt-2">
					<div className="flex flex-col gap-2">
						<div className="flex items-start justify-between gap-2">
							<h3
								className="font-heading text-base font-medium leading-tight flex-1 min-w-0 truncate"
								title={lecture.title}
							>
								{lecture.title}
							</h3>
							<span className="text-xs font-bold uppercase bg-primary/10 text-primary px-2 py-1 rounded shrink-0">
								{categoryAbbr}
							</span>
						</div>

						<div className="flex items-center gap-4 text-sm text-muted-foreground">
							<div className="flex items-center gap-1.5">
								<Calendar className="h-3.5 w-3.5" />
								<span>{lecture.date}</span>
							</div>
							<div className="flex items-center gap-1.5">
								<MapPin className="h-3.5 w-3.5" />
								<span>{lecture.location}</span>
							</div>
						</div>
					</div>
				</CardContent>
			</Card>
		</Link>
	);
}
