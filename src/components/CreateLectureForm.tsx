import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { cn } from "cn";
import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { Separator } from "#/components/ui/separator";
import { Textarea } from "#/components/ui/textarea";
import { type LectureInput, lectureInputSchema } from "#/lib/lecture-schema";
import { createLecture } from "#/server/lectures.functions";

const inputClassName = "h-11 px-4 text-base";

function fieldError(errors: readonly unknown[]): string | null {
	const messages = errors
		.map((error) => {
			if (typeof error === "string") return error;
			if (
				typeof error === "object" &&
				error !== null &&
				"message" in error &&
				typeof error.message === "string"
			) {
				return error.message;
			}
			return null;
		})
		.filter((message): message is string => Boolean(message));

	return messages.length > 0 ? messages.join(" ") : null;
}

interface FormFieldProps {
	label: string;
	htmlFor: string;
	error?: string | null;
	hint?: string;
	className?: string;
	children: ReactNode;
}

function FormField({
	label,
	htmlFor,
	error,
	hint,
	className,
	children,
}: FormFieldProps) {
	return (
		<div className={cn("flex flex-col gap-2", className)}>
			<Label htmlFor={htmlFor} className="text-sm font-medium">
				{label}
			</Label>
			{children}
			{error ? (
				<p
					id={`${htmlFor}-error`}
					role="alert"
					className="text-sm text-destructive"
				>
					{error}
				</p>
			) : hint ? (
				<p id={`${htmlFor}-hint`} className="text-xs text-muted-foreground">
					{hint}
				</p>
			) : null}
		</div>
	);
}

export function CreateLectureForm() {
	const navigate = useNavigate();
	const [submitError, setSubmitError] = useState<string | null>(null);

	const form = useForm({
		defaultValues: {
			title: "",
			category: "",
			date: "",
			location: "",
			translator: "",
			content: "",
		} satisfies LectureInput,
		validators: {
			onChange: lectureInputSchema,
			onSubmit: lectureInputSchema,
		},
		onSubmit: async ({ value }) => {
			setSubmitError(null);
			try {
				const lecture = await createLecture({ data: value });
				await navigate({
					to: "/lectures/$lectureId",
					params: { lectureId: String(lecture.id) },
				});
			} catch {
				setSubmitError(
					"Der Vortrag konnte nicht gespeichert werden. Bitte versuche es erneut.",
				);
			}
		},
	});

	return (
		<form
			noValidate
			className="flex flex-col gap-6"
			onSubmit={(event) => {
				event.preventDefault();
				event.stopPropagation();
				void form.handleSubmit();
			}}
		>
			<Card>
				<CardContent className="flex flex-col gap-8 py-2 sm:px-8">
					<section className="flex flex-col gap-5">
						<div className="flex flex-col gap-1">
							<h2 className="font-heading text-lg font-semibold">
								Vortragsdetails
							</h2>
							<p className="text-sm text-muted-foreground">
								Titel und Angaben zum Vortrag
							</p>
						</div>

						<div className="grid gap-5 sm:grid-cols-2">
							<form.Field name="title">
								{(field) => {
									const error = field.state.meta.isTouched
										? fieldError(field.state.meta.errors)
										: null;
									return (
										<FormField
											label="Titel"
											htmlFor="title"
											error={error}
											className="sm:col-span-2"
										>
											<Input
												id="title"
												name={field.name}
												value={field.state.value}
												onBlur={field.handleBlur}
												onChange={(event) =>
													field.handleChange(event.target.value)
												}
												aria-invalid={Boolean(error)}
												aria-describedby={error ? "title-error" : undefined}
												placeholder="Titel des Vortrags"
												className={inputClassName}
											/>
										</FormField>
									);
								}}
							</form.Field>

							<form.Field name="category">
								{(field) => {
									const error = field.state.meta.isTouched
										? fieldError(field.state.meta.errors)
										: null;
									return (
										<FormField
											label="Kategorie"
											htmlFor="category"
											error={error}
										>
											<Input
												id="category"
												name={field.name}
												value={field.state.value}
												onBlur={field.handleBlur}
												onChange={(event) =>
													field.handleChange(event.target.value)
												}
												aria-invalid={Boolean(error)}
												aria-describedby={error ? "category-error" : undefined}
												placeholder="z. B. Sonntagsvorträge"
												className={inputClassName}
											/>
										</FormField>
									);
								}}
							</form.Field>

							<form.Field name="date">
								{(field) => {
									const error = field.state.meta.isTouched
										? fieldError(field.state.meta.errors)
										: null;
									return (
										<FormField
											label="Datum"
											htmlFor="date"
											error={error}
											hint="Format: TT.MM.JJJJ (z. B. 22.03.1914)"
										>
											<Input
												id="date"
												name={field.name}
												value={field.state.value}
												onBlur={field.handleBlur}
												onChange={(event) =>
													field.handleChange(event.target.value)
												}
												aria-invalid={Boolean(error)}
												aria-describedby={error ? "date-error" : "date-hint"}
												placeholder="22.03.1914"
												className={inputClassName}
											/>
										</FormField>
									);
								}}
							</form.Field>

							<form.Field name="location">
								{(field) => {
									const error = field.state.meta.isTouched
										? fieldError(field.state.meta.errors)
										: null;
									return (
										<FormField label="Ort" htmlFor="location" error={error}>
											<Input
												id="location"
												name={field.name}
												value={field.state.value}
												onBlur={field.handleBlur}
												onChange={(event) =>
													field.handleChange(event.target.value)
												}
												aria-invalid={Boolean(error)}
												aria-describedby={error ? "location-error" : undefined}
												placeholder="z. B. Sofia"
												className={inputClassName}
											/>
										</FormField>
									);
								}}
							</form.Field>

							<form.Field name="translator">
								{(field) => {
									const error = field.state.meta.isTouched
										? fieldError(field.state.meta.errors)
										: null;
									return (
										<FormField
											label="Übersetzer"
											htmlFor="translator"
											error={error}
										>
											<Input
												id="translator"
												name={field.name}
												value={field.state.value}
												onBlur={field.handleBlur}
												onChange={(event) =>
													field.handleChange(event.target.value)
												}
												aria-invalid={Boolean(error)}
												aria-describedby={
													error ? "translator-error" : undefined
												}
												placeholder="Name des Übersetzers"
												className={inputClassName}
											/>
										</FormField>
									);
								}}
							</form.Field>
						</div>
					</section>

					<Separator />

					<section className="flex flex-col gap-4">
						<div className="flex flex-col gap-1">
							<h2 className="font-heading text-lg font-semibold">
								Vortragstext
							</h2>
							<p className="text-sm text-muted-foreground">
								Der vollständige Text des Vortrags
							</p>
						</div>

						<form.Field name="content">
							{(field) => {
								const error = field.state.meta.isTouched
									? fieldError(field.state.meta.errors)
									: null;
								return (
									<FormField label="Text" htmlFor="content" error={error}>
										<Textarea
											id="content"
											name={field.name}
											value={field.state.value}
											onBlur={field.handleBlur}
											onChange={(event) =>
												field.handleChange(event.target.value)
											}
											aria-invalid={Boolean(error)}
											aria-describedby={error ? "content-error" : undefined}
											placeholder="Vollständiger Text des Vortrags"
											className="min-h-96 px-4 py-3 text-base leading-relaxed"
										/>
									</FormField>
								);
							}}
						</form.Field>
					</section>
				</CardContent>
			</Card>

			{submitError && (
				<p role="alert" className="text-sm text-destructive">
					{submitError}
				</p>
			)}

			<div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
				<Button variant="outline" size="lg" asChild>
					<Link to="/lectures">Abbrechen</Link>
				</Button>

				<form.Subscribe selector={(state) => state.isSubmitting}>
					{(isSubmitting) => (
						<Button
							type="submit"
							size="lg"
							className="h-11 px-6"
							disabled={isSubmitting}
						>
							{isSubmitting ? "Wird gespeichert..." : "Vortrag speichern"}
						</Button>
					)}
				</form.Subscribe>
			</div>
		</form>
	);
}
