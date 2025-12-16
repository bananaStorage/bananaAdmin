"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function UserTrendChart() {
	const [chartType, setChartType] = useState("line");
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const loadData = async () => {
			setLoading(true);
			try {
				// 실제 API 호출 (백엔드 Analytics API 연동)
				console.log("🔍 사용자 추이 데이터 로딩 시작");
				const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/analytics/user-trends?months=12`, {
					credentials: "include",
					cache: "no-store",
				});
				if (res.ok) {
					const json = await res.json();
					console.log("✅ 사용자 추이 응답:", json);
					setData(json?.data || []); // 백엔드 API 응답 형식에 맞춰 수정
				} else {
					console.error("❌ 사용자 추이 API 호출 실패:", res.status);
					// API가 없을 때 더미 데이터 사용
					setData([
						{ month: '1월', users: 120, newUsers: 80, activeUsers: 100 },
						{ month: '2월', users: 190, newUsers: 70, activeUsers: 150 },
						{ month: '3월', users: 300, newUsers: 110, activeUsers: 250 },
						{ month: '4월', users: 500, newUsers: 200, activeUsers: 400 },
						{ month: '5월', users: 800, newUsers: 300, activeUsers: 650 },
						{ month: '6월', users: 1200, newUsers: 400, activeUsers: 950 },
						{ month: '7월', users: 1500, newUsers: 300, activeUsers: 1200 },
						{ month: '8월', users: 1800, newUsers: 300, activeUsers: 1450 },
						{ month: '9월', users: 2100, newUsers: 300, activeUsers: 1700 },
						{ month: '10월', users: 2500, newUsers: 400, activeUsers: 2000 },
						{ month: '11월', users: 2800, newUsers: 300, activeUsers: 2300 },
						{ month: '12월', users: 3200, newUsers: 400, activeUsers: 2700 },
					]);
				}
			} catch (e) {
				console.error("사용자 추이 데이터 로딩 실패:", e);
				// 에러 시 더미 데이터 사용
				setData([
					{ month: '1월', users: 120, newUsers: 80, activeUsers: 100 },
					{ month: '2월', users: 190, newUsers: 70, activeUsers: 150 },
					{ month: '3월', users: 300, newUsers: 110, activeUsers: 250 },
					{ month: '4월', users: 500, newUsers: 200, activeUsers: 400 },
					{ month: '5월', users: 800, newUsers: 300, activeUsers: 650 },
					{ month: '6월', users: 1200, newUsers: 400, activeUsers: 950 },
				]);
			} finally {
				setLoading(false);
			}
		};
		loadData();
	}, []);

	const renderChart = () => {
		if (loading) {
			return (
				<div className="w-full h-80 flex items-center justify-center">
					<div className="text-muted-foreground">차트 로딩 중...</div>
				</div>
			);
		}

		const commonProps = {
			data,
			margin: { top: 5, right: 30, left: 20, bottom: 5 }
		};

		switch (chartType) {
			case "area":
				return (
					<ResponsiveContainer width="100%" height="100%">
						<AreaChart {...commonProps}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="month" />
							<YAxis />
							<Tooltip 
								formatter={(value, name) => [
									`${value.toLocaleString()}명`, 
									name === 'users' ? '총 사용자' : 
									name === 'newUsers' ? '신규 사용자' : '활성 사용자'
								]}
							/>
							<Area 
								type="monotone" 
								dataKey="users" 
								stackId="1" 
								stroke="#8884d8" 
								fill="#8884d8" 
								fillOpacity={0.6}
							/>
							<Area 
								type="monotone" 
								dataKey="newUsers" 
								stackId="2" 
								stroke="#82ca9d" 
								fill="#82ca9d" 
								fillOpacity={0.6}
							/>
						</AreaChart>
					</ResponsiveContainer>
				);

			case "bar":
				return (
					<ResponsiveContainer width="100%" height="100%">
						<BarChart {...commonProps}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="month" />
							<YAxis />
							<Tooltip 
								formatter={(value, name) => [
									`${value.toLocaleString()}명`, 
									name === 'users' ? '총 사용자' : 
									name === 'newUsers' ? '신규 사용자' : '활성 사용자'
								]}
							/>
							<Bar dataKey="users" fill="#8884d8" />
							<Bar dataKey="newUsers" fill="#82ca9d" />
							<Bar dataKey="activeUsers" fill="#ffc658" />
						</BarChart>
					</ResponsiveContainer>
				);

			default: // line
				return (
					<ResponsiveContainer width="100%" height="100%">
						<LineChart {...commonProps}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="month" />
							<YAxis />
							<Tooltip 
								formatter={(value, name) => [
									`${value.toLocaleString()}명`, 
									name === 'users' ? '총 사용자' : 
									name === 'newUsers' ? '신규 사용자' : '활성 사용자'
								]}
							/>
							<Line 
								type="monotone" 
								dataKey="users" 
								stroke="#8884d8" 
								strokeWidth={3}
								dot={{ fill: '#8884d8', strokeWidth: 2, r: 5 }}
								name="총 사용자"
							/>
							<Line 
								type="monotone" 
								dataKey="newUsers" 
								stroke="#82ca9d" 
								strokeWidth={3}
								dot={{ fill: '#82ca9d', strokeWidth: 2, r: 5 }}
								name="신규 사용자"
							/>
							<Line 
								type="monotone" 
								dataKey="activeUsers" 
								stroke="#ffc658" 
								strokeWidth={3}
								dot={{ fill: '#ffc658', strokeWidth: 2, r: 5 }}
								name="활성 사용자"
							/>
						</LineChart>
					</ResponsiveContainer>
				);
		}
	};

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center justify-between">
					<CardTitle>사용자 추이</CardTitle>
					<Select value={chartType} onValueChange={setChartType}>
						<SelectTrigger className="w-32">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="line">라인</SelectItem>
							<SelectItem value="area">영역</SelectItem>
							<SelectItem value="bar">바</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</CardHeader>
			<CardContent>
				<div className="w-full h-80">
					{renderChart()}
				</div>
				{/* 범례 */}
				<div className="flex justify-center gap-6 mt-4 text-sm">
					<div className="flex items-center gap-2">
						<div className="w-3 h-3 bg-[#8884d8] rounded-full"></div>
						<span>총 사용자</span>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-3 h-3 bg-[#82ca9d] rounded-full"></div>
						<span>신규 사용자</span>
					</div>
					<div className="flex items-center gap-2">
						<div className="w-3 h-3 bg-[#ffc658] rounded-full"></div>
						<span>활성 사용자</span>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
