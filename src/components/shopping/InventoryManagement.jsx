"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, AlertTriangle, CheckCircle, Package, TrendingUp, TrendingDown } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function InventoryManagement() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isInboundModalOpen, setIsInboundModalOpen] = useState(false);
  const [isOutboundModalOpen, setIsOutboundModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [inboundData, setInboundData] = useState({
    quantity: 0,
    reason: "",
    supplier: "",
    notes: ""
  });
  const [outboundData, setOutboundData] = useState({
    quantity: 0,
    reason: "",
    orderId: "",
    notes: ""
  });
  const [inventory] = useState([
    {
      id: 1,
      productName: "바나나 브랜드 후드티",
      sku: "BN-HOOD-001",
      category: "의류",
      currentStock: 15,
      minStock: 10,
      maxStock: 100,
      status: "in_stock",
      lastUpdated: "2024-12-20",
      sales: 125,
      trend: "up"
    },
    {
      id: 2,
      productName: "바나나 로고 머그컵",
      sku: "BN-MUG-002",
      category: "생활용품",
      currentStock: 5,
      minStock: 5,
      maxStock: 50,
      status: "low_stock",
      lastUpdated: "2024-12-19",
      sales: 89,
      trend: "up"
    },
    {
      id: 3,
      productName: "바나나 키링 세트",
      sku: "BN-KEY-003",
      category: "액세서리",
      currentStock: 0,
      minStock: 20,
      maxStock: 200,
      status: "out_of_stock",
      lastUpdated: "2024-12-18",
      sales: 45,
      trend: "down"
    },
    {
      id: 4,
      productName: "바나나 브랜드 스티커팩",
      sku: "BN-STK-004",
      category: "액세서리",
      currentStock: 25,
      minStock: 15,
      maxStock: 80,
      status: "in_stock",
      lastUpdated: "2024-12-20",
      sales: 200,
      trend: "up"
    },
    {
      id: 5,
      productName: "바나나 로고 에코백",
      sku: "BN-BAG-005",
      category: "생활용품",
      currentStock: 8,
      minStock: 10,
      maxStock: 60,
      status: "low_stock",
      lastUpdated: "2024-12-19",
      sales: 67,
      trend: "stable"
    }
  ]);

  const getStatusBadge = (status) => {
    const statusMap = {
      in_stock: { label: "재고충분", variant: "default", icon: CheckCircle },
      low_stock: { label: "재고부족", variant: "secondary", icon: AlertTriangle },
      out_of_stock: { label: "품절", variant: "destructive", icon: AlertTriangle }
    };
    return statusMap[status] || { label: status, variant: "secondary", icon: CheckCircle };
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-green-500" />;
      case "down": return <TrendingDown className="h-4 w-4 text-red-500" />;
      default: return <div className="h-4 w-4" />;
    }
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = 
      item.productName.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleInbound = (item) => {
    setSelectedItem(item);
    setInboundData({
      quantity: 0,
      reason: "",
      supplier: "",
      notes: ""
    });
    setIsInboundModalOpen(true);
  };

  const handleOutbound = (item) => {
    setSelectedItem(item);
    setOutboundData({
      quantity: 0,
      reason: "",
      orderId: "",
      notes: ""
    });
    setIsOutboundModalOpen(true);
  };

  const handleInboundSubmit = () => {
    console.log("입고 처리:", selectedItem.id, inboundData);
    // 실제 API 호출로 입고 처리
    setIsInboundModalOpen(false);
    setSelectedItem(null);
  };

  const handleOutboundSubmit = () => {
    console.log("출고 처리:", selectedItem.id, outboundData);
    // 실제 API 호출로 출고 처리
    setIsOutboundModalOpen(false);
    setSelectedItem(null);
  };

  const handleInboundInputChange = (field, value) => {
    setInboundData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOutboundInputChange = (field, value) => {
    setOutboundData(prev => ({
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
            <CardTitle className="text-sm font-medium">전체 상품</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">
              재고충분: {inventory.filter(i => i.status === 'in_stock').length}개
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">재고부족</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {inventory.filter(i => i.status === 'low_stock').length}
            </div>
            <p className="text-xs text-muted-foreground">
              보충 필요
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">품절 상품</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {inventory.filter(i => i.status === 'out_of_stock').length}
            </div>
            <p className="text-xs text-muted-foreground">
              긴급 보충 필요
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 재고</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {inventory.reduce((sum, i) => sum + i.currentStock, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              전체 재고 수량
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
            placeholder="상품명/SKU/카테고리 검색" 
            className="w-64" 
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="상태" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="in_stock">재고충분</SelectItem>
              <SelectItem value="low_stock">재고부족</SelectItem>
              <SelectItem value="out_of_stock">품절</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Search className="h-4 w-4 mr-2" />
            검색
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <TrendingUp className="h-4 w-4 mr-2" />
            입고
          </Button>
          <Button variant="outline">
            <TrendingDown className="h-4 w-4 mr-2" />
            출고
          </Button>
          <Button>
            <Package className="h-4 w-4 mr-2" />
            재고 조정
          </Button>
        </div>
      </div>

      {/* 재고 테이블 */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상품명</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>카테고리</TableHead>
            <TableHead>현재재고</TableHead>
            <TableHead>최소재고</TableHead>
            <TableHead>최대재고</TableHead>
            <TableHead>상태</TableHead>
            <TableHead>판매량</TableHead>
            <TableHead>추이</TableHead>
            <TableHead>최종업데이트</TableHead>
            <TableHead className="text-right">액션</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredInventory.map((item) => {
            const statusInfo = getStatusBadge(item.status);
            const StatusIcon = statusInfo.icon;
            return (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.productName}</TableCell>
                <TableCell>{item.sku}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell className={item.currentStock <= item.minStock ? "text-red-600 font-semibold" : ""}>
                  {item.currentStock}
                </TableCell>
                <TableCell>{item.minStock}</TableCell>
                <TableCell>{item.maxStock}</TableCell>
                <TableCell>
                  <Badge variant={statusInfo.variant} className="flex items-center gap-1 w-fit">
                    <StatusIcon className="h-3 w-3" />
                    {statusInfo.label}
                  </Badge>
                </TableCell>
                <TableCell>{item.sales}</TableCell>
                <TableCell>
                  {getTrendIcon(item.trend)}
                </TableCell>
                <TableCell>{item.lastUpdated}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleInbound(item)}>
                      입고
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleOutbound(item)}>
                      출고
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {/* 입고 모달 */}
      <Dialog open={isInboundModalOpen} onOpenChange={setIsInboundModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>상품 입고</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">상품명</Label>
                  <p className="text-lg font-semibold">{selectedItem.productName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">SKU</Label>
                  <p className="text-lg">{selectedItem.sku}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">현재 재고</Label>
                  <p className="text-lg">{selectedItem.currentStock}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">최대 재고</Label>
                  <p className="text-lg">{selectedItem.maxStock}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="inboundQuantity">입고 수량</Label>
                  <Input
                    id="inboundQuantity"
                    type="number"
                    min="1"
                    max={selectedItem.maxStock - selectedItem.currentStock}
                    value={inboundData.quantity}
                    onChange={(e) => handleInboundInputChange('quantity', parseInt(e.target.value) || 0)}
                    placeholder="입고할 수량을 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inboundReason">입고 사유</Label>
                  <Input
                    id="inboundReason"
                    value={inboundData.reason}
                    onChange={(e) => handleInboundInputChange('reason', e.target.value)}
                    placeholder="입고 사유를 입력하세요"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="inboundSupplier">공급업체</Label>
                  <Input
                    id="inboundSupplier"
                    value={inboundData.supplier}
                    onChange={(e) => handleInboundInputChange('supplier', e.target.value)}
                    placeholder="공급업체명을 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inboundNotes">메모</Label>
                  <Input
                    id="inboundNotes"
                    value={inboundData.notes}
                    onChange={(e) => handleInboundInputChange('notes', e.target.value)}
                    placeholder="추가 메모를 입력하세요"
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <Label className="text-sm font-medium text-blue-800">입고 후 예상 재고</Label>
                </div>
                <p className="text-lg font-semibold text-blue-900">
                  {selectedItem.currentStock + inboundData.quantity}개
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsInboundModalOpen(false)}>
                  취소
                </Button>
                <Button onClick={handleInboundSubmit}>
                  입고 처리
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 출고 모달 */}
      <Dialog open={isOutboundModalOpen} onOpenChange={setIsOutboundModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>상품 출고</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">상품명</Label>
                  <p className="text-lg font-semibold">{selectedItem.productName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">SKU</Label>
                  <p className="text-lg">{selectedItem.sku}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">현재 재고</Label>
                  <p className="text-lg">{selectedItem.currentStock}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">최소 재고</Label>
                  <p className="text-lg">{selectedItem.minStock}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="outboundQuantity">출고 수량</Label>
                  <Input
                    id="outboundQuantity"
                    type="number"
                    min="1"
                    max={selectedItem.currentStock}
                    value={outboundData.quantity}
                    onChange={(e) => handleOutboundInputChange('quantity', parseInt(e.target.value) || 0)}
                    placeholder="출고할 수량을 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="outboundReason">출고 사유</Label>
                  <Input
                    id="outboundReason"
                    value={outboundData.reason}
                    onChange={(e) => handleOutboundInputChange('reason', e.target.value)}
                    placeholder="출고 사유를 입력하세요"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="outboundOrderId">주문번호</Label>
                  <Input
                    id="outboundOrderId"
                    value={outboundData.orderId}
                    onChange={(e) => handleOutboundInputChange('orderId', e.target.value)}
                    placeholder="관련 주문번호를 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="outboundNotes">메모</Label>
                  <Input
                    id="outboundNotes"
                    value={outboundData.notes}
                    onChange={(e) => handleOutboundInputChange('notes', e.target.value)}
                    placeholder="추가 메모를 입력하세요"
                  />
                </div>
              </div>

              <div className={`p-4 rounded-lg ${selectedItem.currentStock - outboundData.quantity < selectedItem.minStock ? 'bg-red-50' : 'bg-green-50'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className={`h-5 w-5 ${selectedItem.currentStock - outboundData.quantity < selectedItem.minStock ? 'text-red-600' : 'text-green-600'}`} />
                  <Label className={`text-sm font-medium ${selectedItem.currentStock - outboundData.quantity < selectedItem.minStock ? 'text-red-800' : 'text-green-800'}`}>
                    출고 후 예상 재고
                  </Label>
                </div>
                <p className={`text-lg font-semibold ${selectedItem.currentStock - outboundData.quantity < selectedItem.minStock ? 'text-red-900' : 'text-green-900'}`}>
                  {selectedItem.currentStock - outboundData.quantity}개
                </p>
                {selectedItem.currentStock - outboundData.quantity < selectedItem.minStock && (
                  <p className="text-sm text-red-700 mt-1">
                    ⚠️ 최소 재고보다 낮아집니다!
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsOutboundModalOpen(false)}>
                  취소
                </Button>
                <Button onClick={handleOutboundSubmit}>
                  출고 처리
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}