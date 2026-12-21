import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { developersLink, navMenus } from "@/content/navigation";
import { cn } from "@/lib/utils";

const itemStyle =
  "rounded-full bg-transparent px-3.5 text-[15px] font-normal text-muted-foreground hover:text-foreground focus-visible:text-foreground data-popup-open:text-foreground";

/** Dropdown menus, shown from 1280px up. Smaller screens use `MobileNav`. */
export function DesktopNav({ className }: { className?: string }) {
  return (
    <NavigationMenu aria-label="Main" className={className}>
      <NavigationMenuList className="gap-1">
        {navMenus.map((menu) => (
          <NavigationMenuItem key={menu.label}>
            <NavigationMenuTrigger className={itemStyle}>{menu.label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="w-80 p-1">
                {menu.links.map((link) => (
                  <li key={link.label}>
                    <NavigationMenuLink
                      href={link.href}
                      closeOnClick
                      className="flex-col items-start gap-0.5 px-3 py-2.5"
                    >
                      <span className="font-medium">{link.label}</span>
                      <span className="text-muted-foreground">{link.description}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink
            href={developersLink.href}
            className={cn(navigationMenuTriggerStyle(), itemStyle)}
          >
            {developersLink.label}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
