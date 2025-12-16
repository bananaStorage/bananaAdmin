"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StatCard({ title, value, subtitle }) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base text-muted-foreground">{title}</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="text-3xl font-semibold">{value}</div>
				{subtitle ? (
					<div className="mt-1 text-sm text-muted-foreground">{subtitle}</div>
				) : null}
			</CardContent>
		</Card>
	);
}
