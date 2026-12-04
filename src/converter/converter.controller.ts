// import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
// import { ConverterService } from './converter.service.js';
// import { CreateConverterDto } from './dto/create-converter.dto.js';
// import { UpdateConverterDto } from './dto/update-converter.dto.js';

// @Controller('converter')
// export class ConverterController {
//   constructor(private readonly converterService: ConverterService) {}

//   @Post()
//   create(@Body() createConverterDto: CreateConverterDto) {
//     return this.converterService.create(createConverterDto);
//   }

//   @Get()
//   findAll() {
//     return this.converterService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.converterService.findOne(+id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateConverterDto: UpdateConverterDto) {
//     return this.converterService.update(+id, updateConverterDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.converterService.remove(+id);
//   }
// }

import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ConverterService } from './converter.service.js';

@Controller('converter')
export class ConverterController {
  constructor(private readonly converterService: ConverterService) { }

  @Get()
  // find() {
  //   console.log('1 เข้าสู่ Controller');
  //   const result = this.converterService.doWork();
  //   console.log('3 กลับมาที่ Controller');
  //   return result;   // ไม่ต้องแปลงเป็น JSON เอง
  // }
  
  convert(@Query('value') value?: string) {
    // 1 ค่าที่รับจากส่วนสอบถามเป็นข้อความเสมอ
    const num = Number(value);

    // 2 ตรวจความถูกต้องก่อนนำไปคำนวณ
    if (value === undefined || value === '' || Number.isNaN(num)) {
      throw new BadRequestException('value ต้องเป็นตัวเลข');
    }

    // 3 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ
    return { value: num, result: this.converterService.convert(num) };
  }

}


