"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronUp, ChevronDown } from "lucide-react";

export default function CouponPurchaseHistory() {
	const [search, setSearch] = useState("");
	const [list, setList] = useState([]);
	const [loading, setLoading] = useState(false);
	const [sortField, setSortField] = useState("purchasedAt");
	const [sortOrder, setSortOrder] = useState("desc");

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/coupons/purchases`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					setList(json?.data || json || []);
				}
			} catch (e) {
				console.error("쿠폰 구매내역 로딩 실패:", e);
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	// 정렬 함수
	const handleSort = (field) => {
		if (sortField === field) {
			setSortOrder(sortOrder === "asc" ? "desc" : "asc");
		} else {
			setSortField(field);
			setSortOrder("asc");
		}
	};

	// 정렬된 리스트 생성
	const sortedList = [...list].sort((a, b) => {
		let aVal = a[sortField];
		let bVal = b[sortField];

		if (sortField === "purchasedAt" || sortField === "usedAt") {
			aVal = new Date(aVal);
			bVal = new Date(bVal);
		}

		if (typeof aVal === "string") {
			aVal = aVal.toLowerCase();
			bVal = bVal.toLowerCase();
		}

		if (sortOrder === "asc") {
			return aVal > bVal ? 1 : -1;
		} else {
			return aVal < bVal ? 1 : -1;
		}
	});

	// 검색 필터링
	const filteredList = sortedList.filter((purchase) => {
		if (!search) return true;
		const searchLower = search.toLowerCase();
		return (
			purchase.userName?.toLowerCase().includes(searchLower) ||
			purchase.userEmail?.toLowerCase().includes(searchLower) ||
			purchase.couponName?.toLowerCase().includes(searchLower) ||
			purchase.couponCode?.toLowerCase().includes(searchLower)
		);
	});

	// 날짜 포맷팅 함수
	const formatDate = (dateString) => {
		if (!dateString) return "-";
		const date = new Date(dateString);
		return date.toLocaleDateString("ko-KR", {
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	// 구매 상태 배지
	const getPurchaseStatusBadge = (status) => {
		const statusMap = {
			purchased: { label: "구매완료", className: "bg-blue-100 text-blue-800" },
			used: { label: "사용완료", className: "bg-green-100 text-green-800" },
			expired: { label: "만료", className: "bg-red-100 text-red-800" },
			refunded: { label: "환불", className: "bg-orange-100 text-orange-800" },
		};
		const statusInfo = statusMap[status] || { label: status, className: "bg-gray-100 text-gray-800" };
		return (
			<Badge className={statusInfo.className}>
				{statusInfo.label}
			</Badge>
		);
	};

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-semibold">유저별 쿠폰 구매내역</h2>
				<div className="flex items-center gap-2">
					<Input 
						value={search} 
						onChange={(e) => setSearch(e.target.value)} 
						placeholder="사용자명/이메일/쿠폰명 검색" 
						className="w-64" 
					/>
				</div>
			</div>

			<Card>
				<CardContent className="p-0">
					<div className="max-h-[600px] overflow-y-auto">
						<Table>
							<TableHeader className="sticky top-0 bg-background z-10">
								<TableRow>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("userName")}
									>
										<div className="flex items-center gap-1">
											사용자
											{sortField === "userName" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("couponName")}
									>
										<div className="flex items-center gap-1">
											쿠폰명
											{sortField === "couponName" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("purchasePrice")}
									>
										<div className="flex items-center gap-1">
											구매가격
											{sortField === "purchasePrice" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("status")}
									>
										<div className="flex items-center gap-1">
											상태
											{sortField === "status" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("purchasedAt")}
									>
										<div className="flex items-center gap-1">
											구매일시
											{sortField === "purchasedAt" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("usedAt")}
									>
										<div className="flex items-center gap-1">
											사용일시
											{sortField === "usedAt" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead className="text-right">액션</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{loading ? (
									<TableRow>
										<TableCell colSpan={7} className="py-10 text-center text-muted-foreground">불러오는 중...</TableCell>
									</TableRow>
								) : filteredList.length === 0 ? (
									<TableRow>
										<TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
											{search ? "검색 결과가 없습니다." : "구매내역이 없습니다."}
										</TableCell>
									</TableRow>
								) : (
									filteredList.map((purchase, index) => (
										<TableRow key={`purchase-${purchase.id}-${index}`} className="hover:bg-muted/50">
											<TableCell>
												<div>
													<div className="font-medium">{purchase.userName || "-"}</div>
													<div className="text-sm text-muted-foreground">{purchase.userEmail || "-"}</div>
												</div>
											</TableCell>
											<TableCell>
												<div>
													<div className="font-medium">{purchase.couponName || "-"}</div>
													<div className="text-sm text-muted-foreground">
														<code>{purchase.couponCode || "-"}</code>
													</div>
												</div>
											</TableCell>
											<TableCell className="font-medium">
												{purchase.purchasePrice?.toLocaleString()}원
											</TableCell>
											<TableCell>{getPurchaseStatusBadge(purchase.status)}</TableCell>
											<TableCell>{formatDate(purchase.purchasedAt)}</TableCell>
											<TableCell>{formatDate(purchase.usedAt)}</TableCell>
											<TableCell className="text-right">
												<Button variant="outline" size="sm">
													상세보기
												</Button>
											</TableCell>
										</TableRow>
									))
								)}
							</TableBody>
						</Table>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
