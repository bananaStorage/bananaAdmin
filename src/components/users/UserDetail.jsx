"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UserDetail({ user }) {
	if (!user) {
		return (
			<Card>
				<CardHeader>
					<CardTitle>사용자 상세</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="text-muted-foreground">왼쪽 목록에서 사용자를 선택하세요.</div>
				</CardContent>
			</Card>
		);
	}
	return (
		<Card>
			<CardHeader>
				<CardTitle>{user.name}</CardTitle>
			</CardHeader>
			<CardContent className="space-y-1">
				<div className="text-sm">이메일: {user.email}</div>
				<div className="text-sm">역할: {user.role}</div>
				<div className="text-sm">신뢰도: {user.reputationScore}</div>
			</CardContent>
		</Card>
	);
}
