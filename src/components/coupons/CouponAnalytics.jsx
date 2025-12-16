"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Calendar } from "lucide-react";

export default function CouponAnalytics() {
	const [analytics, setAnalytics] = useState({
		totalRevenue: 0,
		totalPurchases: 0,
		totalUsers: 0,
		averagePurchasePrice: 0,
		monthlyRevenue: 0,
		monthlyGrowth: 0,
		topCoupons: [],
		recentPurchases: [],
	});
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/coupons/analytics`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					setAnalytics(json?.data || json || analytics);
				}
			} catch (e) {
				console.error("쿠폰 통계 로딩 실패:", e);
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	// 통계 카드 컴포넌트
	const StatCard = ({ title, value, icon: Icon, trend, trendValue, subtitle }) => (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">{title}</CardTitle>
				<Icon className="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div className="text-2xl font-bold">{value}</div>
				{trend && (
					<div className="flex items-center text-xs text-muted-foreground">
						{trend === "up" ? (
							<TrendingUp className="h-3 w-3 text-green-500 mr-1" />
						) : (
							<TrendingDown className="h-3 w-3 text-red-500 mr-1" />
						)}
						<span className={trend === "up" ? "text-green-500" : "text-red-500"}>
							{trendValue}
						</span>
						<span className="ml-1">전월 대비</span>
					</div>
				)}
				{subtitle && (
					<p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
				)}
			</CardContent>
		</Card>
	);

	return (
		<div className="space-y-6">
			<h2 className="text-lg font-semibold">쿠폰 통계 및 분석</h2>

			{loading ? (
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
					{[...Array(4)].map((_, i) => (
						<Card key={i}>
							<CardHeader className="space-y-0 pb-2">
								<div className="h-4 bg-muted animate-pulse rounded"></div>
							</CardHeader>
							<CardContent>
								<div className="h-8 bg-muted animate-pulse rounded mb-2"></div>
								<div className="h-3 bg-muted animate-pulse rounded"></div>
							</CardContent>
						</Card>
					))}
				</div>
			) : (
				<>
					{/* 주요 통계 */}
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						<StatCard
							title="총 구매비용"
							value={`${analytics.totalRevenue?.toLocaleString()}원`}
							icon={DollarSign}
							trend={analytics.monthlyGrowth >= 0 ? "up" : "down"}
							trendValue={`${Math.abs(analytics.monthlyGrowth || 0)}%`}
							subtitle="전체 쿠폰 구매 수익"
						/>
						<StatCard
							title="총 구매건수"
							value={`${analytics.totalPurchases?.toLocaleString()}건`}
							icon={ShoppingCart}
							subtitle="누적 쿠폰 구매 건수"
						/>
						<StatCard
							title="구매 사용자 수"
							value={`${analytics.totalUsers?.toLocaleString()}명`}
							icon={Users}
							subtitle="쿠폰을 구매한 사용자"
						/>
						<StatCard
							title="평균 구매가격"
							value={`${analytics.averagePurchasePrice?.toLocaleString()}원`}
							icon={TrendingUp}
							subtitle="쿠폰당 평균 구매가격"
						/>
					</div>

					{/* 월별 수익 */}
					<div className="grid gap-4 md:grid-cols-2">
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Calendar className="h-5 w-5" />
									이번 달 수익
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="text-3xl font-bold text-green-600">
									{analytics.monthlyRevenue?.toLocaleString()}원
								</div>
								<p className="text-sm text-muted-foreground mt-2">
									이번 달 쿠폰 구매로 발생한 수익
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>성장률</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex items-center gap-2">
									{analytics.monthlyGrowth >= 0 ? (
										<TrendingUp className="h-8 w-8 text-green-500" />
									) : (
										<TrendingDown className="h-8 w-8 text-red-500" />
									)}
									<div>
										<div className={`text-2xl font-bold ${analytics.monthlyGrowth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
											{Math.abs(analytics.monthlyGrowth || 0)}%
										</div>
										<p className="text-sm text-muted-foreground">
											전월 대비 성장률
										</p>
									</div>
								</div>
							</CardContent>
						</Card>
					</div>

					{/* 인기 쿠폰 TOP 5 */}
					<Card>
						<CardHeader>
							<CardTitle>인기 쿠폰 TOP 5</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-3">
								{analytics.topCoupons?.length > 0 ? (
									analytics.topCoupons.map((coupon, index) => (
										<div key={coupon.id} className="flex items-center justify-between p-3 border rounded-lg">
											<div className="flex items-center gap-3">
												<div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
													{index + 1}
												</div>
												<div>
													<div className="font-medium">{coupon.name}</div>
													<div className="text-sm text-muted-foreground">
														<code>{coupon.code}</code>
													</div>
												</div>
											</div>
											<div className="text-right">
												<div className="font-medium">{coupon.purchaseCount}건</div>
												<div className="text-sm text-muted-foreground">
													{coupon.totalRevenue?.toLocaleString()}원
												</div>
											</div>
										</div>
									))
								) : (
									<div className="text-center py-8 text-muted-foreground">
										인기 쿠폰 데이터가 없습니다.
									</div>
								)}
							</div>
						</CardContent>
					</Card>

					{/* 최근 구매내역 */}
					<Card>
						<CardHeader>
							<CardTitle>최근 구매내역</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-3">
								{analytics.recentPurchases?.length > 0 ? (
									analytics.recentPurchases.map((purchase) => (
										<div key={purchase.id} className="flex items-center justify-between p-3 border rounded-lg">
											<div>
												<div className="font-medium">{purchase.userName}</div>
												<div className="text-sm text-muted-foreground">{purchase.couponName}</div>
											</div>
											<div className="text-right">
												<div className="font-medium">{purchase.purchasePrice?.toLocaleString()}원</div>
												<div className="text-sm text-muted-foreground">
													{new Date(purchase.purchasedAt).toLocaleDateString("ko-KR")}
												</div>
											</div>
										</div>
									))
								) : (
									<div className="text-center py-8 text-muted-foreground">
										최근 구매내역이 없습니다.
									</div>
								)}
							</div>
						</CardContent>
					</Card>
				</>
			)}
		</div>
	);
}
