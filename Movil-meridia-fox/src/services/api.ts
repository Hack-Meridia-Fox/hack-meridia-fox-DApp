/**
 * Backward-compatible re-export facade.
 *
 * Existing code importing from here keeps working.
 * New code should import directly from the domain services:
 *   import { authService }    from './services/auth.service';
 *   import { lessonsService } from './services/lessons.service';
 *   import { quizService }    from './services/quiz.service';
 *   import { profileService } from './services/profile.service';
 */

export { default } from "./client";

import { authService }    from "./auth.service";
import { lessonsService } from "./lessons.service";
import { quizService }    from "./quiz.service";
import { profileService } from "./profile.service";

export const authApi = {
  login:    authService.login,
  register: authService.register,
};

export const lessonsApi = {
  getModules:      lessonsService.getModules,
  getLessons:      lessonsService.getLessons,
  completeLesson:  lessonsService.completeLesson,
};

export const quizApi = {
  getQuiz: quizService.getQuiz,
};

export const profileApi = {
  getCertificates: profileService.getCertificates,
  getLeaderboard:  profileService.getLeaderboard,
};
