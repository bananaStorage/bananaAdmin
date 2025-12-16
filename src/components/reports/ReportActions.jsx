"use client";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ReportActions({ report, onChanged }) {
	const mutate = async (type) => {
		// TODO: connect to reportsApi later
		onChanged?.();
	};
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="sm">⋯</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuLabel>신고 액션</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => mutate("warn")}>경고</DropdownMenuItem>
				<DropdownMenuItem onClick={() => mutate("suspend")}>정지</DropdownMenuItem>
				<DropdownMenuItem onClick={() => mutate("ban")}>영구 차단</DropdownMenuItem>
				<DropdownMenuItem onClick={() => mutate("delete_content")}>콘텐츠 삭제</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => mutate("resolve")}>해결 처리</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
