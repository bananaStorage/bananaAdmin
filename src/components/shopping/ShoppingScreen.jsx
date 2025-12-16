"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductManagement from "@/components/shopping/ProductManagement";
import OrderManagement from "@/components/shopping/OrderManagement";
import InventoryManagement from "@/components/shopping/InventoryManagement";
import MallSettings from "@/components/shopping/MallSettings";

export default function ShoppingScreen() {
  const [activeTab, setActiveTab] = useState("products");

  return (
    <main className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">자체 브랜드 쇼핑몰 관리</h1>
        <div className="text-sm text-muted-foreground">
          앱 내 포인트 쇼핑몰 운영 관리
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="products">상품 관리</TabsTrigger>
          <TabsTrigger value="orders">주문 관리</TabsTrigger>
          <TabsTrigger value="inventory">재고 관리</TabsTrigger>
          <TabsTrigger value="settings">몰 설정</TabsTrigger>
        </TabsList>
        
        <TabsContent value="products">
          <Card>
            <CardHeader>
              <CardTitle>상품 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <ProductManagement />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>주문 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderManagement />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>재고 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <InventoryManagement />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>몰 설정</CardTitle>
            </CardHeader>
            <CardContent>
              <MallSettings />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
