import {
  BarChart3,
  Building2,
  ClipboardList,
  FolderKanban,
  IdCard,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  Package,
  Settings,
  ShoppingCart,
  Sparkles,
  Target,
  Users,
  Warehouse,
} from "lucide-react";

const ICON_MAP = {
  LayoutDashboard,
  Target,
  Users,
  ShoppingCart,
  Package,
  Warehouse,
  Building2,
  ClipboardList,
  Landmark,
  IdCard,
  FolderKanban,
  LifeBuoy,
  BarChart3,
  Sparkles,
  Settings,
} as const;

export function NavIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const Icon =
    ICON_MAP[name as keyof typeof ICON_MAP] ?? LayoutDashboard;
  return <Icon className={className} />;
}
