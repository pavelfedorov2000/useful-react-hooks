export type TNullable<T> = T | null;
export type TMaybe<T> = TNullable<T> | undefined;
export type TFalsy = TMaybe<false | 0 | 0n | ''>;

export type TKeysByNumberValues<T> = Exclude<
  {
    [K in keyof T]: NonNullable<T[K]> extends number ? K : never;
  }[keyof T],
  undefined
>;

export type TWithUniqId<T> = T & { _id: string };