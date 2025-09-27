import { router } from '../trpc';
import { courseRouter } from './course';
import { userRouter } from './user';
import { analyticsRouter } from './analytics';

export const appRouter = router({
  course: courseRouter,
  user: userRouter,
  analytics: analyticsRouter,
});

export type AppRouter = typeof appRouter;