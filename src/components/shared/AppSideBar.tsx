import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { LayoutPanelTop, LogOut, Truck, Users } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "../ui/button";

export function AppSidebar() {
  const Navigations = [
        {
      title: "Auctions",
      href: "/",
      icon: Truck,
    },
    {
      title: "Categories",
      href: "/categories",
      icon: LayoutPanelTop,
    },
    {
      title: "Users",
      href: "/users",
      icon: Users,
    },

  ];

  return (
    <Sidebar>
      <SidebarHeader className="flex flex-col items-center gap-2 border-b-2">
        <img src="/logo-icon.jpeg" alt="logo" className="w-22" />
        <h1 className="text-xl font-bold">Cars Dashboard</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="flex flex-col gap-2">
          {Navigations.map((navigation) => (
            <SidebarMenuItem key={navigation.title}>
              <NavLink
                to={navigation.href}
                className={({ isActive }) =>
                  cn(
                    "font-semibold flex items-center gap-2 p-2 rounded hover:bg-red-700 hover:text-white",
                    isActive && "bg-red-700 text-white",
                  )
                }
              >
                <navigation.icon />
                {navigation.title}
              </NavLink>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t-2">
        <Button variant="destructive" size={"lg"} className="bg-red-700">
          <LogOut /> Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
