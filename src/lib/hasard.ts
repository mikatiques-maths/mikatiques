/** Suite de nombres entre 0 et 1, toujours la même pour une même graine : le ciel ne change pas d'une visite à l'autre. */
export const hasard = (graine: number) => () => (graine = (graine * 16807) % 2147483647) / 2147483647;
