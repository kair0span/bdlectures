import { Link } from "@tanstack/react-router";

function Footer() {
	return (
		<footer className="mx-auto mt-20 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t px-4 pt-8 pb-10 text-sm sm:px-6">
			<nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
				<Link
					to="/lectures"
					className="transition-colors hover:text-foreground"
				>
					Vorträge
				</Link>
				<Link
					to="/downloads"
					className="transition-colors hover:text-foreground"
				>
					Downloads
				</Link>
				<Link to="/blog" className="transition-colors hover:text-foreground">
					Blog
				</Link>
			</nav>
			<p className="font-mono text-muted-foreground">
				© {new Date().getFullYear()} Beinsa Douno Bibliothek
			</p>
		</footer>
	);
}

export default Footer;
