import { Link } from "@tanstack/react-router";
import { ModeToggle } from "./mode-toggle";
import { Button } from "./ui/button";

export default function Header() {
	return (
		<header className="sticky top-0 z-40 border-b print:hidden bg-background/75 backdrop-blur-lg supports-backdrop-filter:bg-background/60">
			<nav className="mx-auto flex h-14 max-w-6xl items-center gap-8 px-4 sm:px-6">
				<Link className="group flex items-center gap-2.5" to="/">
					<span className="grid size-7 place-items-center rounded-md bg-primary font-mono text-[11px] font-bold text-primary-foreground shadow-[0_0_20px_-4px] shadow-primary/60 transition-transform group-hover:-rotate-6">
						{">_"}
					</span>
					<span className="font-mono text-sm font-medium tracking-tight">
						Beinsa.de
            
					</span>
				</Link>
				<div className="hidden items-center gap-6 text-sm sm:flex">
					<Link
						to="/lectures"
						className="text-muted-foreground transition-colors hover:text-foreground"
					>
						Vorträge
					</Link>
					<Link
						to="/downloads"
						className="text-muted-foreground transition-colors hover:text-foreground"
					>
						Downloads
					</Link>
					<Link
						to="/blog"
						className="text-muted-foreground transition-colors hover:text-foreground"
					>
						Blog
					</Link>
				</div>
				<div className="ml-auto flex items-center gap-1.5">
					<ModeToggle />
					<Link to="/login">
						<Button variant="ghost">LogIn</Button>
					</Link>
          	<Link to="/login">
						<Button variant="default">Join</Button>
					</Link>
				</div>
			</nav>
		</header>
	);
}
