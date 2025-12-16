"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronUp, ChevronDown, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";

export default function CouponStatus() {
	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [list, setList] = useState([]);
	const [loading, setLoading] = useState(false);
	const [sortField, setSortField] = useState("usedAt");
	const [sortOrder, setSortOrder] = useState("desc");

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/coupons/status`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					setList(json?.data || json || []);
				}
			} catch (e) {
				console.error("쿠폰 상태 로딩 실패:", e);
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

		if (sortField === "usedAt" || sortField === "expiresAt") {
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

	// 필터링
	const filteredList = sortedList.filter((item) => {
		// 검색 필터
		if (search) {
			const searchLower = search.toLowerCase();
			const matchesSearch = 
				item.userName?.toLowerCase().includes(searchLower) ||
				item.userEmail?.toLowerCase().includes(searchLower) ||
				item.couponName?.toLowerCase().includes(searchLower) ||
				item.couponCode?.toLowerCase().includes(searchLower);
			if (!matchesSearch) return false;
		}

		// 상태 필터
		if (statusFilter !== "all") {
			return item.status === statusFilter;
		}

		return true;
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

	// 상태 배지와 아이콘
	const getStatusInfo = (status) => {
		const statusMap = {
			active: { 
				label: "사용가능", 
				className: "bg-green-100 text-green-800",
				icon: CheckCircle,
				iconColor: "text-green-500"
			},
			used: { 
				label: "사용완료", 
				className: "bg-blue-100 text-blue-800",
				icon: CheckCircle,
				iconColor: "text-blue-500"
			},
			expired: { 
				label: "만료됨", 
				className: "bg-red-100 text-red-800",
				icon: XCircle,
				iconColor: "text-red-500"
			},
			pending: { 
				label: "사용대기", 
				className: "bg-yellow-100 text-yellow-800",
				icon: Clock,
				iconColor: "text-yellow-500"
			},
			invalid: { 
				label: "무효", 
				className: "bg-gray-100 text-gray-800",
				icon: AlertCircle,
				iconColor: "text-gray-500"
			},
		};
		return statusMap[status] || { 
			label: status, 
			className: "bg-gray-100 text-gray-800",
			icon: AlertCircle,
			iconColor: "text-gray-500"
		};
	};

	// 상태별 통계
	const statusStats = {
		active: list.filter(item => item.status === "active").length,
		used: list.filter(item => item.status === "used").length,
		expired: list.filter(item => item.status === "expired").length,
		pending: list.filter(item => item.status === "pending").length,
		invalid: list.filter(item => item.status === "invalid").length,
	};

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-semibold">쿠폰 사용 상태 관리</h2>
			</div>

			{/* 상태별 통계 */}
			<div className="grid gap-4 md:grid-cols-5">
				{Object.entries(statusStats).map(([status, count]) => {
					const statusInfo = getStatusInfo(status);
					const Icon = statusInfo.icon;
					return (
						<Card key={status}>
							<CardContent className="p-4">
								<div className="flex items-center gap-2">
									<Icon className={`h-5 w-5 ${statusInfo.iconColor}`} />
									<div>
										<div className="text-2xl font-bold">{count}</div>
										<div className="text-sm text-muted-foreground">{statusInfo.label}</div>
									</div>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>

			{/* 필터 및 검색 */}
			<div className="flex items-center gap-4">
				<Input 
					value={search} 
					onChange={(e) => setSearch(e.target.value)} 
					placeholder="사용자명/이메일/쿠폰명 검색" 
					className="w-64" 
				/>
				<Select value={statusFilter} onValueChange={setStatusFilter}>
					<SelectTrigger className="w-40">
						<SelectValue placeholder="상태 필터" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">전체</SelectItem>
						<SelectItem value="active">사용가능</SelectItem>
						<SelectItem value="used">사용완료</SelectItem>
						<SelectItem value="expired">만료됨</SelectItem>
						<SelectItem value="pending">사용대기</SelectItem>
						<SelectItem value="invalid">무효</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{/* 상태 테이블 */}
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
											쿠폰정보
											{sortField === "couponName" && (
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
										onClick={() => handleSort("usedAt")}
									>
										<div className="flex items-center gap-1">
											사용일시
											{sortField === "usedAt" && (
												sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
											)}
										</div>
									</TableHead>
									<TableHead 
										className="cursor-pointer hover:bg-muted/50"
										onClick={() => handleSort("expiresAt")}
									>
										<div className="flex items-center gap-1">
											만료일시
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
										<TableCell colSpan={6} className="py-10 text-center text-muted-foreground">불러오는 중...</TableCell>
									</TableRow>
								) : filteredList.length === 0 ? (
									<TableRow>
										<TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
											{search || statusFilter !== "all" ? "검색 결과가 없습니다." : "쿠폰 상태 데이터가 없습니다."}
										</TableCell>
									</TableRow>
								) : (
									filteredList.map((item, index) => {
										const statusInfo = getStatusInfo(item.status);
										const StatusIcon = statusInfo.icon;
										return (
											<TableRow key={`status-${item.id}-${index}`} className="hover:bg-muted/50">
												<TableCell>
													<div>
														<div className="font-medium">{item.userName || "-"}</div>
														<div className="text-sm text-muted-foreground">{item.userEmail || "-"}</div>
													</div>
												</TableCell>
												<TableCell>
													<div>
														<div className="font-medium">{item.couponName || "-"}</div>
														<div className="text-sm text-muted-foreground">
															<code>{item.couponCode || "-"}</code>
														</div>
													</div>
												</TableCell>
												<TableCell>
													<div className="flex items-center gap-2">
														<StatusIcon className={`h-4 w-4 ${statusInfo.iconColor}`} />
														<Badge className={statusInfo.className}>
															{statusInfo.label}
														</Badge>
													</div>
												</TableCell>
												<TableCell>{formatDate(item.usedAt)}</TableCell>
												<TableCell>{formatDate(item.expiresAt)}</TableCell>
												<TableCell className="text-right">
													<div className="flex gap-1 justify-end">
														<Button variant="outline" size="sm">
															상세보기
														</Button>
														{item.status === "active" && (
															<Button variant="destructive" size="sm">
																무효화
															</Button>
														)}
													</div>
												</TableCell>
											</TableRow>
										);
									})
								)}
							</TableBody>
						</Table>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
