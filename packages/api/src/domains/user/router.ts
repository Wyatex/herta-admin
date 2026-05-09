import { router, publicProcedure, adminProcedure } from "../../trpc.ts";
import { createUserSchema, loginSchema, listUsersSchema, getUserByIdSchema } from "./schema.ts";
import { UserService } from "./service.ts";

const userService = new UserService();

/**
 * 用户领域 tRPC 路由
 */
export const userRouter = router({
  /** 用户注册 */
  create: publicProcedure.input(createUserSchema).mutation(({ input }) => {
    return userService.create(input);
  }),

  /** 用户登录 */
  login: publicProcedure.input(loginSchema).mutation(({ input }) => {
    return userService.login(input);
  }),

  /** 获取用户详情（管理员） */
  getById: adminProcedure.input(getUserByIdSchema).query(({ input }) => {
    return userService.getById(input.id);
  }),

  /** 获取用户列表（管理员） */
  list: adminProcedure.input(listUsersSchema).query(({ input }) => {
    return userService.list(input);
  }),
});
