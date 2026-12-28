import type { TechCourse, TechCourseCategory } from '../../types/techCourses';
import { DIGITAL_COURSES } from './digital';
import { TECH_EXTRA_STEPS_BY_LESSON } from './extra';
import { PRODUCTIVITY_COURSES } from './productivity';
import { PROGRAMMING_COURSES } from './programming';

export const TECH_COURSE_CATEGORIES: Array<'Todos' | TechCourseCategory> = [
  'Todos',
  'Programação & Sistemas',
  'Produtividade & Office',
  'Negócios & Digital',
];

const LAB_STEP_BY_LESSON: Record<string, { labId: string; badge: string }> = {
  'pm-l1': { labId: 'pm-lab-1', badge: 'Jogo prático · Fazenda de Código' },
  'pm-l2': { labId: 'pm-lab-2', badge: 'Jogo prático · Laço for' },
  'pm-l3': { labId: 'pm-lab-3', badge: 'Jogo prático · Decisão if/else' },
  'pm-l4': { labId: 'pm-lab-4', badge: 'Jogo prático · Funções def' },
  'ds-l1': { labId: 'ds-lab-1', badge: 'Simulador · Entrada → Saída' },
  'ds-l2': { labId: 'ds-lab-2', badge: 'Simulador · Pipeline DB' },
  'ds-l3': { labId: 'ds-lab-3', badge: 'Simulador · Firewall if/else' },
  'ds-l4': { labId: 'ds-lab-4', badge: 'Simulador · Funções de API' },
};

const OFFICE_LAB_BY_LESSON: Record<
  string,
  {
    officeMode: 'excel-formulas' | 'excel-dashboard' | 'word-styles' | 'ppt-slides';
    badge: string;
  }
> = {
  'po-l1': { officeMode: 'excel-formulas', badge: 'Laboratório Visual · Excel ao Vivo' },
  'po-l2': { officeMode: 'excel-dashboard', badge: 'Laboratório Visual · PROCX & Dashboard' },
  'po-l3': { officeMode: 'word-styles', badge: 'Laboratório Visual · Word & Sumário' },
  'po-l4': { officeMode: 'ppt-slides', badge: 'Laboratório Visual · PowerPoint & Transições' },
};

function enrichCourse(course: TechCourse): TechCourse {
  return {
    ...course,
    lessons: course.lessons.map((lesson) => {
      const extras = TECH_EXTRA_STEPS_BY_LESSON[lesson.id] ?? [];
      const introGuides = extras.filter((s) => s.type === 'guide' && s.id.includes('-xg0'));
      const restExtras = extras.filter((s) => !introGuides.includes(s));
      const labCfg = LAB_STEP_BY_LESSON[lesson.id];
      const officeCfg = OFFICE_LAB_BY_LESSON[lesson.id];

      const merged = [...introGuides, ...lesson.steps, ...restExtras];
      if (labCfg) {
        const firstQuizIdx = merged.findIndex((s) => s.type !== 'guide');
        const labStep = {
          id: `${lesson.id}-lab`,
          type: 'lab' as const,
          labId: labCfg.labId,
          badge: labCfg.badge,
        };
        if (firstQuizIdx >= 0) {
          merged.splice(firstQuizIdx, 0, labStep);
        } else {
          merged.push(labStep);
        }
      }
      if (officeCfg) {
        const firstQuizIdx = merged.findIndex((s) => s.type !== 'guide');
        const officeStep = {
          id: `${lesson.id}-office-lab`,
          type: 'office-lab' as const,
          officeMode: officeCfg.officeMode,
          badge: officeCfg.badge,
        };
        if (firstQuizIdx >= 0) {
          merged.splice(firstQuizIdx, 0, officeStep);
        } else {
          merged.push(officeStep);
        }
      }

      if (merged.length === lesson.steps.length) return lesson;
      const bonusLab = labCfg || officeCfg ? 2 : 0;
      return {
        ...lesson,
        estimatedMinutes: lesson.estimatedMinutes + Math.ceil((extras.length + bonusLab) * 0.6),
        xpReward: lesson.xpReward + extras.length * 5 + (bonusLab > 0 ? 25 : 0),
        steps: merged,
      };
    }),
  };
}

export const TECH_COURSES: TechCourse[] = [
  ...PROGRAMMING_COURSES,
  ...PRODUCTIVITY_COURSES,
  ...DIGITAL_COURSES,
].map(enrichCourse);
