import { BadRequestException, Injectable } from '@nestjs/common';

const ZONE_FEES: Record<string, number> = {
  bangkok: 0,
  north: 10,
  south: 25,
};

@Injectable()
export class ShippingService {
  calculate(weightRaw?: string, zoneRaw?: string) {
    if (weightRaw === undefined || weightRaw.trim() === '' || !zoneRaw) {
      throw new BadRequestException('กรุณาใส่ค่าน้ำหนัก');
    }

    const weight = Number(weightRaw);
    if (!Number.isFinite(weight) || weight <= 0) {
      throw new BadRequestException('ต้องใส่ตัวเลข และ มากกว่า 0');
    }

    const zone = zoneRaw.toLowerCase();
    if (!(zone in ZONE_FEES)) {
      throw new BadRequestException('ไม่พบ zone');
    }

    // กิโลแรก 50 บาท ส่วนที่เกินกิโลละ 18 บาท ปัดเศษขึ้นเป็นกิโลรัม
    const billableKg = Math.ceil(weight);
    const baseFee = 50 + (billableKg - 1) * 18;
    const zoneFee = ZONE_FEES[zone];

    return { weight, zone, baseFee, zoneFee, total: baseFee + zoneFee };
  }
}
