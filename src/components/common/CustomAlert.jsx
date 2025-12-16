"use client";

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useState, useCallback } from "react";
import { toast } from "sonner";

export function useCustomAlert() {
	const confirm = useCallback(async ({ title, description, confirmText = "확인", cancelText = "취소" }) => {
		return new Promise((resolve) => {
			const id = toast.custom((t) => (
				<div className="rounded-md border bg-background p-4 shadow">
					<div className="font-medium">{title}</div>
					<div className="mt-1 text-sm text-muted-foreground">{description}</div>
					<div className="mt-3 flex justify-end gap-2">
						<button className="btn btn-sm" onClick={() => { toast.dismiss(t); resolve(false); }}>{cancelText}</button>
						<button className="btn btn-sm btn-primary" onClick={() => { toast.dismiss(t); resolve(true); }}>{confirmText}</button>
					</div>
				</div>
			));
		});
	}, []);
	const notify = useCallback((message) => toast(message), []);
	return { confirm, notify };
}

export default function CustomAlert({ open, onOpenChange, title, description, confirmText = "확인", cancelText = "취소", onConfirm }) {
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{title}</AlertDialogTitle>
					<AlertDialogDescription>{description}</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>{cancelText}</AlertDialogCancel>
					<AlertDialogAction onClick={onConfirm}>{confirmText}</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
