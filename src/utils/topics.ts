import { Grade } from '../types';

export interface TopicDef {
  id: string;
  name: string;
}

export const GRADE_TOPICS: Record<Grade, TopicDef[]> = {
  1: [
    { id: 'add_sub_20', name: '20以内加减法' },
    { id: 'add_sub_100', name: '100以内加减法' },
    { id: 'rmb_basic', name: '简单人民币认知' },
    { id: 'clock_basic', name: '钟表认读' },
    { id: 'word_problem_1', name: '简单应用题' },
  ],
  2: [
    { id: 'mul_div_table', name: '表内乘除法' },
    { id: 'add_sub_1000', name: '1000以内加减法' },
    { id: 'length_unit', name: '长度单位换算' },
    { id: 'mix_calc_2', name: '两步混合运算' },
    { id: 'word_problem_2', name: '基础应用题' },
  ],
  3: [
    { id: 'mul_div_2digit', name: '两位数乘除法' },
    { id: 'decimal_basic', name: '小数初步认识' },
    { id: 'fraction_basic', name: '分数初步认识' },
    { id: 'perimeter_area', name: '周长面积计算' },
    { id: 'mix_calc_4', name: '四则混合运算' },
  ],
  4: [
    { id: 'big_number', name: '大数认识' },
    { id: 'mul_3x2', name: '三位数乘两位数' },
    { id: 'div_2digit', name: '除数是两位数的除法' },
    { id: 'decimal_add_sub', name: '小数加减法' },
    { id: 'calc_law', name: '运算定律' },
    { id: 'angle_calc', name: '角度计算' },
  ],
  5: [
    { id: 'decimal_mul_div', name: '小数乘除法' },
    { id: 'fraction_add_sub', name: '分数加减法' },
    { id: 'surface_volume', name: '长方体正方体计算' },
    { id: 'equation_basic', name: '方程初步' },
    { id: 'factor_multiple', name: '因数倍数' },
  ],
  6: [
    { id: 'fraction_mul_div', name: '分数乘除法' },
    { id: 'percent', name: '百分数' },
    { id: 'ratio', name: '比例' },
    { id: 'circle_calc', name: '圆的周长面积' },
    { id: 'cylinder_cone', name: '圆柱圆锥' },
    { id: 'word_problem_6', name: '综合应用题' },
  ],
};
