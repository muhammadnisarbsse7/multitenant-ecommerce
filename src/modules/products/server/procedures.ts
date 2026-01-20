import { baseProcedure, createTRPCRouter } from '@/trpc/init';
import { z } from 'zod';
import type { Where } from 'payload';

export const productsRouter = createTRPCRouter({
  getMany: baseProcedure
    .input(z.object({ category: z.string().nullable().optional() }))
    .query(async ({ ctx, input }) => {
      const where: Where = {};
      if (input.category) {
        const categoriesData = await ctx.db.find({
          collection: 'categories' as any,
          limit: 1,
          pagination: false,
          where: {
            slug: {
              equals: input.category,
            },
          },
        });
      }

      const category = categoriesData.docs[0];

      if (category) {
        where['category.slug'] = {
          equals: category.slug,
        };
      }

      const data = await ctx.db.find({
        collection: 'products' as any,
        depth: 1, //Populate  "Category" & "image"
        pagination: false,
        where,
      });

      // await new Promise((resolve) => setTimeout(resolve, 5000));

      return data;
    }),
});
