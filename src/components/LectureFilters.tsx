import { Search } from "lucide-react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "#/components/ui/select";
import { Separator } from "#/components/ui/separator";
import {
	ALL_CATEGORIES,
	hasActiveFilters,
	isLectureSortKey,
	type LectureFilterState,
	SORT_OPTIONS,
} from "#/lib/lecture-filters";

interface LectureFiltersProps {
	filters: LectureFilterState;
	categories: string[];
	resultCount: number;
	totalCount: number;
	onChange: (filters: LectureFilterState) => void;
	onReset: () => void;
}

export function LectureFilters({
	filters,
	categories,
	resultCount,
	totalCount,
	onChange,
	onReset,
}: LectureFiltersProps) {
	function update(patch: Partial<LectureFilterState>) {
		onChange({ ...filters, ...patch });
	}

	function handleSortChange(value: string) {
		if (isLectureSortKey(value)) {
			update({ sortBy: value });
		}
	}

	return (
		<div className="flex flex-col rounded-xl border bg-card/50 p-4 sm:p-5">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-3">
				<div className="flex min-w-0 flex-1 flex-col gap-2">
					<Label htmlFor="lecture-search" className="text-sm font-medium">
						Suche
					</Label>
					<div className="relative">
						<Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground" />
						<Input
							id="lecture-search"
							type="search"
							value={filters.search}
							onChange={(event) => update({ search: event.target.value })}
							placeholder="Vorträge nach Titel, Datum, Ort oder Text durchsuchen..."
							className="h-12 pr-4 pl-11 text-base"
						/>
					</div>
				</div>

				<Separator orientation="vertical" className="hidden h-12 lg:block" />

				<div className="flex flex-col gap-2 sm:flex-row">
					<div className="flex flex-col gap-2">
						<span id="lecture-category-label" className="text-sm font-medium">
							Kategorie
						</span>
						<Select
							value={filters.category}
							onValueChange={(category) => update({ category })}
						>
							<SelectTrigger
								aria-labelledby="lecture-category-label"
								className="h-12 w-full px-2.5 sm:w-40"
							>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value={ALL_CATEGORIES}>Alle Kategorien</SelectItem>
								{categories.map((category) => (
									<SelectItem key={category} value={category}>
										{category}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="flex flex-col gap-2">
						<span id="lecture-sort-label" className="text-sm font-medium">
							Sortierung
						</span>
						<Select value={filters.sortBy} onValueChange={handleSortChange}>
							<SelectTrigger
								aria-labelledby="lecture-sort-label"
								className="h-12 w-full px-2.5 sm:w-40"
							>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{SORT_OPTIONS.map(({ value, label }) => (
									<SelectItem key={value} value={value}>
										{label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>
			</div>

			{hasActiveFilters(filters) && (
				<div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm text-muted-foreground">
					<span>
						{resultCount} von {totalCount} Vorträgen
					</span>
					<Button variant="ghost" size="sm" onClick={onReset}>
						Filter zurücksetzen
					</Button>
				</div>
			)}
		</div>
	);
}
