"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StatChart({ title }) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base">{title}</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="h-56 w-full rounded border border-dashed text-center flex items-center justify-center text-muted-foreground">
					차트 영역 (추후 연동)
				</div>
			</CardContent>
		</Card>
	);
}
