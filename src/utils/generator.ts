import { AppConfig, MathProblem, Difficulty } from '../types';
import { randomInt, randomItem } from './mathHelpers';

function generateProblemByTopic(topicId: string, difficulty: Difficulty): MathProblem {
  let expression = '';
  let answer = '';

  const isBasic = difficulty === 'basic';
  const isExtend = difficulty === 'extend';

  switch (topicId) {
    // ----------------- 1年级 -----------------
    case 'add_sub_20': {
      const isAdd = Math.random() > 0.5;
      if (isAdd) {
        const a = randomInt(1, isExtend ? 19 : 10);
        const b = randomInt(1, 20 - a);
        expression = `${a} + ${b} = `;
        answer = `${a + b}`;
      } else {
        const a = randomInt(isBasic ? 2 : 11, 20);
        const b = randomInt(1, a - 1);
        expression = `${a} - ${b} = `;
        answer = `${a - b}`;
      }
      break;
    }
    case 'add_sub_100': {
      const isAdd = Math.random() > 0.5;
      if (isAdd) {
        const a = randomInt(10, isExtend ? 89 : 50);
        const b = randomInt(10, 99 - a);
        expression = `${a} + ${b} = `;
        answer = `${a + b}`;
      } else {
        const a = randomInt(isBasic ? 20 : 50, 99);
        const b = randomInt(10, a - 1);
        expression = `${a} - ${b} = `;
        answer = `${a - b}`;
      }
      break;
    }
    case 'rmb_basic': {
      const units = ['元', '角'];
      const a = randomInt(1, 9);
      const b = randomInt(1, 9);
      if (isBasic) {
        expression = `${a}元 + ${b}元 = `;
        answer = `${a + b}元`;
      } else {
        expression = `${a}元${b}角 = (  )角`;
        answer = `${a * 10 + b}`;
      }
      break;
    }
    case 'clock_basic': {
      const h = randomInt(1, 12);
      if (isBasic) {
        expression = `时针指着${h}，分针指着12，是(  )时`;
        answer = `${h}`;
      } else {
        expression = `现在是${h}:00，过半小时是(  )`;
        answer = `${h}:30`;
      }
      break;
    }
    case 'word_problem_1': {
      const a = randomInt(5, 15);
      const b = randomInt(2, 5);
      if (Math.random() > 0.5) {
        expression = `小明有${a}个苹果，又买了${b}个，一共多少个？`;
        answer = `${a + b}`;
      } else {
        expression = `书架上有${a}本书，借走${b}本，还剩多少本？`;
        answer = `${a - b}`;
      }
      break;
    }
    // ----------------- 2年级 -----------------
    case 'mul_div_table': {
      const isMul = Math.random() > 0.5;
      const a = randomInt(1, 9);
      const b = randomInt(1, 9);
      if (isMul) {
        expression = `${a} × ${b} = `;
        answer = `${a * b}`;
      } else {
        const prod = a * b;
        expression = `${prod} ÷ ${a} = `;
        answer = `${b}`;
      }
      break;
    }
    case 'add_sub_1000': {
      const a = randomInt(100, 800);
      const b = randomInt(100, 999 - a);
      if (Math.random() > 0.5) {
        expression = `${a} + ${b} = `;
        answer = `${a + b}`;
      } else {
        const sum = a + b;
        expression = `${sum} - ${a} = `;
        answer = `${b}`;
      }
      break;
    }
    case 'length_unit': {
      const val = randomInt(2, 20);
      const type = randomInt(1, 3);
      if (type === 1) {
        expression = `${val}米 = (  )厘米`;
        answer = `${val * 100}`;
      } else if (type === 2) {
        expression = `${val}厘米 = (  )毫米`;
        answer = `${val * 10}`;
      } else {
        expression = `${val * 10}毫米 = (  )厘米`;
        answer = `${val}`;
      }
      break;
    }
    case 'mix_calc_2': {
      const a = randomInt(1, 9);
      const b = randomInt(1, 9);
      const c = randomInt(10, 50);
      expression = `${a} × ${b} + ${c} = `;
      answer = `${a * b + c}`;
      break;
    }
    case 'word_problem_2': {
      const a = randomInt(3, 9);
      const b = randomInt(2, 9);
      expression = `每盒铅笔${a}元，买${b}盒需要多少元？`;
      answer = `${a * b}`;
      break;
    }
    // ----------------- 3年级 -----------------
    case 'mul_div_2digit': {
      if (Math.random() > 0.5) {
        const a = randomInt(10, 99);
        const b = randomInt(2, 9);
        expression = `${a} × ${b} = `;
        answer = `${a * b}`;
      } else {
        const ans = randomInt(10, 99);
        const b = randomInt(2, 9);
        expression = `${ans * b} ÷ ${b} = `;
        answer = `${ans}`;
      }
      break;
    }
    case 'decimal_basic': {
      const a = randomInt(1, 9);
      const b = randomInt(1, 9);
      expression = `${a}.${b}读作(  )`;
      const zhArr = ['零','一','二','三','四','五','六','七','八','九'];
      answer = `${zhArr[a]}点${zhArr[b]}`;
      break;
    }
    case 'fraction_basic': {
      const b = randomInt(3, 9);
      const a = randomInt(1, b - 1);
      expression = `把一个蛋糕平均分成${b}份，取其中的${a}份是(  )分之(  )`;
      const zhArr = ['零','一','二','三','四','五','六','七','八','九'];
      answer = `${zhArr[b]}分之${zhArr[a]}`;
      break;
    }
    case 'perimeter_area': {
      const a = randomInt(5, 20);
      const b = randomInt(2, 15);
      if (Math.random() > 0.5) {
        expression = `长${a}cm，宽${b}cm的长方形周长是(  )cm`;
        answer = `${(a + b) * 2}`;
      } else {
        expression = `边长${a}cm的正方形面积是(  )cm²`;
        answer = `${a * a}`;
      }
      break;
    }
    case 'mix_calc_4': {
      const a = randomInt(10, 50);
      const b = randomInt(2, 9);
      const c = randomInt(2, 9);
      expression = `${a} + ${b} × ${c} = `;
      answer = `${a + b * c}`;
      break;
    }
    // ----------------- 4年级 -----------------
    case 'big_number': {
      const a = randomInt(1000, 9999);
      expression = `${a}0000 读作(  )万`;
      answer = `${a}`;
      break;
    }
    case 'mul_3x2': {
      const a = randomInt(100, 999);
      const b = randomInt(10, 99);
      expression = `${a} × ${b} = `;
      answer = `${a * b}`;
      break;
    }
    case 'div_2digit': {
      const a = randomInt(10, 99);
      const b = randomInt(10, 99);
      expression = `${a * b} ÷ ${b} = `;
      answer = `${a}`;
      break;
    }
    case 'decimal_add_sub': {
      const a = (randomInt(10, 99) / 10).toFixed(1);
      const b = (randomInt(1, 50) / 10).toFixed(1);
      if (Math.random() > 0.5) {
        expression = `${a} + ${b} = `;
        answer = `${(parseFloat(a) + parseFloat(b)).toFixed(1)}`;
      } else {
        expression = `${a} - ${b} = `;
        answer = `${(parseFloat(a) - parseFloat(b)).toFixed(1)}`;
      }
      break;
    }
    case 'calc_law': {
      const a = randomInt(10, 99);
      const b = randomInt(10, 99);
      expression = `${a} + ${b} = ${b} + (  )`;
      answer = `${a}`;
      break;
    }
    case 'angle_calc': {
      const a = randomInt(30, 80);
      expression = `已知∠1=${a}°，∠1与∠2互为补角，则∠2=(  )°`;
      answer = `${180 - a}`;
      break;
    }
    // ----------------- 5年级 -----------------
    case 'decimal_mul_div': {
      const a = (randomInt(11, 99) / 10).toFixed(1);
      const b = randomInt(2, 9);
      if (Math.random() > 0.5) {
        expression = `${a} × ${b} = `;
        answer = `${(parseFloat(a) * b).toFixed(1)}`;
      } else {
        expression = `${(parseFloat(a) * b).toFixed(1)} ÷ ${b} = `;
        answer = `${a}`;
      }
      break;
    }
    case 'fraction_add_sub': {
      const d = randomInt(4, 10);
      const a = randomInt(1, d - 2);
      const b = randomInt(1, d - a - 1);
      expression = `${a}/${d} + ${b}/${d} = `;
      answer = `${a + b}/${d}`;
      break;
    }
    case 'surface_volume': {
      const a = randomInt(2, 10);
      if (Math.random() > 0.5) {
        expression = `棱长为${a}cm的正方体表面积是(  )cm²`;
        answer = `${6 * a * a}`;
      } else {
        expression = `棱长为${a}cm的正方体体积是(  )cm³`;
        answer = `${a * a * a}`;
      }
      break;
    }
    case 'equation_basic': {
      const a = randomInt(2, 9);
      const b = randomInt(10, 50);
      expression = `解方程：${a}x = ${a * b}，x=(  )`;
      answer = `${b}`;
      break;
    }
    case 'factor_multiple': {
      const a = randomInt(2, 9);
      expression = `${a}的最小倍数是(  )`;
      answer = `${a}`;
      break;
    }
    // ----------------- 6年级 -----------------
    case 'fraction_mul_div': {
      const a = randomInt(1, 5);
      const b = randomInt(6, 10);
      const c = randomInt(2, 5);
      expression = `${a}/${b} × ${c} = `;
      answer = `${a * c}/${b}`;
      break;
    }
    case 'percent': {
      const a = randomInt(1, 9) * 10;
      expression = `把 ${a}% 化成小数是(  )`;
      answer = `${a / 100}`;
      break;
    }
    case 'ratio': {
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      const k = randomInt(2, 5);
      expression = `${a}:${b} = ${a * k}:(  )`;
      answer = `${b * k}`;
      break;
    }
    case 'circle_calc': {
      const r = randomInt(2, 10);
      if (Math.random() > 0.5) {
        expression = `半径r=${r}cm的圆，周长是(  )π cm`;
        answer = `${2 * r}`;
      } else {
        expression = `半径r=${r}cm的圆，面积是(  )π cm²`;
        answer = `${r * r}`;
      }
      break;
    }
    case 'cylinder_cone': {
      const r = randomInt(2, 5);
      const h = randomInt(5, 10);
      expression = `底面半径r=${r}，高h=${h}的圆柱体积是(  )π`;
      answer = `${r * r * h}`;
      break;
    }
    case 'word_problem_6': {
      const v = randomInt(40, 80);
      const t = randomInt(2, 5);
      expression = `一辆汽车以${v}km/h的速度行驶，${t}小时后行驶了多少千米？`;
      answer = `${v * t}`;
      break;
    }
    default:
      expression = `1 + 1 = `;
      answer = `2`;
      break;
  }

  return {
    id: crypto.randomUUID(),
    expression,
    answer,
    type: topicId,
  };
}

export function generateMathProblems(config: AppConfig): MathProblem[] {
  const problems: MathProblem[] = [];
  const { topics, count, difficulty } = config;
  if (topics.length === 0) return problems;

  const expressionSet = new Set<string>();
  let attempts = 0;
  const maxAttempts = count * 10;

  while (problems.length < count && attempts < maxAttempts) {
    const topic = randomItem(topics);
    const p = generateProblemByTopic(topic, difficulty);
    
    if (!expressionSet.has(p.expression)) {
      expressionSet.add(p.expression);
      problems.push(p);
    }
    attempts++;
  }

  return problems;
}
