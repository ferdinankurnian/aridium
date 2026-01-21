import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_menu/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="">
			<div className="flex-1">Hello "/_menu/menu"!</div>
			<Button>Test</Button>
		</div>
	);
}
