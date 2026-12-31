import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { LectureCard } from "#/components/LectureCard";
import { LectureFilters } from "#/components/LectureFilters";
import { Button } from "#/components/ui/button";
import {
	DEFAULT_FILTERS,
	filterAndSortLectures,
	getLectureCategories,
	type LectureFilterState,
} from "#/lib/lecture-filters";
import { getLectures } from "#/server/lectures.functions";

export const Route = createFileRoute("/lectures/")({
	loader: async () => {
		const lectures = await getLectures();
		return { lectures };
	},
	component: Lectures,
});

function Lectures() {
	const { lectures } = Route.useLoaderData();
	const [filters, setFilters] = useState<LectureFilterState>(DEFAULT_FILTERS);

	const categories = useMemo(() => getLectureCategories(lectures), [lectures]);
	const results = useMemo(
		() => filterAndSortLectures(lectures, filters),
		[lectures, filters],
	);

	return (
		<div className="relative mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-8 sm:px-6 sm:py-10">
			<div className="flex justify-end px-4">
				<Link to="/lectures/new">
					<Button>
						<Plus />
					</Button>
				</Link>
			</div>
			<div className="container mx-auto flex flex-col gap-4 p-4">
				<LectureFilters
					filters={filters}
					categories={categories}
					resultCount={results.length}
					totalCount={lectures.length}
					onChange={setFilters}
					onReset={() => setFilters(DEFAULT_FILTERS)}
				/>

				{results.length > 0 ? (
					<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 py-12">
						{results.map((lecture) => (
							<LectureCard key={lecture.id} lecture={lecture} />
						))}
					</div>
				) : (
					<div className="flex flex-col items-center gap-3 rounded-xl border py-12 text-center">
						<p className="text-sm text-muted-foreground">
							Keine Vorträge gefunden.
						</p>
						<Button
							variant="outline"
							size="sm"
							onClick={() => setFilters(DEFAULT_FILTERS)}
						>
							Filter zurücksetzen
						</Button>
					</div>
				)}
			</div>
		</div>
	);
}
