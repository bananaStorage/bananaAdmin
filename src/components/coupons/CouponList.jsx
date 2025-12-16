"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronUp, ChevronDown, Plus } from "lucide-react";

export default function CouponList() {
	const [search, setSearch] = useState("");
	const [list, setList] = useState([]);
	const [loading, setLoading] = useState(false);
	const [sortField, setSortField] = useState("createdAt");
	const [sortOrder, setSortOrder] = useState("desc");

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/coupons`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					setList(json?.data || json || []);
				}
			} catch (e) {
				console.error("쿠폰 로딩 실패:", e);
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

		if (sortField === "createdAt" || sortField === "expiresAt") {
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
	const filteredList = sortedList.filter((coupon) => {
		if (!search) return true;
		const searchLower = search.toLowerCase();
		return (
			coupon.name?.toLowerCase().includes(searchLower) ||
			coupon.code?.toLowerCase().includes(searchLower) ||
			coupon.description?.toLowerCase().includes(searchLower)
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
		});
	};

	// 쿠폰 상태 배지
	const getStatusBadge = (status) => {
		const statusMap = {
			active: { label: "활성", className: "bg-green-100 text-green-800" },
			inactive: { label: "비활성", className: "bg-gray-100 text-gray-800" },
			expired: { label: "만료", className: "bg-red-100 text-red-800" },
			sold_out: { label: "품절", className: "bg-orange-100 text-orange-800" },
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
				<h2 className="text-lg font-semibold">발행된 쿠폰 목록</h2>
				<div className="flex items-center gap-2">
					<Input 
						value={search} 
						onChange={(e) => setSearch(e.target.value)} 
						placeholder="쿠폰명/코드 검색" 
						className="w-56" 
					/>
					<Button>
						<Plus className="h-4 w-4 mr-2" />
						쿠폰 발행
					</Button>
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
										onClick={() => handleSort("name")}
									>
										<div className="flex items-center gap-1">
											쿠폰명
											{sortField === "name" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("code")}
									>
										<div className="flex items-center gap-1">
											쿠폰코드
											{sortField === "code" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("discountAmount")}
									>
										<div className="flex items-center gap-1">
											할인금액
											{sortField === "discountAmount" && (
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
										onClick={() => handleSort("createdAt")}
									>
										<div className="flex items-center gap-1">
											발행일
											{sortField === "createdAt" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("expiresAt")}
									>
										<div className="flex items-center gap-1">
											만료일
											{sortField === "expiresAt" && (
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
											{search ? "검색 결과가 없습니다." : "발행된 쿠폰이 없습니다."}
										</TableCell>
									</TableRow>
								) : (
									filteredList.map((coupon, index) => (
										<TableRow key={`coupon-${coupon.id}-${index}`} className="hover:bg-muted/50">
											<TableCell className="font-medium">{coupon.name || "-"}</TableCell>
											<TableCell>
												<code className="bg-muted px-2 py-1 rounded text-sm">{coupon.code || "-"}</code>
											</TableCell>
											<TableCell>
												{coupon.discountType === "percentage" 
													? `${coupon.discountAmount}%`
													: `${coupon.discountAmount?.toLocaleString()}원`
												}
											</TableCell>
											<TableCell>{getStatusBadge(coupon.status)}</TableCell>
											<TableCell>{formatDate(coupon.createdAt)}</TableCell>
											<TableCell>{formatDate(coupon.expiresAt)}</TableCell>
											<TableCell className="text-right">
												<Button variant="outline" size="sm">
													수정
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
