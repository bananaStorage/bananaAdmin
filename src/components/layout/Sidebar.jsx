"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
	{ label: "대시보드", href: "/admin/dashboard" },
	{ label: "사용자", href: "/admin/users" },
	{ label: "콘텐츠 관리", href: "/admin/contents" },
	{ label: "신고", href: "/admin/reports" },
	{ label: "판매", href: "/admin/sales" },
	{ label: "쿠폰관리", href: "/admin/coupons" },
	// { label: "쇼핑몰 관리", href: "/admin/shopping" },
	{ label: "시스템", href: "/admin/system" },
];

export default function Sidebar() {
	const pathname = usePathname();
	return (
		<aside className="hidden md:block w-56 shrink-0 border-r bg-background/50">
			<nav className="p-3 space-y-2">
				{NAV_ITEMS.map((item) => {
					const active = pathname?.startsWith(item.href);
					return (
						<Link key={item.href} href={item.href} className="block no-underline">
							<Button
								variant={active ? "default" : "ghost"}
								className="w-full justify-start"
								size="sm"
							>
								{item.label}
							</Button>
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}
