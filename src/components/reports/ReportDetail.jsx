"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportDetail({ report }) {
	if (!report) {
		return (
			<Card>
				<CardHeader>
					<CardTitle>신고 상세</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="text-muted-foreground">왼쪽 목록에서 신고를 선택하세요.</div>
				</CardContent>
			</Card>
		);
	}
	return (
		<Card>
			<CardHeader>
				<CardTitle>#{report.reportId}</CardTitle>
			</CardHeader>
			<CardContent className="space-y-1">
				<div className="text-sm">타입: {report.type}</div>
				<div className="text-sm">사유: {report.reason}</div>
				<div className="text-sm">상태: {report.status}</div>
			</CardContent>
		</Card>
	);
}
