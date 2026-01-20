import { AppRouter } from '@/trpc/routers/_app';
import { inferRouterOutputs } from '@trpc/server';

export type productsGetManyOutput = inferRouterOutputs<AppRouter>['products']['getMany'];
// export type productsGetManyOutputSingle = productsGetManyOutput[0];
