"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import ReportDetail from "@/components/reports/ReportDetail";
import ReportActions from "@/components/reports/ReportActions";

export default function ReportsScreen() {
	const [list, setList] = useState([]);
	const [selected, setSelected] = useState(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			try {
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/reports`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					setList(json?.data || json || []);
				}
			} catch (e) {
				console.error("신고 로딩 실패:", e);
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	return (
		<main className="p-6 space-y-6">
			<h1 className="text-2xl font-semibold">신고 관리</h1>
			<section className="grid gap-6 lg:grid-cols-2">
				<div className="rounded-md border">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>타입</TableHead>
								<TableHead>사유</TableHead>
								<TableHead>상태</TableHead>
								<TableHead className="text-right">액션</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{loading ? (
								<TableRow>
									<TableCell colSpan={4} className="py-10 text-center text-muted-foreground">불러오는 중...</TableCell>
								</TableRow>
							) : list.length === 0 ? (
								<TableRow>
									<TableCell colSpan={4} className="py-10 text-center text-muted-foreground">신고가 없습니다.</TableCell>
								</TableRow>
							) : (
								list.map((r) => (
									<TableRow key={r.reportId} className="cursor-pointer" onClick={() => setSelected(r)}>
										<TableCell>{r.type}</TableCell>
										<TableCell>{r.reason}</TableCell>
										<TableCell>{r.status}</TableCell>
										<TableCell className="text-right">
											<ReportActions report={r} onChanged={() => { /* refresh later */ }} />
										</TableCell>
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</div>
				<div>
					<ReportDetail report={selected} />
				</div>
			</section>
		</main>
	);
}
