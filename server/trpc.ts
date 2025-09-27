import { initTRPC, TRPCError } from '@trpc/server';
import { getAuthSession } from '@/lib/auth/session';

const t = initTRPC.create();

const isAuthed = t.middleware(async ({ next }) => {
  const session = await getAuthSession();

  if (!session?.user) {
    throw new TRPCError({
      code: 'UNAUTHORIZED',
      message: 'Not authenticated',
    });
  }

  return next({
    ctx: {
      session,
      user: session.user,
    },
  });
});

const isAdmin = t.middleware(async ({ next }) => {
  const session = await getAuthSession();

  if (session?.user?.role !== 'ADMIN') {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'Admin access required',
    });
  }

  return next({
    ctx: {
      session,
      user: session.user,
    },
  });
});

const isTeacher = t.middleware(async ({ next }) => {
  const session = await getAuthSession();

  if (!['ADMIN', 'TEACHER'].includes(session?.user?.role as string)) {
    throw new TRPCError({
      code: 'FORBIDDEN',
      message: 'Teacher access required',
    });
  }

  return next({
    ctx: {
      session,
      user: session.user,
    },
  });
});

export const router = t.router;
export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthed);
export const adminProcedure = t.procedure.use(isAdmin);
export const teacherProcedure = t.procedure.use(isTeacher);