"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Eye, Package, Truck, CheckCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function OrderManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isShippingModalOpen, setIsShippingModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [shippingInfo, setShippingInfo] = useState({
    trackingNumber: "",
    carrier: "",
    estimatedDelivery: "",
    notes: ""
  });
  const [orders] = useState([
    {
      id: "ORD-2024-001",
      customerName: "김바나나",
      customerId: "user_001",
      totalAmount: 25000,
      totalPoints: 2500,
      paymentMethod: "points",
      status: "pending",
      orderDate: "2024-12-20",
      items: 2,
      shippingAddress: "서울시 강남구"
    },
    {
      id: "ORD-2024-002",
      customerName: "이포인트",
      customerId: "user_002",
      totalAmount: 15000,
      totalPoints: 1500,
      paymentMethod: "points",
      status: "processing",
      orderDate: "2024-12-19",
      items: 1,
      shippingAddress: "부산시 해운대구"
    },
    {
      id: "ORD-2024-003",
      customerName: "박쇼핑",
      customerId: "user_003",
      totalAmount: 8000,
      totalPoints: 800,
      paymentMethod: "mixed",
      status: "shipped",
      orderDate: "2024-12-18",
      items: 3,
      shippingAddress: "대구시 수성구"
    },
    {
      id: "ORD-2024-004",
      customerName: "정브랜드",
      customerId: "user_004",
      totalAmount: 12000,
      totalPoints: 1200,
      paymentMethod: "points",
      status: "delivered",
      orderDate: "2024-12-17",
      items: 1,
      shippingAddress: "인천시 연수구"
    },
    {
      id: "ORD-2024-005",
      customerName: "최몰",
      customerId: "user_005",
      totalAmount: 5000,
      totalPoints: 500,
      paymentMethod: "points",
      status: "cancelled",
      orderDate: "2024-12-16",
      items: 1,
      shippingAddress: "광주시 서구"
    }
  ]);

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: "결제대기", variant: "secondary", icon: Package },
      processing: { label: "주문확인", variant: "default", icon: Package },
      shipped: { label: "배송중", variant: "default", icon: Truck },
      delivered: { label: "배송완료", variant: "default", icon: CheckCircle },
      cancelled: { label: "주문취소", variant: "destructive", icon: Package }
    };
    return statusMap[status] || { label: status, variant: "secondary", icon: Package };
  };

  const getPaymentMethodBadge = (method) => {
    const methodMap = {
      points: { label: "포인트", variant: "default" },
      mixed: { label: "혼합결제", variant: "secondary" },
      card: { label: "카드", variant: "outline" }
    };
    return methodMap[method] || { label: method, variant: "secondary" };
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase()) ||
      order.customerId.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsViewModalOpen(true);
  };

  const handleShippingManagement = (order) => {
    setSelectedOrder(order);
    setShippingInfo({
      trackingNumber: order.trackingNumber || "",
      carrier: order.carrier || "",
      estimatedDelivery: order.estimatedDelivery || "",
      notes: order.notes || ""
    });
    setIsShippingModalOpen(true);
  };

  const handleUpdateShipping = () => {
    console.log("배송 정보 업데이트:", selectedOrder.id, shippingInfo);
    // 실제 API 호출로 배송 정보 업데이트
    setIsShippingModalOpen(false);
    setSelectedOrder(null);
  };

  const handleStatusChange = (orderId, newStatus) => {
    console.log("주문 상태 변경:", orderId, newStatus);
    // 실제 API 호출로 주문 상태 변경
  };

  const handleInputChange = (field, value) => {
    setShippingInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">전체 주문</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground">
              오늘: {orders.filter(o => o.orderDate === "2024-12-20").length}건
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 매출</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₩{orders.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              포인트: {orders.reduce((sum, o) => sum + o.totalPoints, 0).toLocaleString()}P
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">처리 대기</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.filter(o => o.status === 'pending').length}</div>
            <p className="text-xs text-muted-foreground">
              주문 확인 필요
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">배송중</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.filter(o => o.status === 'shipped').length}</div>
            <p className="text-xs text-muted-foreground">
              배송 추적 가능
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 필터 및 검색 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Input 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            placeholder="주문번호/고객명/고객ID 검색" 
            className="w-64" 
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="상태" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="pending">결제대기</SelectItem>
              <SelectItem value="processing">주문확인</SelectItem>
              <SelectItem value="shipped">배송중</SelectItem>
              <SelectItem value="delivered">배송완료</SelectItem>
              <SelectItem value="cancelled">주문취소</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Search className="h-4 w-4 mr-2" />
            검색
          </Button>
        </div>
      </div>

      {/* 주문 테이블 */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>주문번호</TableHead>
            <TableHead>고객명</TableHead>
            <TableHead>고객ID</TableHead>
            <TableHead>주문금액</TableHead>
            <TableHead>포인트</TableHead>
            <TableHead>결제방법</TableHead>
            <TableHead>상품 수</TableHead>
            <TableHead>상태</TableHead>
            <TableHead>주문일</TableHead>
            <TableHead className="text-right">액션</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredOrders.map((order) => {
            const statusInfo = getStatusBadge(order.status);
            const paymentInfo = getPaymentMethodBadge(order.paymentMethod);
            const StatusIcon = statusInfo.icon;
            return (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customerName}</TableCell>
                <TableCell className="text-muted-foreground">{order.customerId}</TableCell>
                <TableCell>₩{order.totalAmount.toLocaleString()}</TableCell>
                <TableCell className="text-blue-600 font-semibold">
                  {order.totalPoints.toLocaleString()}P
                </TableCell>
                <TableCell>
                  <Badge variant={paymentInfo.variant}>
                    {paymentInfo.label}
                  </Badge>
                </TableCell>
                <TableCell>{order.items}개</TableCell>
                <TableCell>
                  <Badge variant={statusInfo.variant} className="flex items-center gap-1 w-fit">
                    <StatusIcon className="h-3 w-3" />
                    {statusInfo.label}
                  </Badge>
                </TableCell>
                <TableCell>{order.orderDate}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleViewOrder(order)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleShippingManagement(order)}>
                      <Package className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* 주문 보기 모달 */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>주문 상세 정보</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              {/* 주문 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">주문번호</Label>
                  <p className="text-lg font-semibold">{selectedOrder.id}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">주문일</Label>
                  <p className="text-lg">{selectedOrder.orderDate}</p>
                </div>
              </div>

              {/* 고객 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">고객명</Label>
                  <p className="text-lg">{selectedOrder.customerName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">고객ID</Label>
                  <p className="text-lg text-muted-foreground">{selectedOrder.customerId}</p>
                </div>
              </div>

              {/* 결제 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium">주문금액</Label>
                  <p className="text-lg">₩{selectedOrder.totalAmount.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">포인트</Label>
                  <p className="text-lg text-blue-600 font-semibold">{selectedOrder.totalPoints.toLocaleString()}P</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">결제방법</Label>
                  <Badge variant={selectedOrder.paymentMethod === "points" ? "default" : "secondary"}>
                    {selectedOrder.paymentMethod === "points" ? "포인트" : "혼합결제"}
                  </Badge>
                </div>
              </div>

              {/* 주문 상태 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">주문 상태</Label>
                  <div className="mt-1">
                    <Badge variant={selectedOrder.status === "pending" ? "secondary" : "default"}>
                      {selectedOrder.status === "pending" ? "결제대기" : 
                       selectedOrder.status === "processing" ? "주문확인" :
                       selectedOrder.status === "shipped" ? "배송중" :
                       selectedOrder.status === "delivered" ? "배송완료" : "주문취소"}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium">상품 수</Label>
                  <p className="text-lg">{selectedOrder.items}개</p>
                </div>
              </div>

              {/* 배송 주소 */}
              <div>
                <Label className="text-sm font-medium">배송 주소</Label>
                <p className="text-lg">{selectedOrder.shippingAddress}</p>
              </div>

              {/* 주문 상품 목록 (더미 데이터) */}
              <div>
                <Label className="text-sm font-medium">주문 상품</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">바나나 브랜드 후드티</p>
                      <p className="text-sm text-muted-foreground">SKU: BN-HOOD-001</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₩25,000</p>
                      <p className="text-sm text-blue-600">2,500P</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">바나나 로고 머그컵</p>
                      <p className="text-sm text-muted-foreground">SKU: BN-MUG-002</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₩15,000</p>
                      <p className="text-sm text-blue-600">1,500P</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
                  닫기
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 배송 관리 모달 */}
      <Dialog open={isShippingModalOpen} onOpenChange={setIsShippingModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>배송 관리</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">주문번호</Label>
                  <p className="text-lg font-semibold">{selectedOrder.id}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">고객명</Label>
                  <p className="text-lg">{selectedOrder.customerName}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="trackingNumber">송장번호</Label>
                  <Input
                    id="trackingNumber"
                    value={shippingInfo.trackingNumber}
                    onChange={(e) => handleInputChange('trackingNumber', e.target.value)}
                    placeholder="송장번호를 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="carrier">택배사</Label>
                  <Select value={shippingInfo.carrier} onValueChange={(value) => handleInputChange('carrier', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="택배사 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cj">CJ대한통운</SelectItem>
                      <SelectItem value="hanjin">한진택배</SelectItem>
                      <SelectItem value="lotte">롯데택배</SelectItem>
                      <SelectItem value="korex">로젠택배</SelectItem>
                      <SelectItem value="cupost">CU편의점택배</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimatedDelivery">예상 배송일</Label>
                <Input
                  id="estimatedDelivery"
                  type="date"
                  value={shippingInfo.estimatedDelivery}
                  onChange={(e) => handleInputChange('estimatedDelivery', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shippingNotes">배송 메모</Label>
                <Textarea
                  id="shippingNotes"
                  value={shippingInfo.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="배송 관련 메모를 입력하세요"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsShippingModalOpen(false)}>
                  취소
                </Button>
                <Button onClick={handleUpdateShipping}>
                  배송 정보 업데이트
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
