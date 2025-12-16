"use client";

import { useEffect, useState } from "react";
import StatCard from "@/components/dashboard/StatCard";
import StatChart from "@/components/dashboard/StatChart";
import UserTrendChart from "@/components/dashboard/UserTrendChart";

export default function DashboardScreen() {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const load = async () => {
			console.log("🔍 대시보드 데이터 로딩 시작");
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/analytics/dashboard`, {
					credentials: "include",
					cache: "no-store",
				});
				
				if (res.ok) {
					const json = await res.json();
					console.log("✅ 대시보드 응답:", json);
					setData(json?.data || {}); // 백엔드 API 응답 형식에 맞춰 수정
				} else {
					console.error("❌ 대시보드 API 호출 실패:", res.status);
					setData({}); // 에러 시 빈 객체로 설정
				}
			} catch (e) {
				console.error("❌ 대시보드 로딩 실패:", e);
				// 에러 시 빈 객체로 설정 (UI가 깨지지 않도록)
				setData({});
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	return (
		<main className="p-6 space-y-6">
			<h1 className="text-2xl font-semibold">대시보드</h1>
			<section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				<StatCard 
					title="총 사용자" 
					value={loading ? "..." : (data?.totalUsers ?? "-")} 
					subtitle={`오늘 +${data?.newUsersToday ?? 0}`} 
				/>
				<StatCard 
					title="등록 상품" 
					value={loading ? "..." : (data?.totalContents ?? "-")} 
					subtitle={`오늘 +${data?.newContentsToday ?? 0}`} 
				/>
				<StatCard 
					title="완료 거래" 
					value={loading ? "..." : (data?.completedTransactions ?? "-")} 
					subtitle={`오늘 +${data?.newTransactionsToday ?? 0}`} 
				/>
				<StatCard 
					title="신고 대기" 
					value={loading ? "..." : (data?.pendingReports ?? "-")} 
					subtitle={`처리율 ${data?.resolutionRate ?? 0}%`} 
				/>
			</section>
			<section className="grid gap-6 lg:grid-cols-2">
				<UserTrendChart />
				<StatChart title="거래량 추이" />
			</section>
		</main>
	);
}
