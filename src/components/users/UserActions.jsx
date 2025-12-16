"use client";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function UserActions({ user, onChanged }) {
	const mutate = async (type) => {
		// TODO: connect to usersApi later
		onChanged?.();
	};
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="sm">⋯</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuLabel>사용자 액션</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => mutate("role-admin")}>관리자로 변경</DropdownMenuItem>
				<DropdownMenuItem onClick={() => mutate("role-user")}>일반 사용자로 변경</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={() => mutate("status-activate")}>활성화</DropdownMenuItem>
				<DropdownMenuItem onClick={() => mutate("status-suspend")}>정지</DropdownMenuItem>
				<DropdownMenuItem onClick={() => mutate("status-delete")}>탈퇴 처리</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
