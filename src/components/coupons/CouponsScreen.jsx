"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CouponList from "@/components/coupons/CouponList";
import CouponPurchaseHistory from "@/components/coupons/CouponPurchaseHistory";
import CouponAnalytics from "@/components/coupons/CouponAnalytics";
import CouponStatus from "@/components/coupons/CouponStatus";

export default function CouponsScreen() {
	const [activeTab, setActiveTab] = useState("list");

	return (
		<main className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold">쿠폰 관리</h1>
			</div>

			<Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
				<TabsList className="grid w-full grid-cols-4">
					<TabsTrigger value="list">발행된 쿠폰</TabsTrigger>
					<TabsTrigger value="purchase">구매내역</TabsTrigger>
					<TabsTrigger value="analytics">통계</TabsTrigger>
					<TabsTrigger value="status">사용상태</TabsTrigger>
				</TabsList>

				<TabsContent value="list" className="space-y-4">
					<CouponList />
				</TabsContent>

				<TabsContent value="purchase" className="space-y-4">
					<CouponPurchaseHistory />
				</TabsContent>

				<TabsContent value="analytics" className="space-y-4">
					<CouponAnalytics />
				</TabsContent>

				<TabsContent value="status" className="space-y-4">
					<CouponStatus />
				</TabsContent>
			</Tabs>
		</main>
	);
}
