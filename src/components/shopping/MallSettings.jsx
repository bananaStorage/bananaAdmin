"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Save, Upload, Settings, ShoppingCart, CreditCard } from "lucide-react";

export default function MallSettings() {
  const [settings, setSettings] = useState({
    mallName: "바나나 브랜드 쇼핑몰",
    mallDescription: "앱 내 포인트로 구매할 수 있는 프리미엄 브랜드 상품",
    logo: "",
    pointRate: 0.1, // 포인트 환율 (10%)
    minOrderAmount: 5000,
    freeShippingThreshold: 30000,
    shippingFee: 3000,
    isActive: true,
    allowMixedPayment: true,
    autoConfirmOrders: false,
    notificationEmail: "admin@banana.com",
    customerServicePhone: "1588-0000",
    returnPolicy: "상품 수령 후 7일 이내 교환/반품 가능",
    shippingPolicy: "주문 확인 후 1-2일 내 발송, 배송은 2-3일 소요"
  });

  const handleSave = () => {
    console.log("설정 저장:", settings);
    // 실제 API 호출로 설정 저장
  };

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* 기본 정보 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            기본 정보
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mallName">쇼핑몰명</Label>
              <Input
                id="mallName"
                value={settings.mallName}
                onChange={(e) => handleInputChange('mallName', e.target.value)}
                placeholder="쇼핑몰 이름을 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logo">로고 업로드</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="logo"
                  value={settings.logo}
                  onChange={(e) => handleInputChange('logo', e.target.value)}
                  placeholder="로고 URL 또는 파일명"
                />
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">쇼핑몰 설명</Label>
            <Textarea
              id="description"
              value={settings.mallDescription}
              onChange={(e) => handleInputChange('mallDescription', e.target.value)}
              placeholder="쇼핑몰에 대한 설명을 입력하세요"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* 포인트 및 결제 설정 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            포인트 및 결제 설정
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pointRate">포인트 환율</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="pointRate"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={settings.pointRate}
                  onChange={(e) => handleInputChange('pointRate', parseFloat(e.target.value))}
                />
                <span className="text-sm text-muted-foreground">(예: 0.1 = 10%)</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="minOrderAmount">최소 주문 금액</Label>
              <Input
                id="minOrderAmount"
                type="number"
                value={settings.minOrderAmount}
                onChange={(e) => handleInputChange('minOrderAmount', parseInt(e.target.value))}
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="allowMixedPayment"
              checked={settings.allowMixedPayment}
              onCheckedChange={(checked) => handleInputChange('allowMixedPayment', checked)}
            />
            <Label htmlFor="allowMixedPayment">혼합 결제 허용 (포인트 + 현금)</Label>
          </div>
        </CardContent>
      </Card>

      {/* 배송 설정 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            배송 설정
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="freeShippingThreshold">무료배송 기준 금액</Label>
              <Input
                id="freeShippingThreshold"
                type="number"
                value={settings.freeShippingThreshold}
                onChange={(e) => handleInputChange('freeShippingThreshold', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shippingFee">기본 배송비</Label>
              <Input
                id="shippingFee"
                type="number"
                value={settings.shippingFee}
                onChange={(e) => handleInputChange('shippingFee', parseInt(e.target.value))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="shippingPolicy">배송 정책</Label>
            <Textarea
              id="shippingPolicy"
              value={settings.shippingPolicy}
              onChange={(e) => handleInputChange('shippingPolicy', e.target.value)}
              placeholder="배송 관련 정책을 입력하세요"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* 운영 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>운영 설정</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="isActive"
              checked={settings.isActive}
              onCheckedChange={(checked) => handleInputChange('isActive', checked)}
            />
            <Label htmlFor="isActive">쇼핑몰 운영 활성화</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="autoConfirmOrders"
              checked={settings.autoConfirmOrders}
              onCheckedChange={(checked) => handleInputChange('autoConfirmOrders', checked)}
            />
            <Label htmlFor="autoConfirmOrders">주문 자동 확인</Label>
          </div>
          <Separator />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="notificationEmail">알림 이메일</Label>
              <Input
                id="notificationEmail"
                type="email"
                value={settings.notificationEmail}
                onChange={(e) => handleInputChange('notificationEmail', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerServicePhone">고객센터 전화번호</Label>
              <Input
                id="customerServicePhone"
                value={settings.customerServicePhone}
                onChange={(e) => handleInputChange('customerServicePhone', e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="returnPolicy">교환/반품 정책</Label>
            <Textarea
              id="returnPolicy"
              value={settings.returnPolicy}
              onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
              placeholder="교환/반품 정책을 입력하세요"
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* 저장 버튼 */}
      <div className="flex justify-end">
        <Button onClick={handleSave} className="w-32">
          <Save className="h-4 w-4 mr-2" />
          설정 저장
        </Button>
      </div>
    </div>
  );
}
