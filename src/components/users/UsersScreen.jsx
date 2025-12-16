"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronUp, ChevronDown } from "lucide-react";
import UserDetail from "@/components/users/UserDetail";
import UserActions from "@/components/users/UserActions";

export default function UsersScreen() {
	const [search, setSearch] = useState("");
	const [list, setList] = useState([]);
	const [selected, setSelected] = useState(null);
	const [loading, setLoading] = useState(false);
	const [loadingMore, setLoadingMore] = useState(false);
	const [sortField, setSortField] = useState("userId");
	const [sortOrder, setSortOrder] = useState("asc");
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const [totalCount, setTotalCount] = useState(0);

	// 초기 데이터 로드
	useEffect(() => {
		const loadInitial = async () => {
			setLoading(true);
			setPage(1);
			setHasMore(true);
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/users?page=1&limit=20`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					const users = json?.data || json || [];
					setList(users);
					setTotalCount(json?.total || users.length);
					setHasMore(users.length === 20); // 20개 미만이면 더 이상 데이터 없음
				}
			} catch (e) {
				console.error("사용자 로딩 실패:", e);
			} finally {
				setLoading(false);
			}
		};
		loadInitial();
	}, []);

	// 추가 데이터 로드 함수
	const loadMore = async () => {
		if (loadingMore || !hasMore) return;
		
		setLoadingMore(true);
		try {
			const nextPage = page + 1;
			const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/users?page=${nextPage}&limit=20`, {
				credentials: "include",
				cache: "no-store",
			});
			if (res.ok) {
				const json = await res.json();
				const newUsers = json?.data || json || [];
				
				// 중복 제거: 기존 userId와 중복되지 않는 사용자만 추가
				setList(prev => {
					const existingIds = new Set(prev.map(user => user.userId));
					const uniqueNewUsers = newUsers.filter(user => !existingIds.has(user.userId));
					return [...prev, ...uniqueNewUsers];
				});
				
				setPage(nextPage);
				setHasMore(newUsers.length === 20);
			}
		} catch (e) {
			console.error("추가 사용자 로딩 실패:", e);
		} finally {
			setLoadingMore(false);
		}
	};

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

		// 날짜 필드 처리
		if (sortField === "createdAt" || sortField === "joinDate") {
			aVal = new Date(aVal);
			bVal = new Date(bVal);
		}

		// 문자열 필드 처리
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
	const filteredList = sortedList.filter((user) => {
		if (!search) return true;
		const searchLower = search.toLowerCase();
		return (
			user.name?.toLowerCase().includes(searchLower) ||
			user.email?.toLowerCase().includes(searchLower)
		);
	});

	// 검색 중일 때는 무한 스크롤 비활성화
	const isSearching = search.trim().length > 0;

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

	// 스크롤 이벤트 핸들러 (검색 중일 때는 비활성화)
	useEffect(() => {
		if (isSearching) return; // 검색 중일 때는 무한 스크롤 비활성화
		
		const handleScroll = (e) => {
			const { scrollTop, scrollHeight, clientHeight } = e.target;
			// 스크롤이 하단에서 100px 이내에 도달하면 더 로드
			if (scrollHeight - scrollTop <= clientHeight + 100) {
				loadMore();
			}
		};

		const scrollContainer = document.querySelector('.overflow-y-auto');
		if (scrollContainer) {
			scrollContainer.addEventListener('scroll', handleScroll);
			return () => scrollContainer.removeEventListener('scroll', handleScroll);
		}
	}, [loadMore, isSearching]);

	return (
		<main className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold">사용자 관리</h1>
				<div className="flex items-center gap-2">
					<Input 
						value={search} 
						onChange={(e) => setSearch(e.target.value)} 
						placeholder="이름/이메일 검색" 
						className="w-56" 
					/>
					<div className="text-sm text-muted-foreground">
						총 {totalCount}명 (로드됨: {list.length}명)
					</div>
				</div>
			</div>

			<section className="grid gap-6 lg:grid-cols-2">
				<div className="rounded-md border">
					<div className="max-h-[600px] overflow-y-auto">
						<Table>
						<TableHeader className="sticky top-0 bg-background z-10">
							<TableRow>
								<TableHead 
									className="cursor-pointer hover:bg-muted/50"
									onClick={() => handleSort("userId")}
								>
									<div className="flex items-center gap-1">
										번호
										{sortField === "userId" && (
											sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
										)}
									</div>
								</TableHead>
								<TableHead 
									className="cursor-pointer hover:bg-muted/50"
									onClick={() => handleSort("name")}
								>
									<div className="flex items-center gap-1">
										이름
										{sortField === "name" && (
											sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
										)}
									</div>
								</TableHead>
								<TableHead 
									className="cursor-pointer hover:bg-muted/50"
									onClick={() => handleSort("email")}
								>
									<div className="flex items-center gap-1">
										이메일
										{sortField === "email" && (
											sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
										)}
									</div>
								</TableHead>
								<TableHead 
									className="cursor-pointer hover:bg-muted/50"
									onClick={() => handleSort("role")}
								>
									<div className="flex items-center gap-1">
										역할
										{sortField === "role" && (
											sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
										)}
									</div>
								</TableHead>
								<TableHead 
									className="cursor-pointer hover:bg-muted/50"
									onClick={() => handleSort("createdAt")}
								>
									<div className="flex items-center gap-1">
										가입날짜
										{sortField === "createdAt" && (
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
										{search ? "검색 결과가 없습니다." : "사용자가 없습니다."}
									</TableCell>
								</TableRow>
							) : (
								filteredList.map((u, index) => (
									<TableRow key={`user-${u.userId}-${index}`} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(u)}>
										<TableCell className="font-medium">{index + 1}</TableCell>
										<TableCell>{u.name || "-"}</TableCell>
										<TableCell>{u.email || "-"}</TableCell>
										<TableCell>
											<span className={`px-2 py-1 rounded-full text-xs ${
												u.role === "admin" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"
											}`}>
												{u.role || "user"}
											</span>
										</TableCell>
										<TableCell>{formatDate(u.createdAt || u.joinDate)}</TableCell>
										<TableCell className="text-right">
											<UserActions user={u} onChanged={() => { /* refresh later */ }} />
										</TableCell>
									</TableRow>
								))
							)}
							{loadingMore && !isSearching && (
								<TableRow>
									<TableCell colSpan={6} className="py-4 text-center text-muted-foreground">
										더 많은 사용자를 불러오는 중...
									</TableCell>
								</TableRow>
							)}
						</TableBody>
						</Table>
					</div>
				</div>

				<div>
					<UserDetail user={selected} />
				</div>
			</section>
		</main>
	);
}
