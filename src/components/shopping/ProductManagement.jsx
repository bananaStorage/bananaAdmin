"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Search, Edit, Trash2, Eye, Star, StarOff } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export default function ProductManagement() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    category: "",
    price: 0,
    pointPrice: 0,
    stock: 0,
    minStock: 0,
    maxStock: 0,
    status: "active",
    featured: false,
    description: ""
  });
  const [products] = useState([
    {
      id: 1,
      name: "바나나 브랜드 후드티",
      sku: "BN-HOOD-001",
      category: "의류",
      price: 25000,
      pointPrice: 2500,
      stock: 50,
      status: "active",
      featured: true,
      sales: 125,
      createdAt: "2024-12-15"
    },
    {
      id: 2,
      name: "바나나 로고 머그컵",
      sku: "BN-MUG-002",
      category: "생활용품",
      price: 15000,
      pointPrice: 1500,
      stock: 30,
      status: "active",
      featured: false,
      sales: 89,
      createdAt: "2024-12-10"
    },
    {
      id: 3,
      name: "바나나 키링 세트",
      sku: "BN-KEY-003",
      category: "액세서리",
      price: 8000,
      pointPrice: 800,
      stock: 0,
      status: "inactive",
      featured: false,
      sales: 45,
      createdAt: "2024-12-05"
    },
    {
      id: 4,
      name: "바나나 브랜드 스티커팩",
      sku: "BN-STK-004",
      category: "액세서리",
      price: 5000,
      pointPrice: 500,
      stock: 100,
      status: "active",
      featured: true,
      sales: 200,
      createdAt: "2024-11-28"
    },
    {
      id: 5,
      name: "바나나 로고 에코백",
      sku: "BN-BAG-005",
      category: "생활용품",
      price: 12000,
      pointPrice: 1200,
      stock: 25,
      status: "active",
      featured: false,
      sales: 67,
      createdAt: "2024-11-20"
    }
  ]);

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { label: "판매중", variant: "default" },
      inactive: { label: "판매중단", variant: "secondary" },
      draft: { label: "임시저장", variant: "outline" }
    };
    return statusMap[status] || { label: status, variant: "secondary" };
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || product.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = ["all", ...new Set(products.map(p => p.category))];

  const handleAddProduct = () => {
    console.log("새 상품 등록:", newProduct);
    // 실제 API 호출로 상품 등록
    setIsAddModalOpen(false);
    // 폼 초기화
    setNewProduct({
      name: "",
      sku: "",
      category: "",
      price: 0,
      pointPrice: 0,
      stock: 0,
      minStock: 0,
      maxStock: 0,
      status: "active",
      featured: false,
      description: ""
    });
  };

  const handleInputChange = (field, value) => {
    setNewProduct(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setIsViewModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setNewProduct({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      pointPrice: product.pointPrice,
      stock: product.stock,
      minStock: product.minStock || 0,
      maxStock: product.maxStock || 0,
      status: product.status,
      featured: product.featured,
      description: product.description || ""
    });
    setIsEditModalOpen(true);
  };

  const handleDeleteProduct = (product) => {
    if (confirm(`"${product.name}" 상품을 삭제하시겠습니까?`)) {
      console.log("상품 삭제:", product);
      // 실제 API 호출로 상품 삭제
    }
  };

  const handleUpdateProduct = () => {
    console.log("상품 수정:", selectedProduct.id, newProduct);
    // 실제 API 호출로 상품 수정
    setIsEditModalOpen(false);
    setSelectedProduct(null);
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
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground">
              판매중: {products.filter(p => p.status === 'active').length}개
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 매출</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₩{products.reduce((sum, p) => sum + (p.price * p.sales), 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              포인트: {products.reduce((sum, p) => sum + (p.pointPrice * p.sales), 0).toLocaleString()}P
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">품절 상품</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.filter(p => p.stock === 0).length}</div>
            <p className="text-xs text-muted-foreground">
              재고 보충 필요
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">추천 상품</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.filter(p => p.featured).length}</div>
            <p className="text-xs text-muted-foreground">
              메인 노출 상품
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
            placeholder="상품명/SKU 검색" 
            className="w-64" 
          />
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="카테고리" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat === "all" ? "전체" : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="상태" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="active">판매중</SelectItem>
              <SelectItem value="inactive">판매중단</SelectItem>
              <SelectItem value="draft">임시저장</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Search className="h-4 w-4 mr-2" />
            검색
          </Button>
        </div>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              상품 등록
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>새 상품 등록</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productName">상품명</Label>
                  <Input
                    id="productName"
                    value={newProduct.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="상품명을 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productSku">SKU</Label>
                  <Input
                    id="productSku"
                    value={newProduct.sku}
                    onChange={(e) => handleInputChange('sku', e.target.value)}
                    placeholder="예: BN-HOOD-001"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productCategory">카테고리</Label>
                  <Select value={newProduct.category} onValueChange={(value) => handleInputChange('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="카테고리 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="의류">의류</SelectItem>
                      <SelectItem value="생활용품">생활용품</SelectItem>
                      <SelectItem value="액세서리">액세서리</SelectItem>
                      <SelectItem value="기타">기타</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productStatus">상태</Label>
                  <Select value={newProduct.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="상태 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">판매중</SelectItem>
                      <SelectItem value="inactive">판매중단</SelectItem>
                      <SelectItem value="draft">임시저장</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productPrice">가격 (원)</Label>
                  <Input
                    id="productPrice"
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => handleInputChange('price', parseInt(e.target.value) || 0)}
                    placeholder="25000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productPointPrice">포인트 가격</Label>
                  <Input
                    id="productPointPrice"
                    type="number"
                    value={newProduct.pointPrice}
                    onChange={(e) => handleInputChange('pointPrice', parseInt(e.target.value) || 0)}
                    placeholder="2500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="productStock">재고</Label>
                  <Input
                    id="productStock"
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => handleInputChange('stock', parseInt(e.target.value) || 0)}
                    placeholder="50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productMinStock">최소 재고</Label>
                  <Input
                    id="productMinStock"
                    type="number"
                    value={newProduct.minStock}
                    onChange={(e) => handleInputChange('minStock', parseInt(e.target.value) || 0)}
                    placeholder="10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productMaxStock">최대 재고</Label>
                  <Input
                    id="productMaxStock"
                    type="number"
                    value={newProduct.maxStock}
                    onChange={(e) => handleInputChange('maxStock', parseInt(e.target.value) || 0)}
                    placeholder="100"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="productDescription">상품 설명</Label>
                <Textarea
                  id="productDescription"
                  value={newProduct.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="상품에 대한 설명을 입력하세요"
                  rows={3}
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="productFeatured"
                  checked={newProduct.featured}
                  onCheckedChange={(checked) => handleInputChange('featured', checked)}
                />
                <Label htmlFor="productFeatured">추천 상품으로 설정</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                  취소
                </Button>
                <Button onClick={handleAddProduct}>
                  상품 등록
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* 상품 보기 모달 */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>상품 상세 정보</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">상품명</Label>
                  <p className="text-lg font-semibold">{selectedProduct.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">SKU</Label>
                  <p className="text-lg">{selectedProduct.sku}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">카테고리</Label>
                  <p className="text-lg">{selectedProduct.category}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">상태</Label>
                  <Badge variant={selectedProduct.status === "active" ? "default" : "secondary"}>
                    {selectedProduct.status === "active" ? "판매중" : "판매중단"}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">가격</Label>
                  <p className="text-lg">₩{selectedProduct.price.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">포인트 가격</Label>
                  <p className="text-lg text-blue-600 font-semibold">{selectedProduct.pointPrice.toLocaleString()}P</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium">현재 재고</Label>
                  <p className="text-lg">{selectedProduct.stock}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">판매량</Label>
                  <p className="text-lg">{selectedProduct.sales}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">추천 상품</Label>
                  <p className="text-lg">
                    {selectedProduct.featured ? (
                      <Star className="h-5 w-5 text-yellow-500 fill-current" />
                    ) : (
                      <StarOff className="h-5 w-5 text-gray-400" />
                    )}
                  </p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">상품 설명</Label>
                <p className="text-lg">{selectedProduct.description || "설명이 없습니다."}</p>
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

      {/* 상품 수정 모달 */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>상품 수정</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editProductName">상품명</Label>
                <Input
                  id="editProductName"
                  value={newProduct.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="상품명을 입력하세요"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editProductSku">SKU</Label>
                <Input
                  id="editProductSku"
                  value={newProduct.sku}
                  onChange={(e) => handleInputChange('sku', e.target.value)}
                  placeholder="예: BN-HOOD-001"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editProductCategory">카테고리</Label>
                <Select value={newProduct.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="의류">의류</SelectItem>
                    <SelectItem value="생활용품">생활용품</SelectItem>
                    <SelectItem value="액세서리">액세서리</SelectItem>
                    <SelectItem value="기타">기타</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editProductStatus">상태</Label>
                <Select value={newProduct.status} onValueChange={(value) => handleInputChange('status', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="상태 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">판매중</SelectItem>
                    <SelectItem value="inactive">판매중단</SelectItem>
                    <SelectItem value="draft">임시저장</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editProductPrice">가격 (원)</Label>
                <Input
                  id="editProductPrice"
                  type="number"
                  value={newProduct.price}
                  onChange={(e) => handleInputChange('price', parseInt(e.target.value) || 0)}
                  placeholder="25000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editProductPointPrice">포인트 가격</Label>
                <Input
                  id="editProductPointPrice"
                  type="number"
                  value={newProduct.pointPrice}
                  onChange={(e) => handleInputChange('pointPrice', parseInt(e.target.value) || 0)}
                  placeholder="2500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="editProductStock">재고</Label>
                <Input
                  id="editProductStock"
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => handleInputChange('stock', parseInt(e.target.value) || 0)}
                  placeholder="50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editProductMinStock">최소 재고</Label>
                <Input
                  id="editProductMinStock"
                  type="number"
                  value={newProduct.minStock}
                  onChange={(e) => handleInputChange('minStock', parseInt(e.target.value) || 0)}
                  placeholder="10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editProductMaxStock">최대 재고</Label>
                <Input
                  id="editProductMaxStock"
                  type="number"
                  value={newProduct.maxStock}
                  onChange={(e) => handleInputChange('maxStock', parseInt(e.target.value) || 0)}
                  placeholder="100"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="editProductDescription">상품 설명</Label>
              <Textarea
                id="editProductDescription"
                value={newProduct.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="상품에 대한 설명을 입력하세요"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="editProductFeatured"
                checked={newProduct.featured}
                onCheckedChange={(checked) => handleInputChange('featured', checked)}
              />
              <Label htmlFor="editProductFeatured">추천 상품으로 설정</Label>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
                취소
              </Button>
              <Button onClick={handleUpdateProduct}>
                수정 완료
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 상품 테이블 */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상품명</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>카테고리</TableHead>
            <TableHead>가격</TableHead>
            <TableHead>포인트</TableHead>
            <TableHead>재고</TableHead>
            <TableHead>상태</TableHead>
            <TableHead>추천</TableHead>
            <TableHead>판매량</TableHead>
            <TableHead className="text-right">액션</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredProducts.map((product) => {
            const statusInfo = getStatusBadge(product.status);
            return (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.sku}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>₩{product.price.toLocaleString()}</TableCell>
                <TableCell className="text-blue-600 font-semibold">
                  {product.pointPrice.toLocaleString()}P
                </TableCell>
                <TableCell className={product.stock === 0 ? "text-red-600 font-semibold" : ""}>
                  {product.stock}
                </TableCell>
                <TableCell>
                  <Badge variant={statusInfo.variant}>
                    {statusInfo.label}
                  </Badge>
                </TableCell>
                <TableCell>
                  {product.featured ? (
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  ) : (
                    <StarOff className="h-4 w-4 text-gray-400" />
                  )}
                </TableCell>
                <TableCell>{product.sales}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleViewProduct(product)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleEditProduct(product)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteProduct(product)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
