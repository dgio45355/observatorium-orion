import { AcademyLesson } from '../types/academy';
import { ACADEMY_COURSES } from './academyCoursesMeta';
import { LESSONS_COURSE_01_02 } from './academyCourses/course01_02';
import { LESSONS_COURSE_03 } from './academyCourses/course03';
import { LESSONS_COURSE_04 } from './academyCourses/course04';
import { LESSONS_COURSE_05 } from './academyCourses/course05';
import { LESSONS_COURSE_06 } from './academyCourses/course06';
import { LESSONS_COURSE_07 } from './academyCourses/course07';
import { LESSONS_COURSE_08 } from './academyCourses/course08';
import { LESSONS_COURSE_09 } from './academyCourses/course09';
import { LESSONS_COURSE_10 } from './academyCourses/course10';

export { ACADEMY_COURSES };

export const ACADEMY_LESSONS: AcademyLesson[] = [
  ...LESSONS_COURSE_01_02,
  ...LESSONS_COURSE_03,
  ...LESSONS_COURSE_04,
  ...LESSONS_COURSE_05,
  ...LESSONS_COURSE_06,
  ...LESSONS_COURSE_07,
  ...LESSONS_COURSE_08,
  ...LESSONS_COURSE_09,
  ...LESSONS_COURSE_10,
].sort((a, b) => a.id - b.id);
