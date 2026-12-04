import { BadRequestException, Injectable } from '@nestjs/common';

const SERVICE_CHARGES: Record<string, number> = {
  residential: 40,
  business: 90,
};

@Injectable()
export class ElectricityService {
  calculate(unitsRaw?: string, typeRaw?: string) {
    if (!unitsRaw?.trim() || !typeRaw) {
      throw new BadRequestException('units and type are required');
    }

    const units = Number(unitsRaw);
    if (!Number.isInteger(units) || units < 0) {
      throw new BadRequestException('units must be an integer >= 0');
    }

    const type = typeRaw.toLowerCase();
    if (!(type in SERVICE_CHARGES)) {
      throw new BadRequestException('invalid type');
    }

    // 150 หน่วยแรก หน่วยละ 3 บาท ส่วนที่เกินหน่วยละ 4 บาท
    const energyCharge = Math.min(units, 150) * 3 + Math.max(units - 150, 0) * 4;
    const serviceCharge = SERVICE_CHARGES[type];

    return { units, type, energyCharge, serviceCharge, total: energyCharge + serviceCharge };
  }
}