import { BadRequestException, Injectable } from '@nestjs/common';
const Type: Record<string, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
};

@Injectable()
export class FineService {
    calculate(daysRaw?: string, typeRaw?: string) {
        if (!daysRaw?.trim() || !typeRaw) {
            throw new BadRequestException('กรุณาใส่จำนวนวัน');
        }

        const days = Number(daysRaw);
        if (!Number.isFinite(days) || days <= 0) {
            throw new BadRequestException('ต้องใส่ตัวเลข และ มากกว่า 0');
        }

        const type = typeRaw.toLowerCase();
        if (!(type in Type)) {
            throw new BadRequestException('ไม่พบประเภทดังกล่าว');
        }

        const chargeableDays = Math.max(days - 3, 0);
        const rate = Type[type];

        return { days, type, chargeableDays, rate, total: Math.min(chargeableDays * rate,500) };
    }
}
