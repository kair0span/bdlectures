import type { Lectures } from "#/db/schema";

export const ALL_CATEGORIES = "all";

export const SORT_OPTIONS = [
	{ value: "default", label: "Standard" },
	{ value: "title", label: "Titel (A–Z)" },
	{ value: "date-desc", label: "Datum (neueste)" },
	{ value: "date-asc", label: "Datum (älteste)" },
	{ value: "category", label: "Kategorie (A–Z)" },
] as const;

export type LectureSortKey = (typeof SORT_OPTIONS)[number]["value"];

export interface LectureFilterState {
	search: string;
	category: string;
	sortBy: LectureSortKey;
}

export const DEFAULT_FILTERS: LectureFilterState = {
	search: "",
	category: ALL_CATEGORIES,
	sortBy: "default",
};

type Comparator = (a: Lectures, b: Lectures) => number;

function compareText(a: string, b: string): number {
	return a.localeCompare(b, "de", { sensitivity: "base", numeric: true });
}

// Dates always use DD.MM.YYYY (e.g. "22.03.1914"), so YYYYMMDD is directly comparable.
function toComparableDate(date: string): number {
	const [day, month, year] = date.trim().split(".").map(Number);
	return year * 10000 + month * 100 + day;
}

function compareByTitle(a: Lectures, b: Lectures): number {
	return compareText(a.title, b.title);
}

function compareByCategory(a: Lectures, b: Lectures): number {
	return compareText(a.category, b.category) || compareByTitle(a, b);
}

function compareByDate(direction: "asc" | "desc"): Comparator {
	return (a, b) => {
		const byDate = toComparableDate(a.date) - toComparableDate(b.date);
		if (byDate !== 0) {
			return direction === "asc" ? byDate : -byDate;
		}
		return compareByTitle(a, b);
	};
}

const comparators: Record<LectureSortKey, Comparator | null> = {
	default: null,
	title: compareByTitle,
	category: compareByCategory,
	"date-asc": compareByDate("asc"),
	"date-desc": compareByDate("desc"),
};

function matchesFilters(
	lecture: Lectures,
	query: string,
	category: string,
): boolean {
	if (category !== ALL_CATEGORIES && lecture.category !== category) {
		return false;
	}
	if (!query) {
		return true;
	}
	return [
		lecture.title,
		lecture.category,
		lecture.date,
		lecture.location,
		lecture.translator,
		lecture.content,
	].some((field) => field.toLocaleLowerCase("de").includes(query));
}

export function getLectureCategories(lectures: Lectures[]): string[] {
	return [...new Set(lectures.map((lecture) => lecture.category))].sort(
		compareText,
	);
}

export function hasActiveFilters(filters: LectureFilterState): boolean {
	return (
		filters.search.trim() !== "" ||
		filters.category !== ALL_CATEGORIES ||
		filters.sortBy !== "default"
	);
}

export function isLectureSortKey(value: string): value is LectureSortKey {
	return SORT_OPTIONS.some((option) => option.value === value);
}

export function filterAndSortLectures(
	lectures: Lectures[],
	filters: LectureFilterState,
): Lectures[] {
	const query = filters.search.trim().toLocaleLowerCase("de");
	const filtered = lectures.filter((lecture) =>
		matchesFilters(lecture, query, filters.category),
	);
	const compare = comparators[filters.sortBy];
	return compare ? [...filtered].sort(compare) : filtered;
}
