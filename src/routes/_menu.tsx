import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SidebarMenu } from "@/components/sidebar-menu";

export const Route = createFileRoute("/_menu")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="flex bg-background h-screen">
			<SidebarMenu />
			<Outlet />
		</div>
	);
}
