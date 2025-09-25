
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model BankAccount
 * 
 */
export type BankAccount = $Result.DefaultSelection<Prisma.$BankAccountPayload>
/**
 * Model History
 * 
 */
export type History = $Result.DefaultSelection<Prisma.$HistoryPayload>
/**
 * Model Inquiry
 * 
 */
export type Inquiry = $Result.DefaultSelection<Prisma.$InquiryPayload>
/**
 * Model InquiryAttachment
 * 
 */
export type InquiryAttachment = $Result.DefaultSelection<Prisma.$InquiryAttachmentPayload>
/**
 * Model MarketingConsent
 * 
 */
export type MarketingConsent = $Result.DefaultSelection<Prisma.$MarketingConsentPayload>
/**
 * Model Product
 * 
 */
export type Product = $Result.DefaultSelection<Prisma.$ProductPayload>
/**
 * Model ProductMetricDaily
 * 
 */
export type ProductMetricDaily = $Result.DefaultSelection<Prisma.$ProductMetricDailyPayload>
/**
 * Model SupportInquiry
 * 
 */
export type SupportInquiry = $Result.DefaultSelection<Prisma.$SupportInquiryPayload>
/**
 * Model SupportFile
 * 
 */
export type SupportFile = $Result.DefaultSelection<Prisma.$SupportFilePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model UserPosition
 * 
 */
export type UserPosition = $Result.DefaultSelection<Prisma.$UserPositionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const HistoryKind: {
  DEPOSIT: 'DEPOSIT',
  WITHDRAW: 'WITHDRAW',
  PURCHASE: 'PURCHASE'
};

export type HistoryKind = (typeof HistoryKind)[keyof typeof HistoryKind]


export const HistoryStatus: {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  REJECTED: 'REJECTED'
};

export type HistoryStatus = (typeof HistoryStatus)[keyof typeof HistoryStatus]


export const InquiryType: {
  GENERAL: 'GENERAL',
  BILLING: 'BILLING',
  TECH: 'TECH',
  WITHDRAW: 'WITHDRAW',
  DEPOSIT: 'DEPOSIT',
  PRODUCT: 'PRODUCT',
  OTHER: 'OTHER'
};

export type InquiryType = (typeof InquiryType)[keyof typeof InquiryType]


export const InquiryStatus: {
  OPEN: 'OPEN',
  IN_PROGRESS: 'IN_PROGRESS',
  RESOLVED: 'RESOLVED',
  REJECTED: 'REJECTED'
};

export type InquiryStatus = (typeof InquiryStatus)[keyof typeof InquiryStatus]

}

export type HistoryKind = $Enums.HistoryKind

export const HistoryKind: typeof $Enums.HistoryKind

export type HistoryStatus = $Enums.HistoryStatus

export const HistoryStatus: typeof $Enums.HistoryStatus

export type InquiryType = $Enums.InquiryType

export const InquiryType: typeof $Enums.InquiryType

export type InquiryStatus = $Enums.InquiryStatus

export const InquiryStatus: typeof $Enums.InquiryStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more BankAccounts
 * const bankAccounts = await prisma.bankAccount.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more BankAccounts
   * const bankAccounts = await prisma.bankAccount.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.bankAccount`: Exposes CRUD operations for the **BankAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BankAccounts
    * const bankAccounts = await prisma.bankAccount.findMany()
    * ```
    */
  get bankAccount(): Prisma.BankAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.history`: Exposes CRUD operations for the **History** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Histories
    * const histories = await prisma.history.findMany()
    * ```
    */
  get history(): Prisma.HistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inquiry`: Exposes CRUD operations for the **Inquiry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Inquiries
    * const inquiries = await prisma.inquiry.findMany()
    * ```
    */
  get inquiry(): Prisma.InquiryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inquiryAttachment`: Exposes CRUD operations for the **InquiryAttachment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InquiryAttachments
    * const inquiryAttachments = await prisma.inquiryAttachment.findMany()
    * ```
    */
  get inquiryAttachment(): Prisma.InquiryAttachmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.marketingConsent`: Exposes CRUD operations for the **MarketingConsent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MarketingConsents
    * const marketingConsents = await prisma.marketingConsent.findMany()
    * ```
    */
  get marketingConsent(): Prisma.MarketingConsentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.product`: Exposes CRUD operations for the **Product** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Products
    * const products = await prisma.product.findMany()
    * ```
    */
  get product(): Prisma.ProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productMetricDaily`: Exposes CRUD operations for the **ProductMetricDaily** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductMetricDailies
    * const productMetricDailies = await prisma.productMetricDaily.findMany()
    * ```
    */
  get productMetricDaily(): Prisma.ProductMetricDailyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.supportInquiry`: Exposes CRUD operations for the **SupportInquiry** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SupportInquiries
    * const supportInquiries = await prisma.supportInquiry.findMany()
    * ```
    */
  get supportInquiry(): Prisma.SupportInquiryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.supportFile`: Exposes CRUD operations for the **SupportFile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SupportFiles
    * const supportFiles = await prisma.supportFile.findMany()
    * ```
    */
  get supportFile(): Prisma.SupportFileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.userPosition`: Exposes CRUD operations for the **UserPosition** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserPositions
    * const userPositions = await prisma.userPosition.findMany()
    * ```
    */
  get userPosition(): Prisma.UserPositionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    BankAccount: 'BankAccount',
    History: 'History',
    Inquiry: 'Inquiry',
    InquiryAttachment: 'InquiryAttachment',
    MarketingConsent: 'MarketingConsent',
    Product: 'Product',
    ProductMetricDaily: 'ProductMetricDaily',
    SupportInquiry: 'SupportInquiry',
    SupportFile: 'SupportFile',
    User: 'User',
    UserPosition: 'UserPosition'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "bankAccount" | "history" | "inquiry" | "inquiryAttachment" | "marketingConsent" | "product" | "productMetricDaily" | "supportInquiry" | "supportFile" | "user" | "userPosition"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      BankAccount: {
        payload: Prisma.$BankAccountPayload<ExtArgs>
        fields: Prisma.BankAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BankAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BankAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>
          }
          findFirst: {
            args: Prisma.BankAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BankAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>
          }
          findMany: {
            args: Prisma.BankAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>[]
          }
          create: {
            args: Prisma.BankAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>
          }
          createMany: {
            args: Prisma.BankAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BankAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>[]
          }
          delete: {
            args: Prisma.BankAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>
          }
          update: {
            args: Prisma.BankAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>
          }
          deleteMany: {
            args: Prisma.BankAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BankAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BankAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>[]
          }
          upsert: {
            args: Prisma.BankAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BankAccountPayload>
          }
          aggregate: {
            args: Prisma.BankAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBankAccount>
          }
          groupBy: {
            args: Prisma.BankAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<BankAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.BankAccountCountArgs<ExtArgs>
            result: $Utils.Optional<BankAccountCountAggregateOutputType> | number
          }
        }
      }
      History: {
        payload: Prisma.$HistoryPayload<ExtArgs>
        fields: Prisma.HistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>
          }
          findFirst: {
            args: Prisma.HistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>
          }
          findMany: {
            args: Prisma.HistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>[]
          }
          create: {
            args: Prisma.HistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>
          }
          createMany: {
            args: Prisma.HistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>[]
          }
          delete: {
            args: Prisma.HistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>
          }
          update: {
            args: Prisma.HistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>
          }
          deleteMany: {
            args: Prisma.HistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>[]
          }
          upsert: {
            args: Prisma.HistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HistoryPayload>
          }
          aggregate: {
            args: Prisma.HistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHistory>
          }
          groupBy: {
            args: Prisma.HistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<HistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.HistoryCountArgs<ExtArgs>
            result: $Utils.Optional<HistoryCountAggregateOutputType> | number
          }
        }
      }
      Inquiry: {
        payload: Prisma.$InquiryPayload<ExtArgs>
        fields: Prisma.InquiryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InquiryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InquiryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>
          }
          findFirst: {
            args: Prisma.InquiryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InquiryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>
          }
          findMany: {
            args: Prisma.InquiryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>[]
          }
          create: {
            args: Prisma.InquiryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>
          }
          createMany: {
            args: Prisma.InquiryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InquiryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>[]
          }
          delete: {
            args: Prisma.InquiryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>
          }
          update: {
            args: Prisma.InquiryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>
          }
          deleteMany: {
            args: Prisma.InquiryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InquiryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InquiryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>[]
          }
          upsert: {
            args: Prisma.InquiryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryPayload>
          }
          aggregate: {
            args: Prisma.InquiryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInquiry>
          }
          groupBy: {
            args: Prisma.InquiryGroupByArgs<ExtArgs>
            result: $Utils.Optional<InquiryGroupByOutputType>[]
          }
          count: {
            args: Prisma.InquiryCountArgs<ExtArgs>
            result: $Utils.Optional<InquiryCountAggregateOutputType> | number
          }
        }
      }
      InquiryAttachment: {
        payload: Prisma.$InquiryAttachmentPayload<ExtArgs>
        fields: Prisma.InquiryAttachmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InquiryAttachmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InquiryAttachmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>
          }
          findFirst: {
            args: Prisma.InquiryAttachmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InquiryAttachmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>
          }
          findMany: {
            args: Prisma.InquiryAttachmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>[]
          }
          create: {
            args: Prisma.InquiryAttachmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>
          }
          createMany: {
            args: Prisma.InquiryAttachmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InquiryAttachmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>[]
          }
          delete: {
            args: Prisma.InquiryAttachmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>
          }
          update: {
            args: Prisma.InquiryAttachmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>
          }
          deleteMany: {
            args: Prisma.InquiryAttachmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InquiryAttachmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InquiryAttachmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>[]
          }
          upsert: {
            args: Prisma.InquiryAttachmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquiryAttachmentPayload>
          }
          aggregate: {
            args: Prisma.InquiryAttachmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInquiryAttachment>
          }
          groupBy: {
            args: Prisma.InquiryAttachmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<InquiryAttachmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.InquiryAttachmentCountArgs<ExtArgs>
            result: $Utils.Optional<InquiryAttachmentCountAggregateOutputType> | number
          }
        }
      }
      MarketingConsent: {
        payload: Prisma.$MarketingConsentPayload<ExtArgs>
        fields: Prisma.MarketingConsentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MarketingConsentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MarketingConsentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>
          }
          findFirst: {
            args: Prisma.MarketingConsentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MarketingConsentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>
          }
          findMany: {
            args: Prisma.MarketingConsentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>[]
          }
          create: {
            args: Prisma.MarketingConsentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>
          }
          createMany: {
            args: Prisma.MarketingConsentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MarketingConsentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>[]
          }
          delete: {
            args: Prisma.MarketingConsentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>
          }
          update: {
            args: Prisma.MarketingConsentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>
          }
          deleteMany: {
            args: Prisma.MarketingConsentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MarketingConsentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MarketingConsentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>[]
          }
          upsert: {
            args: Prisma.MarketingConsentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MarketingConsentPayload>
          }
          aggregate: {
            args: Prisma.MarketingConsentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMarketingConsent>
          }
          groupBy: {
            args: Prisma.MarketingConsentGroupByArgs<ExtArgs>
            result: $Utils.Optional<MarketingConsentGroupByOutputType>[]
          }
          count: {
            args: Prisma.MarketingConsentCountArgs<ExtArgs>
            result: $Utils.Optional<MarketingConsentCountAggregateOutputType> | number
          }
        }
      }
      Product: {
        payload: Prisma.$ProductPayload<ExtArgs>
        fields: Prisma.ProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findFirst: {
            args: Prisma.ProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          findMany: {
            args: Prisma.ProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          create: {
            args: Prisma.ProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          createMany: {
            args: Prisma.ProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          delete: {
            args: Prisma.ProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          update: {
            args: Prisma.ProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          deleteMany: {
            args: Prisma.ProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>[]
          }
          upsert: {
            args: Prisma.ProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductPayload>
          }
          aggregate: {
            args: Prisma.ProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduct>
          }
          groupBy: {
            args: Prisma.ProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductCountArgs<ExtArgs>
            result: $Utils.Optional<ProductCountAggregateOutputType> | number
          }
        }
      }
      ProductMetricDaily: {
        payload: Prisma.$ProductMetricDailyPayload<ExtArgs>
        fields: Prisma.ProductMetricDailyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductMetricDailyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductMetricDailyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>
          }
          findFirst: {
            args: Prisma.ProductMetricDailyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductMetricDailyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>
          }
          findMany: {
            args: Prisma.ProductMetricDailyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>[]
          }
          create: {
            args: Prisma.ProductMetricDailyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>
          }
          createMany: {
            args: Prisma.ProductMetricDailyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductMetricDailyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>[]
          }
          delete: {
            args: Prisma.ProductMetricDailyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>
          }
          update: {
            args: Prisma.ProductMetricDailyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>
          }
          deleteMany: {
            args: Prisma.ProductMetricDailyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductMetricDailyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductMetricDailyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>[]
          }
          upsert: {
            args: Prisma.ProductMetricDailyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductMetricDailyPayload>
          }
          aggregate: {
            args: Prisma.ProductMetricDailyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductMetricDaily>
          }
          groupBy: {
            args: Prisma.ProductMetricDailyGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductMetricDailyGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductMetricDailyCountArgs<ExtArgs>
            result: $Utils.Optional<ProductMetricDailyCountAggregateOutputType> | number
          }
        }
      }
      SupportInquiry: {
        payload: Prisma.$SupportInquiryPayload<ExtArgs>
        fields: Prisma.SupportInquiryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SupportInquiryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SupportInquiryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>
          }
          findFirst: {
            args: Prisma.SupportInquiryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SupportInquiryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>
          }
          findMany: {
            args: Prisma.SupportInquiryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>[]
          }
          create: {
            args: Prisma.SupportInquiryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>
          }
          createMany: {
            args: Prisma.SupportInquiryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SupportInquiryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>[]
          }
          delete: {
            args: Prisma.SupportInquiryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>
          }
          update: {
            args: Prisma.SupportInquiryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>
          }
          deleteMany: {
            args: Prisma.SupportInquiryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SupportInquiryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SupportInquiryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>[]
          }
          upsert: {
            args: Prisma.SupportInquiryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportInquiryPayload>
          }
          aggregate: {
            args: Prisma.SupportInquiryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSupportInquiry>
          }
          groupBy: {
            args: Prisma.SupportInquiryGroupByArgs<ExtArgs>
            result: $Utils.Optional<SupportInquiryGroupByOutputType>[]
          }
          count: {
            args: Prisma.SupportInquiryCountArgs<ExtArgs>
            result: $Utils.Optional<SupportInquiryCountAggregateOutputType> | number
          }
        }
      }
      SupportFile: {
        payload: Prisma.$SupportFilePayload<ExtArgs>
        fields: Prisma.SupportFileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SupportFileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SupportFileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>
          }
          findFirst: {
            args: Prisma.SupportFileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SupportFileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>
          }
          findMany: {
            args: Prisma.SupportFileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>[]
          }
          create: {
            args: Prisma.SupportFileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>
          }
          createMany: {
            args: Prisma.SupportFileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SupportFileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>[]
          }
          delete: {
            args: Prisma.SupportFileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>
          }
          update: {
            args: Prisma.SupportFileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>
          }
          deleteMany: {
            args: Prisma.SupportFileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SupportFileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SupportFileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>[]
          }
          upsert: {
            args: Prisma.SupportFileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportFilePayload>
          }
          aggregate: {
            args: Prisma.SupportFileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSupportFile>
          }
          groupBy: {
            args: Prisma.SupportFileGroupByArgs<ExtArgs>
            result: $Utils.Optional<SupportFileGroupByOutputType>[]
          }
          count: {
            args: Prisma.SupportFileCountArgs<ExtArgs>
            result: $Utils.Optional<SupportFileCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      UserPosition: {
        payload: Prisma.$UserPositionPayload<ExtArgs>
        fields: Prisma.UserPositionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserPositionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserPositionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>
          }
          findFirst: {
            args: Prisma.UserPositionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserPositionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>
          }
          findMany: {
            args: Prisma.UserPositionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>[]
          }
          create: {
            args: Prisma.UserPositionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>
          }
          createMany: {
            args: Prisma.UserPositionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserPositionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>[]
          }
          delete: {
            args: Prisma.UserPositionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>
          }
          update: {
            args: Prisma.UserPositionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>
          }
          deleteMany: {
            args: Prisma.UserPositionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserPositionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserPositionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>[]
          }
          upsert: {
            args: Prisma.UserPositionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPositionPayload>
          }
          aggregate: {
            args: Prisma.UserPositionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserPosition>
          }
          groupBy: {
            args: Prisma.UserPositionGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserPositionGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserPositionCountArgs<ExtArgs>
            result: $Utils.Optional<UserPositionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    bankAccount?: BankAccountOmit
    history?: HistoryOmit
    inquiry?: InquiryOmit
    inquiryAttachment?: InquiryAttachmentOmit
    marketingConsent?: MarketingConsentOmit
    product?: ProductOmit
    productMetricDaily?: ProductMetricDailyOmit
    supportInquiry?: SupportInquiryOmit
    supportFile?: SupportFileOmit
    user?: UserOmit
    userPosition?: UserPositionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type InquiryCountOutputType
   */

  export type InquiryCountOutputType = {
    attachments: number
  }

  export type InquiryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attachments?: boolean | InquiryCountOutputTypeCountAttachmentsArgs
  }

  // Custom InputTypes
  /**
   * InquiryCountOutputType without action
   */
  export type InquiryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryCountOutputType
     */
    select?: InquiryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InquiryCountOutputType without action
   */
  export type InquiryCountOutputTypeCountAttachmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InquiryAttachmentWhereInput
  }


  /**
   * Count Type ProductCountOutputType
   */

  export type ProductCountOutputType = {
    metrics: number
    positions: number
    histories: number
  }

  export type ProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    metrics?: boolean | ProductCountOutputTypeCountMetricsArgs
    positions?: boolean | ProductCountOutputTypeCountPositionsArgs
    histories?: boolean | ProductCountOutputTypeCountHistoriesArgs
  }

  // Custom InputTypes
  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductCountOutputType
     */
    select?: ProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountMetricsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductMetricDailyWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountPositionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserPositionWhereInput
  }

  /**
   * ProductCountOutputType without action
   */
  export type ProductCountOutputTypeCountHistoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HistoryWhereInput
  }


  /**
   * Count Type SupportInquiryCountOutputType
   */

  export type SupportInquiryCountOutputType = {
    files: number
  }

  export type SupportInquiryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    files?: boolean | SupportInquiryCountOutputTypeCountFilesArgs
  }

  // Custom InputTypes
  /**
   * SupportInquiryCountOutputType without action
   */
  export type SupportInquiryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiryCountOutputType
     */
    select?: SupportInquiryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SupportInquiryCountOutputType without action
   */
  export type SupportInquiryCountOutputTypeCountFilesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupportFileWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    referees: number
    bankAccounts: number
    positions: number
    histories: number
    inquiries: number
    marketingConsents: number
    SupportInquiry: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    referees?: boolean | UserCountOutputTypeCountRefereesArgs
    bankAccounts?: boolean | UserCountOutputTypeCountBankAccountsArgs
    positions?: boolean | UserCountOutputTypeCountPositionsArgs
    histories?: boolean | UserCountOutputTypeCountHistoriesArgs
    inquiries?: boolean | UserCountOutputTypeCountInquiriesArgs
    marketingConsents?: boolean | UserCountOutputTypeCountMarketingConsentsArgs
    SupportInquiry?: boolean | UserCountOutputTypeCountSupportInquiryArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountRefereesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountBankAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BankAccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPositionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserPositionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountHistoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HistoryWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountInquiriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InquiryWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountMarketingConsentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarketingConsentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSupportInquiryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupportInquiryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model BankAccount
   */

  export type AggregateBankAccount = {
    _count: BankAccountCountAggregateOutputType | null
    _min: BankAccountMinAggregateOutputType | null
    _max: BankAccountMaxAggregateOutputType | null
  }

  export type BankAccountMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    bankName: string | null
    accountNumber: string | null
    holderName: string | null
    isDefault: boolean | null
    verifiedAt: Date | null
  }

  export type BankAccountMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    bankName: string | null
    accountNumber: string | null
    holderName: string | null
    isDefault: boolean | null
    verifiedAt: Date | null
  }

  export type BankAccountCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    userId: number
    bankName: number
    accountNumber: number
    holderName: number
    isDefault: number
    verifiedAt: number
    _all: number
  }


  export type BankAccountMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    bankName?: true
    accountNumber?: true
    holderName?: true
    isDefault?: true
    verifiedAt?: true
  }

  export type BankAccountMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    bankName?: true
    accountNumber?: true
    holderName?: true
    isDefault?: true
    verifiedAt?: true
  }

  export type BankAccountCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    bankName?: true
    accountNumber?: true
    holderName?: true
    isDefault?: true
    verifiedAt?: true
    _all?: true
  }

  export type BankAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BankAccount to aggregate.
     */
    where?: BankAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankAccounts to fetch.
     */
    orderBy?: BankAccountOrderByWithRelationInput | BankAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BankAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BankAccounts
    **/
    _count?: true | BankAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BankAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BankAccountMaxAggregateInputType
  }

  export type GetBankAccountAggregateType<T extends BankAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateBankAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBankAccount[P]>
      : GetScalarType<T[P], AggregateBankAccount[P]>
  }




  export type BankAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BankAccountWhereInput
    orderBy?: BankAccountOrderByWithAggregationInput | BankAccountOrderByWithAggregationInput[]
    by: BankAccountScalarFieldEnum[] | BankAccountScalarFieldEnum
    having?: BankAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BankAccountCountAggregateInputType | true
    _min?: BankAccountMinAggregateInputType
    _max?: BankAccountMaxAggregateInputType
  }

  export type BankAccountGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    userId: string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault: boolean
    verifiedAt: Date | null
    _count: BankAccountCountAggregateOutputType | null
    _min: BankAccountMinAggregateOutputType | null
    _max: BankAccountMaxAggregateOutputType | null
  }

  type GetBankAccountGroupByPayload<T extends BankAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BankAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BankAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BankAccountGroupByOutputType[P]>
            : GetScalarType<T[P], BankAccountGroupByOutputType[P]>
        }
      >
    >


  export type BankAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    bankName?: boolean
    accountNumber?: boolean
    holderName?: boolean
    isDefault?: boolean
    verifiedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bankAccount"]>

  export type BankAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    bankName?: boolean
    accountNumber?: boolean
    holderName?: boolean
    isDefault?: boolean
    verifiedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bankAccount"]>

  export type BankAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    bankName?: boolean
    accountNumber?: boolean
    holderName?: boolean
    isDefault?: boolean
    verifiedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bankAccount"]>

  export type BankAccountSelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    bankName?: boolean
    accountNumber?: boolean
    holderName?: boolean
    isDefault?: boolean
    verifiedAt?: boolean
  }

  export type BankAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "userId" | "bankName" | "accountNumber" | "holderName" | "isDefault" | "verifiedAt", ExtArgs["result"]["bankAccount"]>
  export type BankAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type BankAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type BankAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $BankAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BankAccount"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      userId: string
      bankName: string
      accountNumber: string
      holderName: string
      isDefault: boolean
      verifiedAt: Date | null
    }, ExtArgs["result"]["bankAccount"]>
    composites: {}
  }

  type BankAccountGetPayload<S extends boolean | null | undefined | BankAccountDefaultArgs> = $Result.GetResult<Prisma.$BankAccountPayload, S>

  type BankAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BankAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BankAccountCountAggregateInputType | true
    }

  export interface BankAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BankAccount'], meta: { name: 'BankAccount' } }
    /**
     * Find zero or one BankAccount that matches the filter.
     * @param {BankAccountFindUniqueArgs} args - Arguments to find a BankAccount
     * @example
     * // Get one BankAccount
     * const bankAccount = await prisma.bankAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BankAccountFindUniqueArgs>(args: SelectSubset<T, BankAccountFindUniqueArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BankAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BankAccountFindUniqueOrThrowArgs} args - Arguments to find a BankAccount
     * @example
     * // Get one BankAccount
     * const bankAccount = await prisma.bankAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BankAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, BankAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BankAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountFindFirstArgs} args - Arguments to find a BankAccount
     * @example
     * // Get one BankAccount
     * const bankAccount = await prisma.bankAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BankAccountFindFirstArgs>(args?: SelectSubset<T, BankAccountFindFirstArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BankAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountFindFirstOrThrowArgs} args - Arguments to find a BankAccount
     * @example
     * // Get one BankAccount
     * const bankAccount = await prisma.bankAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BankAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, BankAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BankAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BankAccounts
     * const bankAccounts = await prisma.bankAccount.findMany()
     * 
     * // Get first 10 BankAccounts
     * const bankAccounts = await prisma.bankAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bankAccountWithIdOnly = await prisma.bankAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BankAccountFindManyArgs>(args?: SelectSubset<T, BankAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BankAccount.
     * @param {BankAccountCreateArgs} args - Arguments to create a BankAccount.
     * @example
     * // Create one BankAccount
     * const BankAccount = await prisma.bankAccount.create({
     *   data: {
     *     // ... data to create a BankAccount
     *   }
     * })
     * 
     */
    create<T extends BankAccountCreateArgs>(args: SelectSubset<T, BankAccountCreateArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BankAccounts.
     * @param {BankAccountCreateManyArgs} args - Arguments to create many BankAccounts.
     * @example
     * // Create many BankAccounts
     * const bankAccount = await prisma.bankAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BankAccountCreateManyArgs>(args?: SelectSubset<T, BankAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BankAccounts and returns the data saved in the database.
     * @param {BankAccountCreateManyAndReturnArgs} args - Arguments to create many BankAccounts.
     * @example
     * // Create many BankAccounts
     * const bankAccount = await prisma.bankAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BankAccounts and only return the `id`
     * const bankAccountWithIdOnly = await prisma.bankAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BankAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, BankAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BankAccount.
     * @param {BankAccountDeleteArgs} args - Arguments to delete one BankAccount.
     * @example
     * // Delete one BankAccount
     * const BankAccount = await prisma.bankAccount.delete({
     *   where: {
     *     // ... filter to delete one BankAccount
     *   }
     * })
     * 
     */
    delete<T extends BankAccountDeleteArgs>(args: SelectSubset<T, BankAccountDeleteArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BankAccount.
     * @param {BankAccountUpdateArgs} args - Arguments to update one BankAccount.
     * @example
     * // Update one BankAccount
     * const bankAccount = await prisma.bankAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BankAccountUpdateArgs>(args: SelectSubset<T, BankAccountUpdateArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BankAccounts.
     * @param {BankAccountDeleteManyArgs} args - Arguments to filter BankAccounts to delete.
     * @example
     * // Delete a few BankAccounts
     * const { count } = await prisma.bankAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BankAccountDeleteManyArgs>(args?: SelectSubset<T, BankAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BankAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BankAccounts
     * const bankAccount = await prisma.bankAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BankAccountUpdateManyArgs>(args: SelectSubset<T, BankAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BankAccounts and returns the data updated in the database.
     * @param {BankAccountUpdateManyAndReturnArgs} args - Arguments to update many BankAccounts.
     * @example
     * // Update many BankAccounts
     * const bankAccount = await prisma.bankAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BankAccounts and only return the `id`
     * const bankAccountWithIdOnly = await prisma.bankAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BankAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, BankAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BankAccount.
     * @param {BankAccountUpsertArgs} args - Arguments to update or create a BankAccount.
     * @example
     * // Update or create a BankAccount
     * const bankAccount = await prisma.bankAccount.upsert({
     *   create: {
     *     // ... data to create a BankAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BankAccount we want to update
     *   }
     * })
     */
    upsert<T extends BankAccountUpsertArgs>(args: SelectSubset<T, BankAccountUpsertArgs<ExtArgs>>): Prisma__BankAccountClient<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BankAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountCountArgs} args - Arguments to filter BankAccounts to count.
     * @example
     * // Count the number of BankAccounts
     * const count = await prisma.bankAccount.count({
     *   where: {
     *     // ... the filter for the BankAccounts we want to count
     *   }
     * })
    **/
    count<T extends BankAccountCountArgs>(
      args?: Subset<T, BankAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BankAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BankAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BankAccountAggregateArgs>(args: Subset<T, BankAccountAggregateArgs>): Prisma.PrismaPromise<GetBankAccountAggregateType<T>>

    /**
     * Group by BankAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BankAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BankAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BankAccountGroupByArgs['orderBy'] }
        : { orderBy?: BankAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BankAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBankAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BankAccount model
   */
  readonly fields: BankAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BankAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BankAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BankAccount model
   */
  interface BankAccountFieldRefs {
    readonly id: FieldRef<"BankAccount", 'String'>
    readonly createdAt: FieldRef<"BankAccount", 'DateTime'>
    readonly updatedAt: FieldRef<"BankAccount", 'DateTime'>
    readonly userId: FieldRef<"BankAccount", 'String'>
    readonly bankName: FieldRef<"BankAccount", 'String'>
    readonly accountNumber: FieldRef<"BankAccount", 'String'>
    readonly holderName: FieldRef<"BankAccount", 'String'>
    readonly isDefault: FieldRef<"BankAccount", 'Boolean'>
    readonly verifiedAt: FieldRef<"BankAccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BankAccount findUnique
   */
  export type BankAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * Filter, which BankAccount to fetch.
     */
    where: BankAccountWhereUniqueInput
  }

  /**
   * BankAccount findUniqueOrThrow
   */
  export type BankAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * Filter, which BankAccount to fetch.
     */
    where: BankAccountWhereUniqueInput
  }

  /**
   * BankAccount findFirst
   */
  export type BankAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * Filter, which BankAccount to fetch.
     */
    where?: BankAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankAccounts to fetch.
     */
    orderBy?: BankAccountOrderByWithRelationInput | BankAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BankAccounts.
     */
    cursor?: BankAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BankAccounts.
     */
    distinct?: BankAccountScalarFieldEnum | BankAccountScalarFieldEnum[]
  }

  /**
   * BankAccount findFirstOrThrow
   */
  export type BankAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * Filter, which BankAccount to fetch.
     */
    where?: BankAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankAccounts to fetch.
     */
    orderBy?: BankAccountOrderByWithRelationInput | BankAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BankAccounts.
     */
    cursor?: BankAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BankAccounts.
     */
    distinct?: BankAccountScalarFieldEnum | BankAccountScalarFieldEnum[]
  }

  /**
   * BankAccount findMany
   */
  export type BankAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * Filter, which BankAccounts to fetch.
     */
    where?: BankAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BankAccounts to fetch.
     */
    orderBy?: BankAccountOrderByWithRelationInput | BankAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BankAccounts.
     */
    cursor?: BankAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BankAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BankAccounts.
     */
    skip?: number
    distinct?: BankAccountScalarFieldEnum | BankAccountScalarFieldEnum[]
  }

  /**
   * BankAccount create
   */
  export type BankAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a BankAccount.
     */
    data: XOR<BankAccountCreateInput, BankAccountUncheckedCreateInput>
  }

  /**
   * BankAccount createMany
   */
  export type BankAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BankAccounts.
     */
    data: BankAccountCreateManyInput | BankAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BankAccount createManyAndReturn
   */
  export type BankAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * The data used to create many BankAccounts.
     */
    data: BankAccountCreateManyInput | BankAccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BankAccount update
   */
  export type BankAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a BankAccount.
     */
    data: XOR<BankAccountUpdateInput, BankAccountUncheckedUpdateInput>
    /**
     * Choose, which BankAccount to update.
     */
    where: BankAccountWhereUniqueInput
  }

  /**
   * BankAccount updateMany
   */
  export type BankAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BankAccounts.
     */
    data: XOR<BankAccountUpdateManyMutationInput, BankAccountUncheckedUpdateManyInput>
    /**
     * Filter which BankAccounts to update
     */
    where?: BankAccountWhereInput
    /**
     * Limit how many BankAccounts to update.
     */
    limit?: number
  }

  /**
   * BankAccount updateManyAndReturn
   */
  export type BankAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * The data used to update BankAccounts.
     */
    data: XOR<BankAccountUpdateManyMutationInput, BankAccountUncheckedUpdateManyInput>
    /**
     * Filter which BankAccounts to update
     */
    where?: BankAccountWhereInput
    /**
     * Limit how many BankAccounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BankAccount upsert
   */
  export type BankAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the BankAccount to update in case it exists.
     */
    where: BankAccountWhereUniqueInput
    /**
     * In case the BankAccount found by the `where` argument doesn't exist, create a new BankAccount with this data.
     */
    create: XOR<BankAccountCreateInput, BankAccountUncheckedCreateInput>
    /**
     * In case the BankAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BankAccountUpdateInput, BankAccountUncheckedUpdateInput>
  }

  /**
   * BankAccount delete
   */
  export type BankAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    /**
     * Filter which BankAccount to delete.
     */
    where: BankAccountWhereUniqueInput
  }

  /**
   * BankAccount deleteMany
   */
  export type BankAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BankAccounts to delete
     */
    where?: BankAccountWhereInput
    /**
     * Limit how many BankAccounts to delete.
     */
    limit?: number
  }

  /**
   * BankAccount without action
   */
  export type BankAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
  }


  /**
   * Model History
   */

  export type AggregateHistory = {
    _count: HistoryCountAggregateOutputType | null
    _avg: HistoryAvgAggregateOutputType | null
    _sum: HistorySumAggregateOutputType | null
    _min: HistoryMinAggregateOutputType | null
    _max: HistoryMaxAggregateOutputType | null
  }

  export type HistoryAvgAggregateOutputType = {
    amount: Decimal | null
    quantity: Decimal | null
  }

  export type HistorySumAggregateOutputType = {
    amount: Decimal | null
    quantity: Decimal | null
  }

  export type HistoryMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    productId: string | null
    kind: $Enums.HistoryKind | null
    status: $Enums.HistoryStatus | null
    amount: Decimal | null
    quantity: Decimal | null
    externalRef: string | null
    memo: string | null
    requestedAt: Date | null
    processedAt: Date | null
  }

  export type HistoryMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    productId: string | null
    kind: $Enums.HistoryKind | null
    status: $Enums.HistoryStatus | null
    amount: Decimal | null
    quantity: Decimal | null
    externalRef: string | null
    memo: string | null
    requestedAt: Date | null
    processedAt: Date | null
  }

  export type HistoryCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    userId: number
    productId: number
    kind: number
    status: number
    amount: number
    quantity: number
    externalRef: number
    memo: number
    requestedAt: number
    processedAt: number
    _all: number
  }


  export type HistoryAvgAggregateInputType = {
    amount?: true
    quantity?: true
  }

  export type HistorySumAggregateInputType = {
    amount?: true
    quantity?: true
  }

  export type HistoryMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    productId?: true
    kind?: true
    status?: true
    amount?: true
    quantity?: true
    externalRef?: true
    memo?: true
    requestedAt?: true
    processedAt?: true
  }

  export type HistoryMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    productId?: true
    kind?: true
    status?: true
    amount?: true
    quantity?: true
    externalRef?: true
    memo?: true
    requestedAt?: true
    processedAt?: true
  }

  export type HistoryCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    productId?: true
    kind?: true
    status?: true
    amount?: true
    quantity?: true
    externalRef?: true
    memo?: true
    requestedAt?: true
    processedAt?: true
    _all?: true
  }

  export type HistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which History to aggregate.
     */
    where?: HistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Histories to fetch.
     */
    orderBy?: HistoryOrderByWithRelationInput | HistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Histories
    **/
    _count?: true | HistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HistoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HistorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HistoryMaxAggregateInputType
  }

  export type GetHistoryAggregateType<T extends HistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHistory[P]>
      : GetScalarType<T[P], AggregateHistory[P]>
  }




  export type HistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HistoryWhereInput
    orderBy?: HistoryOrderByWithAggregationInput | HistoryOrderByWithAggregationInput[]
    by: HistoryScalarFieldEnum[] | HistoryScalarFieldEnum
    having?: HistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HistoryCountAggregateInputType | true
    _avg?: HistoryAvgAggregateInputType
    _sum?: HistorySumAggregateInputType
    _min?: HistoryMinAggregateInputType
    _max?: HistoryMaxAggregateInputType
  }

  export type HistoryGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    userId: string
    productId: string | null
    kind: $Enums.HistoryKind
    status: $Enums.HistoryStatus
    amount: Decimal
    quantity: Decimal | null
    externalRef: string | null
    memo: string | null
    requestedAt: Date
    processedAt: Date | null
    _count: HistoryCountAggregateOutputType | null
    _avg: HistoryAvgAggregateOutputType | null
    _sum: HistorySumAggregateOutputType | null
    _min: HistoryMinAggregateOutputType | null
    _max: HistoryMaxAggregateOutputType | null
  }

  type GetHistoryGroupByPayload<T extends HistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HistoryGroupByOutputType[P]>
            : GetScalarType<T[P], HistoryGroupByOutputType[P]>
        }
      >
    >


  export type HistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    kind?: boolean
    status?: boolean
    amount?: boolean
    quantity?: boolean
    externalRef?: boolean
    memo?: boolean
    requestedAt?: boolean
    processedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | History$productArgs<ExtArgs>
  }, ExtArgs["result"]["history"]>

  export type HistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    kind?: boolean
    status?: boolean
    amount?: boolean
    quantity?: boolean
    externalRef?: boolean
    memo?: boolean
    requestedAt?: boolean
    processedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | History$productArgs<ExtArgs>
  }, ExtArgs["result"]["history"]>

  export type HistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    kind?: boolean
    status?: boolean
    amount?: boolean
    quantity?: boolean
    externalRef?: boolean
    memo?: boolean
    requestedAt?: boolean
    processedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | History$productArgs<ExtArgs>
  }, ExtArgs["result"]["history"]>

  export type HistorySelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    kind?: boolean
    status?: boolean
    amount?: boolean
    quantity?: boolean
    externalRef?: boolean
    memo?: boolean
    requestedAt?: boolean
    processedAt?: boolean
  }

  export type HistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "userId" | "productId" | "kind" | "status" | "amount" | "quantity" | "externalRef" | "memo" | "requestedAt" | "processedAt", ExtArgs["result"]["history"]>
  export type HistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | History$productArgs<ExtArgs>
  }
  export type HistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | History$productArgs<ExtArgs>
  }
  export type HistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | History$productArgs<ExtArgs>
  }

  export type $HistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "History"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      userId: string
      productId: string | null
      kind: $Enums.HistoryKind
      status: $Enums.HistoryStatus
      amount: Prisma.Decimal
      quantity: Prisma.Decimal | null
      externalRef: string | null
      memo: string | null
      requestedAt: Date
      processedAt: Date | null
    }, ExtArgs["result"]["history"]>
    composites: {}
  }

  type HistoryGetPayload<S extends boolean | null | undefined | HistoryDefaultArgs> = $Result.GetResult<Prisma.$HistoryPayload, S>

  type HistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HistoryCountAggregateInputType | true
    }

  export interface HistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['History'], meta: { name: 'History' } }
    /**
     * Find zero or one History that matches the filter.
     * @param {HistoryFindUniqueArgs} args - Arguments to find a History
     * @example
     * // Get one History
     * const history = await prisma.history.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HistoryFindUniqueArgs>(args: SelectSubset<T, HistoryFindUniqueArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one History that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HistoryFindUniqueOrThrowArgs} args - Arguments to find a History
     * @example
     * // Get one History
     * const history = await prisma.history.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, HistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first History that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryFindFirstArgs} args - Arguments to find a History
     * @example
     * // Get one History
     * const history = await prisma.history.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HistoryFindFirstArgs>(args?: SelectSubset<T, HistoryFindFirstArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first History that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryFindFirstOrThrowArgs} args - Arguments to find a History
     * @example
     * // Get one History
     * const history = await prisma.history.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, HistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Histories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Histories
     * const histories = await prisma.history.findMany()
     * 
     * // Get first 10 Histories
     * const histories = await prisma.history.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const historyWithIdOnly = await prisma.history.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HistoryFindManyArgs>(args?: SelectSubset<T, HistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a History.
     * @param {HistoryCreateArgs} args - Arguments to create a History.
     * @example
     * // Create one History
     * const History = await prisma.history.create({
     *   data: {
     *     // ... data to create a History
     *   }
     * })
     * 
     */
    create<T extends HistoryCreateArgs>(args: SelectSubset<T, HistoryCreateArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Histories.
     * @param {HistoryCreateManyArgs} args - Arguments to create many Histories.
     * @example
     * // Create many Histories
     * const history = await prisma.history.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HistoryCreateManyArgs>(args?: SelectSubset<T, HistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Histories and returns the data saved in the database.
     * @param {HistoryCreateManyAndReturnArgs} args - Arguments to create many Histories.
     * @example
     * // Create many Histories
     * const history = await prisma.history.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Histories and only return the `id`
     * const historyWithIdOnly = await prisma.history.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, HistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a History.
     * @param {HistoryDeleteArgs} args - Arguments to delete one History.
     * @example
     * // Delete one History
     * const History = await prisma.history.delete({
     *   where: {
     *     // ... filter to delete one History
     *   }
     * })
     * 
     */
    delete<T extends HistoryDeleteArgs>(args: SelectSubset<T, HistoryDeleteArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one History.
     * @param {HistoryUpdateArgs} args - Arguments to update one History.
     * @example
     * // Update one History
     * const history = await prisma.history.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HistoryUpdateArgs>(args: SelectSubset<T, HistoryUpdateArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Histories.
     * @param {HistoryDeleteManyArgs} args - Arguments to filter Histories to delete.
     * @example
     * // Delete a few Histories
     * const { count } = await prisma.history.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HistoryDeleteManyArgs>(args?: SelectSubset<T, HistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Histories
     * const history = await prisma.history.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HistoryUpdateManyArgs>(args: SelectSubset<T, HistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Histories and returns the data updated in the database.
     * @param {HistoryUpdateManyAndReturnArgs} args - Arguments to update many Histories.
     * @example
     * // Update many Histories
     * const history = await prisma.history.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Histories and only return the `id`
     * const historyWithIdOnly = await prisma.history.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends HistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, HistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one History.
     * @param {HistoryUpsertArgs} args - Arguments to update or create a History.
     * @example
     * // Update or create a History
     * const history = await prisma.history.upsert({
     *   create: {
     *     // ... data to create a History
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the History we want to update
     *   }
     * })
     */
    upsert<T extends HistoryUpsertArgs>(args: SelectSubset<T, HistoryUpsertArgs<ExtArgs>>): Prisma__HistoryClient<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryCountArgs} args - Arguments to filter Histories to count.
     * @example
     * // Count the number of Histories
     * const count = await prisma.history.count({
     *   where: {
     *     // ... the filter for the Histories we want to count
     *   }
     * })
    **/
    count<T extends HistoryCountArgs>(
      args?: Subset<T, HistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a History.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HistoryAggregateArgs>(args: Subset<T, HistoryAggregateArgs>): Prisma.PrismaPromise<GetHistoryAggregateType<T>>

    /**
     * Group by History.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HistoryGroupByArgs['orderBy'] }
        : { orderBy?: HistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the History model
   */
  readonly fields: HistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for History.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    product<T extends History$productArgs<ExtArgs> = {}>(args?: Subset<T, History$productArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the History model
   */
  interface HistoryFieldRefs {
    readonly id: FieldRef<"History", 'String'>
    readonly createdAt: FieldRef<"History", 'DateTime'>
    readonly updatedAt: FieldRef<"History", 'DateTime'>
    readonly userId: FieldRef<"History", 'String'>
    readonly productId: FieldRef<"History", 'String'>
    readonly kind: FieldRef<"History", 'HistoryKind'>
    readonly status: FieldRef<"History", 'HistoryStatus'>
    readonly amount: FieldRef<"History", 'Decimal'>
    readonly quantity: FieldRef<"History", 'Decimal'>
    readonly externalRef: FieldRef<"History", 'String'>
    readonly memo: FieldRef<"History", 'String'>
    readonly requestedAt: FieldRef<"History", 'DateTime'>
    readonly processedAt: FieldRef<"History", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * History findUnique
   */
  export type HistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * Filter, which History to fetch.
     */
    where: HistoryWhereUniqueInput
  }

  /**
   * History findUniqueOrThrow
   */
  export type HistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * Filter, which History to fetch.
     */
    where: HistoryWhereUniqueInput
  }

  /**
   * History findFirst
   */
  export type HistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * Filter, which History to fetch.
     */
    where?: HistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Histories to fetch.
     */
    orderBy?: HistoryOrderByWithRelationInput | HistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Histories.
     */
    cursor?: HistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Histories.
     */
    distinct?: HistoryScalarFieldEnum | HistoryScalarFieldEnum[]
  }

  /**
   * History findFirstOrThrow
   */
  export type HistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * Filter, which History to fetch.
     */
    where?: HistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Histories to fetch.
     */
    orderBy?: HistoryOrderByWithRelationInput | HistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Histories.
     */
    cursor?: HistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Histories.
     */
    distinct?: HistoryScalarFieldEnum | HistoryScalarFieldEnum[]
  }

  /**
   * History findMany
   */
  export type HistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * Filter, which Histories to fetch.
     */
    where?: HistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Histories to fetch.
     */
    orderBy?: HistoryOrderByWithRelationInput | HistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Histories.
     */
    cursor?: HistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Histories.
     */
    skip?: number
    distinct?: HistoryScalarFieldEnum | HistoryScalarFieldEnum[]
  }

  /**
   * History create
   */
  export type HistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a History.
     */
    data: XOR<HistoryCreateInput, HistoryUncheckedCreateInput>
  }

  /**
   * History createMany
   */
  export type HistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Histories.
     */
    data: HistoryCreateManyInput | HistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * History createManyAndReturn
   */
  export type HistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * The data used to create many Histories.
     */
    data: HistoryCreateManyInput | HistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * History update
   */
  export type HistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a History.
     */
    data: XOR<HistoryUpdateInput, HistoryUncheckedUpdateInput>
    /**
     * Choose, which History to update.
     */
    where: HistoryWhereUniqueInput
  }

  /**
   * History updateMany
   */
  export type HistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Histories.
     */
    data: XOR<HistoryUpdateManyMutationInput, HistoryUncheckedUpdateManyInput>
    /**
     * Filter which Histories to update
     */
    where?: HistoryWhereInput
    /**
     * Limit how many Histories to update.
     */
    limit?: number
  }

  /**
   * History updateManyAndReturn
   */
  export type HistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * The data used to update Histories.
     */
    data: XOR<HistoryUpdateManyMutationInput, HistoryUncheckedUpdateManyInput>
    /**
     * Filter which Histories to update
     */
    where?: HistoryWhereInput
    /**
     * Limit how many Histories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * History upsert
   */
  export type HistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the History to update in case it exists.
     */
    where: HistoryWhereUniqueInput
    /**
     * In case the History found by the `where` argument doesn't exist, create a new History with this data.
     */
    create: XOR<HistoryCreateInput, HistoryUncheckedCreateInput>
    /**
     * In case the History was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HistoryUpdateInput, HistoryUncheckedUpdateInput>
  }

  /**
   * History delete
   */
  export type HistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    /**
     * Filter which History to delete.
     */
    where: HistoryWhereUniqueInput
  }

  /**
   * History deleteMany
   */
  export type HistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Histories to delete
     */
    where?: HistoryWhereInput
    /**
     * Limit how many Histories to delete.
     */
    limit?: number
  }

  /**
   * History.product
   */
  export type History$productArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    where?: ProductWhereInput
  }

  /**
   * History without action
   */
  export type HistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
  }


  /**
   * Model Inquiry
   */

  export type AggregateInquiry = {
    _count: InquiryCountAggregateOutputType | null
    _min: InquiryMinAggregateOutputType | null
    _max: InquiryMaxAggregateOutputType | null
  }

  export type InquiryMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    type: $Enums.InquiryType | null
    status: $Enums.InquiryStatus | null
    authorName: string | null
    phone: string | null
    title: string | null
    body: string | null
    assigneeId: string | null
  }

  export type InquiryMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    type: $Enums.InquiryType | null
    status: $Enums.InquiryStatus | null
    authorName: string | null
    phone: string | null
    title: string | null
    body: string | null
    assigneeId: string | null
  }

  export type InquiryCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    userId: number
    type: number
    status: number
    authorName: number
    phone: number
    title: number
    body: number
    assigneeId: number
    _all: number
  }


  export type InquiryMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    type?: true
    status?: true
    authorName?: true
    phone?: true
    title?: true
    body?: true
    assigneeId?: true
  }

  export type InquiryMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    type?: true
    status?: true
    authorName?: true
    phone?: true
    title?: true
    body?: true
    assigneeId?: true
  }

  export type InquiryCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    type?: true
    status?: true
    authorName?: true
    phone?: true
    title?: true
    body?: true
    assigneeId?: true
    _all?: true
  }

  export type InquiryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inquiry to aggregate.
     */
    where?: InquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquiries to fetch.
     */
    orderBy?: InquiryOrderByWithRelationInput | InquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Inquiries
    **/
    _count?: true | InquiryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InquiryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InquiryMaxAggregateInputType
  }

  export type GetInquiryAggregateType<T extends InquiryAggregateArgs> = {
        [P in keyof T & keyof AggregateInquiry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInquiry[P]>
      : GetScalarType<T[P], AggregateInquiry[P]>
  }




  export type InquiryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InquiryWhereInput
    orderBy?: InquiryOrderByWithAggregationInput | InquiryOrderByWithAggregationInput[]
    by: InquiryScalarFieldEnum[] | InquiryScalarFieldEnum
    having?: InquiryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InquiryCountAggregateInputType | true
    _min?: InquiryMinAggregateInputType
    _max?: InquiryMaxAggregateInputType
  }

  export type InquiryGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    userId: string | null
    type: $Enums.InquiryType
    status: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId: string | null
    _count: InquiryCountAggregateOutputType | null
    _min: InquiryMinAggregateOutputType | null
    _max: InquiryMaxAggregateOutputType | null
  }

  type GetInquiryGroupByPayload<T extends InquiryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InquiryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InquiryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InquiryGroupByOutputType[P]>
            : GetScalarType<T[P], InquiryGroupByOutputType[P]>
        }
      >
    >


  export type InquirySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    status?: boolean
    authorName?: boolean
    phone?: boolean
    title?: boolean
    body?: boolean
    assigneeId?: boolean
    attachments?: boolean | Inquiry$attachmentsArgs<ExtArgs>
    user?: boolean | Inquiry$userArgs<ExtArgs>
    _count?: boolean | InquiryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inquiry"]>

  export type InquirySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    status?: boolean
    authorName?: boolean
    phone?: boolean
    title?: boolean
    body?: boolean
    assigneeId?: boolean
    user?: boolean | Inquiry$userArgs<ExtArgs>
  }, ExtArgs["result"]["inquiry"]>

  export type InquirySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    status?: boolean
    authorName?: boolean
    phone?: boolean
    title?: boolean
    body?: boolean
    assigneeId?: boolean
    user?: boolean | Inquiry$userArgs<ExtArgs>
  }, ExtArgs["result"]["inquiry"]>

  export type InquirySelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    status?: boolean
    authorName?: boolean
    phone?: boolean
    title?: boolean
    body?: boolean
    assigneeId?: boolean
  }

  export type InquiryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "userId" | "type" | "status" | "authorName" | "phone" | "title" | "body" | "assigneeId", ExtArgs["result"]["inquiry"]>
  export type InquiryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attachments?: boolean | Inquiry$attachmentsArgs<ExtArgs>
    user?: boolean | Inquiry$userArgs<ExtArgs>
    _count?: boolean | InquiryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InquiryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Inquiry$userArgs<ExtArgs>
  }
  export type InquiryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | Inquiry$userArgs<ExtArgs>
  }

  export type $InquiryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Inquiry"
    objects: {
      attachments: Prisma.$InquiryAttachmentPayload<ExtArgs>[]
      user: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      userId: string | null
      type: $Enums.InquiryType
      status: $Enums.InquiryStatus
      authorName: string
      phone: string
      title: string
      body: string
      assigneeId: string | null
    }, ExtArgs["result"]["inquiry"]>
    composites: {}
  }

  type InquiryGetPayload<S extends boolean | null | undefined | InquiryDefaultArgs> = $Result.GetResult<Prisma.$InquiryPayload, S>

  type InquiryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InquiryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InquiryCountAggregateInputType | true
    }

  export interface InquiryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Inquiry'], meta: { name: 'Inquiry' } }
    /**
     * Find zero or one Inquiry that matches the filter.
     * @param {InquiryFindUniqueArgs} args - Arguments to find a Inquiry
     * @example
     * // Get one Inquiry
     * const inquiry = await prisma.inquiry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InquiryFindUniqueArgs>(args: SelectSubset<T, InquiryFindUniqueArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Inquiry that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InquiryFindUniqueOrThrowArgs} args - Arguments to find a Inquiry
     * @example
     * // Get one Inquiry
     * const inquiry = await prisma.inquiry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InquiryFindUniqueOrThrowArgs>(args: SelectSubset<T, InquiryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inquiry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryFindFirstArgs} args - Arguments to find a Inquiry
     * @example
     * // Get one Inquiry
     * const inquiry = await prisma.inquiry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InquiryFindFirstArgs>(args?: SelectSubset<T, InquiryFindFirstArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inquiry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryFindFirstOrThrowArgs} args - Arguments to find a Inquiry
     * @example
     * // Get one Inquiry
     * const inquiry = await prisma.inquiry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InquiryFindFirstOrThrowArgs>(args?: SelectSubset<T, InquiryFindFirstOrThrowArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Inquiries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inquiries
     * const inquiries = await prisma.inquiry.findMany()
     * 
     * // Get first 10 Inquiries
     * const inquiries = await prisma.inquiry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inquiryWithIdOnly = await prisma.inquiry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InquiryFindManyArgs>(args?: SelectSubset<T, InquiryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Inquiry.
     * @param {InquiryCreateArgs} args - Arguments to create a Inquiry.
     * @example
     * // Create one Inquiry
     * const Inquiry = await prisma.inquiry.create({
     *   data: {
     *     // ... data to create a Inquiry
     *   }
     * })
     * 
     */
    create<T extends InquiryCreateArgs>(args: SelectSubset<T, InquiryCreateArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Inquiries.
     * @param {InquiryCreateManyArgs} args - Arguments to create many Inquiries.
     * @example
     * // Create many Inquiries
     * const inquiry = await prisma.inquiry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InquiryCreateManyArgs>(args?: SelectSubset<T, InquiryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Inquiries and returns the data saved in the database.
     * @param {InquiryCreateManyAndReturnArgs} args - Arguments to create many Inquiries.
     * @example
     * // Create many Inquiries
     * const inquiry = await prisma.inquiry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Inquiries and only return the `id`
     * const inquiryWithIdOnly = await prisma.inquiry.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InquiryCreateManyAndReturnArgs>(args?: SelectSubset<T, InquiryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Inquiry.
     * @param {InquiryDeleteArgs} args - Arguments to delete one Inquiry.
     * @example
     * // Delete one Inquiry
     * const Inquiry = await prisma.inquiry.delete({
     *   where: {
     *     // ... filter to delete one Inquiry
     *   }
     * })
     * 
     */
    delete<T extends InquiryDeleteArgs>(args: SelectSubset<T, InquiryDeleteArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Inquiry.
     * @param {InquiryUpdateArgs} args - Arguments to update one Inquiry.
     * @example
     * // Update one Inquiry
     * const inquiry = await prisma.inquiry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InquiryUpdateArgs>(args: SelectSubset<T, InquiryUpdateArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Inquiries.
     * @param {InquiryDeleteManyArgs} args - Arguments to filter Inquiries to delete.
     * @example
     * // Delete a few Inquiries
     * const { count } = await prisma.inquiry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InquiryDeleteManyArgs>(args?: SelectSubset<T, InquiryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inquiries
     * const inquiry = await prisma.inquiry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InquiryUpdateManyArgs>(args: SelectSubset<T, InquiryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inquiries and returns the data updated in the database.
     * @param {InquiryUpdateManyAndReturnArgs} args - Arguments to update many Inquiries.
     * @example
     * // Update many Inquiries
     * const inquiry = await prisma.inquiry.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Inquiries and only return the `id`
     * const inquiryWithIdOnly = await prisma.inquiry.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InquiryUpdateManyAndReturnArgs>(args: SelectSubset<T, InquiryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Inquiry.
     * @param {InquiryUpsertArgs} args - Arguments to update or create a Inquiry.
     * @example
     * // Update or create a Inquiry
     * const inquiry = await prisma.inquiry.upsert({
     *   create: {
     *     // ... data to create a Inquiry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inquiry we want to update
     *   }
     * })
     */
    upsert<T extends InquiryUpsertArgs>(args: SelectSubset<T, InquiryUpsertArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Inquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryCountArgs} args - Arguments to filter Inquiries to count.
     * @example
     * // Count the number of Inquiries
     * const count = await prisma.inquiry.count({
     *   where: {
     *     // ... the filter for the Inquiries we want to count
     *   }
     * })
    **/
    count<T extends InquiryCountArgs>(
      args?: Subset<T, InquiryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InquiryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Inquiry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InquiryAggregateArgs>(args: Subset<T, InquiryAggregateArgs>): Prisma.PrismaPromise<GetInquiryAggregateType<T>>

    /**
     * Group by Inquiry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InquiryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InquiryGroupByArgs['orderBy'] }
        : { orderBy?: InquiryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InquiryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInquiryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Inquiry model
   */
  readonly fields: InquiryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Inquiry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InquiryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    attachments<T extends Inquiry$attachmentsArgs<ExtArgs> = {}>(args?: Subset<T, Inquiry$attachmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    user<T extends Inquiry$userArgs<ExtArgs> = {}>(args?: Subset<T, Inquiry$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Inquiry model
   */
  interface InquiryFieldRefs {
    readonly id: FieldRef<"Inquiry", 'String'>
    readonly createdAt: FieldRef<"Inquiry", 'DateTime'>
    readonly updatedAt: FieldRef<"Inquiry", 'DateTime'>
    readonly userId: FieldRef<"Inquiry", 'String'>
    readonly type: FieldRef<"Inquiry", 'InquiryType'>
    readonly status: FieldRef<"Inquiry", 'InquiryStatus'>
    readonly authorName: FieldRef<"Inquiry", 'String'>
    readonly phone: FieldRef<"Inquiry", 'String'>
    readonly title: FieldRef<"Inquiry", 'String'>
    readonly body: FieldRef<"Inquiry", 'String'>
    readonly assigneeId: FieldRef<"Inquiry", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Inquiry findUnique
   */
  export type InquiryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * Filter, which Inquiry to fetch.
     */
    where: InquiryWhereUniqueInput
  }

  /**
   * Inquiry findUniqueOrThrow
   */
  export type InquiryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * Filter, which Inquiry to fetch.
     */
    where: InquiryWhereUniqueInput
  }

  /**
   * Inquiry findFirst
   */
  export type InquiryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * Filter, which Inquiry to fetch.
     */
    where?: InquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquiries to fetch.
     */
    orderBy?: InquiryOrderByWithRelationInput | InquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inquiries.
     */
    cursor?: InquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inquiries.
     */
    distinct?: InquiryScalarFieldEnum | InquiryScalarFieldEnum[]
  }

  /**
   * Inquiry findFirstOrThrow
   */
  export type InquiryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * Filter, which Inquiry to fetch.
     */
    where?: InquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquiries to fetch.
     */
    orderBy?: InquiryOrderByWithRelationInput | InquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inquiries.
     */
    cursor?: InquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inquiries.
     */
    distinct?: InquiryScalarFieldEnum | InquiryScalarFieldEnum[]
  }

  /**
   * Inquiry findMany
   */
  export type InquiryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * Filter, which Inquiries to fetch.
     */
    where?: InquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquiries to fetch.
     */
    orderBy?: InquiryOrderByWithRelationInput | InquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Inquiries.
     */
    cursor?: InquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquiries.
     */
    skip?: number
    distinct?: InquiryScalarFieldEnum | InquiryScalarFieldEnum[]
  }

  /**
   * Inquiry create
   */
  export type InquiryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * The data needed to create a Inquiry.
     */
    data: XOR<InquiryCreateInput, InquiryUncheckedCreateInput>
  }

  /**
   * Inquiry createMany
   */
  export type InquiryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Inquiries.
     */
    data: InquiryCreateManyInput | InquiryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inquiry createManyAndReturn
   */
  export type InquiryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * The data used to create many Inquiries.
     */
    data: InquiryCreateManyInput | InquiryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inquiry update
   */
  export type InquiryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * The data needed to update a Inquiry.
     */
    data: XOR<InquiryUpdateInput, InquiryUncheckedUpdateInput>
    /**
     * Choose, which Inquiry to update.
     */
    where: InquiryWhereUniqueInput
  }

  /**
   * Inquiry updateMany
   */
  export type InquiryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Inquiries.
     */
    data: XOR<InquiryUpdateManyMutationInput, InquiryUncheckedUpdateManyInput>
    /**
     * Filter which Inquiries to update
     */
    where?: InquiryWhereInput
    /**
     * Limit how many Inquiries to update.
     */
    limit?: number
  }

  /**
   * Inquiry updateManyAndReturn
   */
  export type InquiryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * The data used to update Inquiries.
     */
    data: XOR<InquiryUpdateManyMutationInput, InquiryUncheckedUpdateManyInput>
    /**
     * Filter which Inquiries to update
     */
    where?: InquiryWhereInput
    /**
     * Limit how many Inquiries to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Inquiry upsert
   */
  export type InquiryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * The filter to search for the Inquiry to update in case it exists.
     */
    where: InquiryWhereUniqueInput
    /**
     * In case the Inquiry found by the `where` argument doesn't exist, create a new Inquiry with this data.
     */
    create: XOR<InquiryCreateInput, InquiryUncheckedCreateInput>
    /**
     * In case the Inquiry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InquiryUpdateInput, InquiryUncheckedUpdateInput>
  }

  /**
   * Inquiry delete
   */
  export type InquiryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    /**
     * Filter which Inquiry to delete.
     */
    where: InquiryWhereUniqueInput
  }

  /**
   * Inquiry deleteMany
   */
  export type InquiryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inquiries to delete
     */
    where?: InquiryWhereInput
    /**
     * Limit how many Inquiries to delete.
     */
    limit?: number
  }

  /**
   * Inquiry.attachments
   */
  export type Inquiry$attachmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    where?: InquiryAttachmentWhereInput
    orderBy?: InquiryAttachmentOrderByWithRelationInput | InquiryAttachmentOrderByWithRelationInput[]
    cursor?: InquiryAttachmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InquiryAttachmentScalarFieldEnum | InquiryAttachmentScalarFieldEnum[]
  }

  /**
   * Inquiry.user
   */
  export type Inquiry$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * Inquiry without action
   */
  export type InquiryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
  }


  /**
   * Model InquiryAttachment
   */

  export type AggregateInquiryAttachment = {
    _count: InquiryAttachmentCountAggregateOutputType | null
    _avg: InquiryAttachmentAvgAggregateOutputType | null
    _sum: InquiryAttachmentSumAggregateOutputType | null
    _min: InquiryAttachmentMinAggregateOutputType | null
    _max: InquiryAttachmentMaxAggregateOutputType | null
  }

  export type InquiryAttachmentAvgAggregateOutputType = {
    fileSize: number | null
  }

  export type InquiryAttachmentSumAggregateOutputType = {
    fileSize: number | null
  }

  export type InquiryAttachmentMinAggregateOutputType = {
    id: string | null
    inquiryId: string | null
    fileName: string | null
    fileUrl: string | null
    fileSize: number | null
    mimeType: string | null
  }

  export type InquiryAttachmentMaxAggregateOutputType = {
    id: string | null
    inquiryId: string | null
    fileName: string | null
    fileUrl: string | null
    fileSize: number | null
    mimeType: string | null
  }

  export type InquiryAttachmentCountAggregateOutputType = {
    id: number
    inquiryId: number
    fileName: number
    fileUrl: number
    fileSize: number
    mimeType: number
    _all: number
  }


  export type InquiryAttachmentAvgAggregateInputType = {
    fileSize?: true
  }

  export type InquiryAttachmentSumAggregateInputType = {
    fileSize?: true
  }

  export type InquiryAttachmentMinAggregateInputType = {
    id?: true
    inquiryId?: true
    fileName?: true
    fileUrl?: true
    fileSize?: true
    mimeType?: true
  }

  export type InquiryAttachmentMaxAggregateInputType = {
    id?: true
    inquiryId?: true
    fileName?: true
    fileUrl?: true
    fileSize?: true
    mimeType?: true
  }

  export type InquiryAttachmentCountAggregateInputType = {
    id?: true
    inquiryId?: true
    fileName?: true
    fileUrl?: true
    fileSize?: true
    mimeType?: true
    _all?: true
  }

  export type InquiryAttachmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InquiryAttachment to aggregate.
     */
    where?: InquiryAttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InquiryAttachments to fetch.
     */
    orderBy?: InquiryAttachmentOrderByWithRelationInput | InquiryAttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InquiryAttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InquiryAttachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InquiryAttachments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InquiryAttachments
    **/
    _count?: true | InquiryAttachmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InquiryAttachmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InquiryAttachmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InquiryAttachmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InquiryAttachmentMaxAggregateInputType
  }

  export type GetInquiryAttachmentAggregateType<T extends InquiryAttachmentAggregateArgs> = {
        [P in keyof T & keyof AggregateInquiryAttachment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInquiryAttachment[P]>
      : GetScalarType<T[P], AggregateInquiryAttachment[P]>
  }




  export type InquiryAttachmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InquiryAttachmentWhereInput
    orderBy?: InquiryAttachmentOrderByWithAggregationInput | InquiryAttachmentOrderByWithAggregationInput[]
    by: InquiryAttachmentScalarFieldEnum[] | InquiryAttachmentScalarFieldEnum
    having?: InquiryAttachmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InquiryAttachmentCountAggregateInputType | true
    _avg?: InquiryAttachmentAvgAggregateInputType
    _sum?: InquiryAttachmentSumAggregateInputType
    _min?: InquiryAttachmentMinAggregateInputType
    _max?: InquiryAttachmentMaxAggregateInputType
  }

  export type InquiryAttachmentGroupByOutputType = {
    id: string
    inquiryId: string
    fileName: string
    fileUrl: string
    fileSize: number | null
    mimeType: string | null
    _count: InquiryAttachmentCountAggregateOutputType | null
    _avg: InquiryAttachmentAvgAggregateOutputType | null
    _sum: InquiryAttachmentSumAggregateOutputType | null
    _min: InquiryAttachmentMinAggregateOutputType | null
    _max: InquiryAttachmentMaxAggregateOutputType | null
  }

  type GetInquiryAttachmentGroupByPayload<T extends InquiryAttachmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InquiryAttachmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InquiryAttachmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InquiryAttachmentGroupByOutputType[P]>
            : GetScalarType<T[P], InquiryAttachmentGroupByOutputType[P]>
        }
      >
    >


  export type InquiryAttachmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    inquiryId?: boolean
    fileName?: boolean
    fileUrl?: boolean
    fileSize?: boolean
    mimeType?: boolean
    inquiry?: boolean | InquiryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inquiryAttachment"]>

  export type InquiryAttachmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    inquiryId?: boolean
    fileName?: boolean
    fileUrl?: boolean
    fileSize?: boolean
    mimeType?: boolean
    inquiry?: boolean | InquiryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inquiryAttachment"]>

  export type InquiryAttachmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    inquiryId?: boolean
    fileName?: boolean
    fileUrl?: boolean
    fileSize?: boolean
    mimeType?: boolean
    inquiry?: boolean | InquiryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inquiryAttachment"]>

  export type InquiryAttachmentSelectScalar = {
    id?: boolean
    inquiryId?: boolean
    fileName?: boolean
    fileUrl?: boolean
    fileSize?: boolean
    mimeType?: boolean
  }

  export type InquiryAttachmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "inquiryId" | "fileName" | "fileUrl" | "fileSize" | "mimeType", ExtArgs["result"]["inquiryAttachment"]>
  export type InquiryAttachmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inquiry?: boolean | InquiryDefaultArgs<ExtArgs>
  }
  export type InquiryAttachmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inquiry?: boolean | InquiryDefaultArgs<ExtArgs>
  }
  export type InquiryAttachmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inquiry?: boolean | InquiryDefaultArgs<ExtArgs>
  }

  export type $InquiryAttachmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InquiryAttachment"
    objects: {
      inquiry: Prisma.$InquiryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      inquiryId: string
      fileName: string
      fileUrl: string
      fileSize: number | null
      mimeType: string | null
    }, ExtArgs["result"]["inquiryAttachment"]>
    composites: {}
  }

  type InquiryAttachmentGetPayload<S extends boolean | null | undefined | InquiryAttachmentDefaultArgs> = $Result.GetResult<Prisma.$InquiryAttachmentPayload, S>

  type InquiryAttachmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InquiryAttachmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InquiryAttachmentCountAggregateInputType | true
    }

  export interface InquiryAttachmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InquiryAttachment'], meta: { name: 'InquiryAttachment' } }
    /**
     * Find zero or one InquiryAttachment that matches the filter.
     * @param {InquiryAttachmentFindUniqueArgs} args - Arguments to find a InquiryAttachment
     * @example
     * // Get one InquiryAttachment
     * const inquiryAttachment = await prisma.inquiryAttachment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InquiryAttachmentFindUniqueArgs>(args: SelectSubset<T, InquiryAttachmentFindUniqueArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InquiryAttachment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InquiryAttachmentFindUniqueOrThrowArgs} args - Arguments to find a InquiryAttachment
     * @example
     * // Get one InquiryAttachment
     * const inquiryAttachment = await prisma.inquiryAttachment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InquiryAttachmentFindUniqueOrThrowArgs>(args: SelectSubset<T, InquiryAttachmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InquiryAttachment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentFindFirstArgs} args - Arguments to find a InquiryAttachment
     * @example
     * // Get one InquiryAttachment
     * const inquiryAttachment = await prisma.inquiryAttachment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InquiryAttachmentFindFirstArgs>(args?: SelectSubset<T, InquiryAttachmentFindFirstArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InquiryAttachment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentFindFirstOrThrowArgs} args - Arguments to find a InquiryAttachment
     * @example
     * // Get one InquiryAttachment
     * const inquiryAttachment = await prisma.inquiryAttachment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InquiryAttachmentFindFirstOrThrowArgs>(args?: SelectSubset<T, InquiryAttachmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InquiryAttachments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InquiryAttachments
     * const inquiryAttachments = await prisma.inquiryAttachment.findMany()
     * 
     * // Get first 10 InquiryAttachments
     * const inquiryAttachments = await prisma.inquiryAttachment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inquiryAttachmentWithIdOnly = await prisma.inquiryAttachment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InquiryAttachmentFindManyArgs>(args?: SelectSubset<T, InquiryAttachmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InquiryAttachment.
     * @param {InquiryAttachmentCreateArgs} args - Arguments to create a InquiryAttachment.
     * @example
     * // Create one InquiryAttachment
     * const InquiryAttachment = await prisma.inquiryAttachment.create({
     *   data: {
     *     // ... data to create a InquiryAttachment
     *   }
     * })
     * 
     */
    create<T extends InquiryAttachmentCreateArgs>(args: SelectSubset<T, InquiryAttachmentCreateArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InquiryAttachments.
     * @param {InquiryAttachmentCreateManyArgs} args - Arguments to create many InquiryAttachments.
     * @example
     * // Create many InquiryAttachments
     * const inquiryAttachment = await prisma.inquiryAttachment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InquiryAttachmentCreateManyArgs>(args?: SelectSubset<T, InquiryAttachmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InquiryAttachments and returns the data saved in the database.
     * @param {InquiryAttachmentCreateManyAndReturnArgs} args - Arguments to create many InquiryAttachments.
     * @example
     * // Create many InquiryAttachments
     * const inquiryAttachment = await prisma.inquiryAttachment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InquiryAttachments and only return the `id`
     * const inquiryAttachmentWithIdOnly = await prisma.inquiryAttachment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InquiryAttachmentCreateManyAndReturnArgs>(args?: SelectSubset<T, InquiryAttachmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InquiryAttachment.
     * @param {InquiryAttachmentDeleteArgs} args - Arguments to delete one InquiryAttachment.
     * @example
     * // Delete one InquiryAttachment
     * const InquiryAttachment = await prisma.inquiryAttachment.delete({
     *   where: {
     *     // ... filter to delete one InquiryAttachment
     *   }
     * })
     * 
     */
    delete<T extends InquiryAttachmentDeleteArgs>(args: SelectSubset<T, InquiryAttachmentDeleteArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InquiryAttachment.
     * @param {InquiryAttachmentUpdateArgs} args - Arguments to update one InquiryAttachment.
     * @example
     * // Update one InquiryAttachment
     * const inquiryAttachment = await prisma.inquiryAttachment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InquiryAttachmentUpdateArgs>(args: SelectSubset<T, InquiryAttachmentUpdateArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InquiryAttachments.
     * @param {InquiryAttachmentDeleteManyArgs} args - Arguments to filter InquiryAttachments to delete.
     * @example
     * // Delete a few InquiryAttachments
     * const { count } = await prisma.inquiryAttachment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InquiryAttachmentDeleteManyArgs>(args?: SelectSubset<T, InquiryAttachmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InquiryAttachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InquiryAttachments
     * const inquiryAttachment = await prisma.inquiryAttachment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InquiryAttachmentUpdateManyArgs>(args: SelectSubset<T, InquiryAttachmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InquiryAttachments and returns the data updated in the database.
     * @param {InquiryAttachmentUpdateManyAndReturnArgs} args - Arguments to update many InquiryAttachments.
     * @example
     * // Update many InquiryAttachments
     * const inquiryAttachment = await prisma.inquiryAttachment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InquiryAttachments and only return the `id`
     * const inquiryAttachmentWithIdOnly = await prisma.inquiryAttachment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InquiryAttachmentUpdateManyAndReturnArgs>(args: SelectSubset<T, InquiryAttachmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InquiryAttachment.
     * @param {InquiryAttachmentUpsertArgs} args - Arguments to update or create a InquiryAttachment.
     * @example
     * // Update or create a InquiryAttachment
     * const inquiryAttachment = await prisma.inquiryAttachment.upsert({
     *   create: {
     *     // ... data to create a InquiryAttachment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InquiryAttachment we want to update
     *   }
     * })
     */
    upsert<T extends InquiryAttachmentUpsertArgs>(args: SelectSubset<T, InquiryAttachmentUpsertArgs<ExtArgs>>): Prisma__InquiryAttachmentClient<$Result.GetResult<Prisma.$InquiryAttachmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InquiryAttachments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentCountArgs} args - Arguments to filter InquiryAttachments to count.
     * @example
     * // Count the number of InquiryAttachments
     * const count = await prisma.inquiryAttachment.count({
     *   where: {
     *     // ... the filter for the InquiryAttachments we want to count
     *   }
     * })
    **/
    count<T extends InquiryAttachmentCountArgs>(
      args?: Subset<T, InquiryAttachmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InquiryAttachmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InquiryAttachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InquiryAttachmentAggregateArgs>(args: Subset<T, InquiryAttachmentAggregateArgs>): Prisma.PrismaPromise<GetInquiryAttachmentAggregateType<T>>

    /**
     * Group by InquiryAttachment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquiryAttachmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InquiryAttachmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InquiryAttachmentGroupByArgs['orderBy'] }
        : { orderBy?: InquiryAttachmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InquiryAttachmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInquiryAttachmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InquiryAttachment model
   */
  readonly fields: InquiryAttachmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InquiryAttachment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InquiryAttachmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inquiry<T extends InquiryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InquiryDefaultArgs<ExtArgs>>): Prisma__InquiryClient<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InquiryAttachment model
   */
  interface InquiryAttachmentFieldRefs {
    readonly id: FieldRef<"InquiryAttachment", 'String'>
    readonly inquiryId: FieldRef<"InquiryAttachment", 'String'>
    readonly fileName: FieldRef<"InquiryAttachment", 'String'>
    readonly fileUrl: FieldRef<"InquiryAttachment", 'String'>
    readonly fileSize: FieldRef<"InquiryAttachment", 'Int'>
    readonly mimeType: FieldRef<"InquiryAttachment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * InquiryAttachment findUnique
   */
  export type InquiryAttachmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * Filter, which InquiryAttachment to fetch.
     */
    where: InquiryAttachmentWhereUniqueInput
  }

  /**
   * InquiryAttachment findUniqueOrThrow
   */
  export type InquiryAttachmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * Filter, which InquiryAttachment to fetch.
     */
    where: InquiryAttachmentWhereUniqueInput
  }

  /**
   * InquiryAttachment findFirst
   */
  export type InquiryAttachmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * Filter, which InquiryAttachment to fetch.
     */
    where?: InquiryAttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InquiryAttachments to fetch.
     */
    orderBy?: InquiryAttachmentOrderByWithRelationInput | InquiryAttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InquiryAttachments.
     */
    cursor?: InquiryAttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InquiryAttachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InquiryAttachments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InquiryAttachments.
     */
    distinct?: InquiryAttachmentScalarFieldEnum | InquiryAttachmentScalarFieldEnum[]
  }

  /**
   * InquiryAttachment findFirstOrThrow
   */
  export type InquiryAttachmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * Filter, which InquiryAttachment to fetch.
     */
    where?: InquiryAttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InquiryAttachments to fetch.
     */
    orderBy?: InquiryAttachmentOrderByWithRelationInput | InquiryAttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InquiryAttachments.
     */
    cursor?: InquiryAttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InquiryAttachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InquiryAttachments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InquiryAttachments.
     */
    distinct?: InquiryAttachmentScalarFieldEnum | InquiryAttachmentScalarFieldEnum[]
  }

  /**
   * InquiryAttachment findMany
   */
  export type InquiryAttachmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * Filter, which InquiryAttachments to fetch.
     */
    where?: InquiryAttachmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InquiryAttachments to fetch.
     */
    orderBy?: InquiryAttachmentOrderByWithRelationInput | InquiryAttachmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InquiryAttachments.
     */
    cursor?: InquiryAttachmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InquiryAttachments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InquiryAttachments.
     */
    skip?: number
    distinct?: InquiryAttachmentScalarFieldEnum | InquiryAttachmentScalarFieldEnum[]
  }

  /**
   * InquiryAttachment create
   */
  export type InquiryAttachmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * The data needed to create a InquiryAttachment.
     */
    data: XOR<InquiryAttachmentCreateInput, InquiryAttachmentUncheckedCreateInput>
  }

  /**
   * InquiryAttachment createMany
   */
  export type InquiryAttachmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InquiryAttachments.
     */
    data: InquiryAttachmentCreateManyInput | InquiryAttachmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InquiryAttachment createManyAndReturn
   */
  export type InquiryAttachmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * The data used to create many InquiryAttachments.
     */
    data: InquiryAttachmentCreateManyInput | InquiryAttachmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InquiryAttachment update
   */
  export type InquiryAttachmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * The data needed to update a InquiryAttachment.
     */
    data: XOR<InquiryAttachmentUpdateInput, InquiryAttachmentUncheckedUpdateInput>
    /**
     * Choose, which InquiryAttachment to update.
     */
    where: InquiryAttachmentWhereUniqueInput
  }

  /**
   * InquiryAttachment updateMany
   */
  export type InquiryAttachmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InquiryAttachments.
     */
    data: XOR<InquiryAttachmentUpdateManyMutationInput, InquiryAttachmentUncheckedUpdateManyInput>
    /**
     * Filter which InquiryAttachments to update
     */
    where?: InquiryAttachmentWhereInput
    /**
     * Limit how many InquiryAttachments to update.
     */
    limit?: number
  }

  /**
   * InquiryAttachment updateManyAndReturn
   */
  export type InquiryAttachmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * The data used to update InquiryAttachments.
     */
    data: XOR<InquiryAttachmentUpdateManyMutationInput, InquiryAttachmentUncheckedUpdateManyInput>
    /**
     * Filter which InquiryAttachments to update
     */
    where?: InquiryAttachmentWhereInput
    /**
     * Limit how many InquiryAttachments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InquiryAttachment upsert
   */
  export type InquiryAttachmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * The filter to search for the InquiryAttachment to update in case it exists.
     */
    where: InquiryAttachmentWhereUniqueInput
    /**
     * In case the InquiryAttachment found by the `where` argument doesn't exist, create a new InquiryAttachment with this data.
     */
    create: XOR<InquiryAttachmentCreateInput, InquiryAttachmentUncheckedCreateInput>
    /**
     * In case the InquiryAttachment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InquiryAttachmentUpdateInput, InquiryAttachmentUncheckedUpdateInput>
  }

  /**
   * InquiryAttachment delete
   */
  export type InquiryAttachmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
    /**
     * Filter which InquiryAttachment to delete.
     */
    where: InquiryAttachmentWhereUniqueInput
  }

  /**
   * InquiryAttachment deleteMany
   */
  export type InquiryAttachmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InquiryAttachments to delete
     */
    where?: InquiryAttachmentWhereInput
    /**
     * Limit how many InquiryAttachments to delete.
     */
    limit?: number
  }

  /**
   * InquiryAttachment without action
   */
  export type InquiryAttachmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquiryAttachment
     */
    select?: InquiryAttachmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InquiryAttachment
     */
    omit?: InquiryAttachmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryAttachmentInclude<ExtArgs> | null
  }


  /**
   * Model MarketingConsent
   */

  export type AggregateMarketingConsent = {
    _count: MarketingConsentCountAggregateOutputType | null
    _min: MarketingConsentMinAggregateOutputType | null
    _max: MarketingConsentMaxAggregateOutputType | null
  }

  export type MarketingConsentMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    userId: string | null
    policyVersion: string | null
    consented: boolean | null
    consentedAt: Date | null
    ipAddress: string | null
  }

  export type MarketingConsentMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    userId: string | null
    policyVersion: string | null
    consented: boolean | null
    consentedAt: Date | null
    ipAddress: string | null
  }

  export type MarketingConsentCountAggregateOutputType = {
    id: number
    createdAt: number
    userId: number
    policyVersion: number
    consented: number
    consentedAt: number
    ipAddress: number
    _all: number
  }


  export type MarketingConsentMinAggregateInputType = {
    id?: true
    createdAt?: true
    userId?: true
    policyVersion?: true
    consented?: true
    consentedAt?: true
    ipAddress?: true
  }

  export type MarketingConsentMaxAggregateInputType = {
    id?: true
    createdAt?: true
    userId?: true
    policyVersion?: true
    consented?: true
    consentedAt?: true
    ipAddress?: true
  }

  export type MarketingConsentCountAggregateInputType = {
    id?: true
    createdAt?: true
    userId?: true
    policyVersion?: true
    consented?: true
    consentedAt?: true
    ipAddress?: true
    _all?: true
  }

  export type MarketingConsentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MarketingConsent to aggregate.
     */
    where?: MarketingConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarketingConsents to fetch.
     */
    orderBy?: MarketingConsentOrderByWithRelationInput | MarketingConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MarketingConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarketingConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarketingConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MarketingConsents
    **/
    _count?: true | MarketingConsentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MarketingConsentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MarketingConsentMaxAggregateInputType
  }

  export type GetMarketingConsentAggregateType<T extends MarketingConsentAggregateArgs> = {
        [P in keyof T & keyof AggregateMarketingConsent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMarketingConsent[P]>
      : GetScalarType<T[P], AggregateMarketingConsent[P]>
  }




  export type MarketingConsentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MarketingConsentWhereInput
    orderBy?: MarketingConsentOrderByWithAggregationInput | MarketingConsentOrderByWithAggregationInput[]
    by: MarketingConsentScalarFieldEnum[] | MarketingConsentScalarFieldEnum
    having?: MarketingConsentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MarketingConsentCountAggregateInputType | true
    _min?: MarketingConsentMinAggregateInputType
    _max?: MarketingConsentMaxAggregateInputType
  }

  export type MarketingConsentGroupByOutputType = {
    id: string
    createdAt: Date
    userId: string
    policyVersion: string
    consented: boolean
    consentedAt: Date
    ipAddress: string | null
    _count: MarketingConsentCountAggregateOutputType | null
    _min: MarketingConsentMinAggregateOutputType | null
    _max: MarketingConsentMaxAggregateOutputType | null
  }

  type GetMarketingConsentGroupByPayload<T extends MarketingConsentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MarketingConsentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MarketingConsentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MarketingConsentGroupByOutputType[P]>
            : GetScalarType<T[P], MarketingConsentGroupByOutputType[P]>
        }
      >
    >


  export type MarketingConsentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    userId?: boolean
    policyVersion?: boolean
    consented?: boolean
    consentedAt?: boolean
    ipAddress?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marketingConsent"]>

  export type MarketingConsentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    userId?: boolean
    policyVersion?: boolean
    consented?: boolean
    consentedAt?: boolean
    ipAddress?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marketingConsent"]>

  export type MarketingConsentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    userId?: boolean
    policyVersion?: boolean
    consented?: boolean
    consentedAt?: boolean
    ipAddress?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marketingConsent"]>

  export type MarketingConsentSelectScalar = {
    id?: boolean
    createdAt?: boolean
    userId?: boolean
    policyVersion?: boolean
    consented?: boolean
    consentedAt?: boolean
    ipAddress?: boolean
  }

  export type MarketingConsentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "userId" | "policyVersion" | "consented" | "consentedAt" | "ipAddress", ExtArgs["result"]["marketingConsent"]>
  export type MarketingConsentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type MarketingConsentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type MarketingConsentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $MarketingConsentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MarketingConsent"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      userId: string
      policyVersion: string
      consented: boolean
      consentedAt: Date
      ipAddress: string | null
    }, ExtArgs["result"]["marketingConsent"]>
    composites: {}
  }

  type MarketingConsentGetPayload<S extends boolean | null | undefined | MarketingConsentDefaultArgs> = $Result.GetResult<Prisma.$MarketingConsentPayload, S>

  type MarketingConsentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MarketingConsentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MarketingConsentCountAggregateInputType | true
    }

  export interface MarketingConsentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MarketingConsent'], meta: { name: 'MarketingConsent' } }
    /**
     * Find zero or one MarketingConsent that matches the filter.
     * @param {MarketingConsentFindUniqueArgs} args - Arguments to find a MarketingConsent
     * @example
     * // Get one MarketingConsent
     * const marketingConsent = await prisma.marketingConsent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MarketingConsentFindUniqueArgs>(args: SelectSubset<T, MarketingConsentFindUniqueArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MarketingConsent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MarketingConsentFindUniqueOrThrowArgs} args - Arguments to find a MarketingConsent
     * @example
     * // Get one MarketingConsent
     * const marketingConsent = await prisma.marketingConsent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MarketingConsentFindUniqueOrThrowArgs>(args: SelectSubset<T, MarketingConsentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MarketingConsent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentFindFirstArgs} args - Arguments to find a MarketingConsent
     * @example
     * // Get one MarketingConsent
     * const marketingConsent = await prisma.marketingConsent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MarketingConsentFindFirstArgs>(args?: SelectSubset<T, MarketingConsentFindFirstArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MarketingConsent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentFindFirstOrThrowArgs} args - Arguments to find a MarketingConsent
     * @example
     * // Get one MarketingConsent
     * const marketingConsent = await prisma.marketingConsent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MarketingConsentFindFirstOrThrowArgs>(args?: SelectSubset<T, MarketingConsentFindFirstOrThrowArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MarketingConsents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MarketingConsents
     * const marketingConsents = await prisma.marketingConsent.findMany()
     * 
     * // Get first 10 MarketingConsents
     * const marketingConsents = await prisma.marketingConsent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const marketingConsentWithIdOnly = await prisma.marketingConsent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MarketingConsentFindManyArgs>(args?: SelectSubset<T, MarketingConsentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MarketingConsent.
     * @param {MarketingConsentCreateArgs} args - Arguments to create a MarketingConsent.
     * @example
     * // Create one MarketingConsent
     * const MarketingConsent = await prisma.marketingConsent.create({
     *   data: {
     *     // ... data to create a MarketingConsent
     *   }
     * })
     * 
     */
    create<T extends MarketingConsentCreateArgs>(args: SelectSubset<T, MarketingConsentCreateArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MarketingConsents.
     * @param {MarketingConsentCreateManyArgs} args - Arguments to create many MarketingConsents.
     * @example
     * // Create many MarketingConsents
     * const marketingConsent = await prisma.marketingConsent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MarketingConsentCreateManyArgs>(args?: SelectSubset<T, MarketingConsentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MarketingConsents and returns the data saved in the database.
     * @param {MarketingConsentCreateManyAndReturnArgs} args - Arguments to create many MarketingConsents.
     * @example
     * // Create many MarketingConsents
     * const marketingConsent = await prisma.marketingConsent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MarketingConsents and only return the `id`
     * const marketingConsentWithIdOnly = await prisma.marketingConsent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MarketingConsentCreateManyAndReturnArgs>(args?: SelectSubset<T, MarketingConsentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MarketingConsent.
     * @param {MarketingConsentDeleteArgs} args - Arguments to delete one MarketingConsent.
     * @example
     * // Delete one MarketingConsent
     * const MarketingConsent = await prisma.marketingConsent.delete({
     *   where: {
     *     // ... filter to delete one MarketingConsent
     *   }
     * })
     * 
     */
    delete<T extends MarketingConsentDeleteArgs>(args: SelectSubset<T, MarketingConsentDeleteArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MarketingConsent.
     * @param {MarketingConsentUpdateArgs} args - Arguments to update one MarketingConsent.
     * @example
     * // Update one MarketingConsent
     * const marketingConsent = await prisma.marketingConsent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MarketingConsentUpdateArgs>(args: SelectSubset<T, MarketingConsentUpdateArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MarketingConsents.
     * @param {MarketingConsentDeleteManyArgs} args - Arguments to filter MarketingConsents to delete.
     * @example
     * // Delete a few MarketingConsents
     * const { count } = await prisma.marketingConsent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MarketingConsentDeleteManyArgs>(args?: SelectSubset<T, MarketingConsentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MarketingConsents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MarketingConsents
     * const marketingConsent = await prisma.marketingConsent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MarketingConsentUpdateManyArgs>(args: SelectSubset<T, MarketingConsentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MarketingConsents and returns the data updated in the database.
     * @param {MarketingConsentUpdateManyAndReturnArgs} args - Arguments to update many MarketingConsents.
     * @example
     * // Update many MarketingConsents
     * const marketingConsent = await prisma.marketingConsent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MarketingConsents and only return the `id`
     * const marketingConsentWithIdOnly = await prisma.marketingConsent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MarketingConsentUpdateManyAndReturnArgs>(args: SelectSubset<T, MarketingConsentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MarketingConsent.
     * @param {MarketingConsentUpsertArgs} args - Arguments to update or create a MarketingConsent.
     * @example
     * // Update or create a MarketingConsent
     * const marketingConsent = await prisma.marketingConsent.upsert({
     *   create: {
     *     // ... data to create a MarketingConsent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MarketingConsent we want to update
     *   }
     * })
     */
    upsert<T extends MarketingConsentUpsertArgs>(args: SelectSubset<T, MarketingConsentUpsertArgs<ExtArgs>>): Prisma__MarketingConsentClient<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MarketingConsents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentCountArgs} args - Arguments to filter MarketingConsents to count.
     * @example
     * // Count the number of MarketingConsents
     * const count = await prisma.marketingConsent.count({
     *   where: {
     *     // ... the filter for the MarketingConsents we want to count
     *   }
     * })
    **/
    count<T extends MarketingConsentCountArgs>(
      args?: Subset<T, MarketingConsentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MarketingConsentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MarketingConsent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MarketingConsentAggregateArgs>(args: Subset<T, MarketingConsentAggregateArgs>): Prisma.PrismaPromise<GetMarketingConsentAggregateType<T>>

    /**
     * Group by MarketingConsent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarketingConsentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MarketingConsentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MarketingConsentGroupByArgs['orderBy'] }
        : { orderBy?: MarketingConsentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MarketingConsentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarketingConsentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MarketingConsent model
   */
  readonly fields: MarketingConsentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MarketingConsent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MarketingConsentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MarketingConsent model
   */
  interface MarketingConsentFieldRefs {
    readonly id: FieldRef<"MarketingConsent", 'String'>
    readonly createdAt: FieldRef<"MarketingConsent", 'DateTime'>
    readonly userId: FieldRef<"MarketingConsent", 'String'>
    readonly policyVersion: FieldRef<"MarketingConsent", 'String'>
    readonly consented: FieldRef<"MarketingConsent", 'Boolean'>
    readonly consentedAt: FieldRef<"MarketingConsent", 'DateTime'>
    readonly ipAddress: FieldRef<"MarketingConsent", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MarketingConsent findUnique
   */
  export type MarketingConsentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * Filter, which MarketingConsent to fetch.
     */
    where: MarketingConsentWhereUniqueInput
  }

  /**
   * MarketingConsent findUniqueOrThrow
   */
  export type MarketingConsentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * Filter, which MarketingConsent to fetch.
     */
    where: MarketingConsentWhereUniqueInput
  }

  /**
   * MarketingConsent findFirst
   */
  export type MarketingConsentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * Filter, which MarketingConsent to fetch.
     */
    where?: MarketingConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarketingConsents to fetch.
     */
    orderBy?: MarketingConsentOrderByWithRelationInput | MarketingConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MarketingConsents.
     */
    cursor?: MarketingConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarketingConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarketingConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MarketingConsents.
     */
    distinct?: MarketingConsentScalarFieldEnum | MarketingConsentScalarFieldEnum[]
  }

  /**
   * MarketingConsent findFirstOrThrow
   */
  export type MarketingConsentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * Filter, which MarketingConsent to fetch.
     */
    where?: MarketingConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarketingConsents to fetch.
     */
    orderBy?: MarketingConsentOrderByWithRelationInput | MarketingConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MarketingConsents.
     */
    cursor?: MarketingConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarketingConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarketingConsents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MarketingConsents.
     */
    distinct?: MarketingConsentScalarFieldEnum | MarketingConsentScalarFieldEnum[]
  }

  /**
   * MarketingConsent findMany
   */
  export type MarketingConsentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * Filter, which MarketingConsents to fetch.
     */
    where?: MarketingConsentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MarketingConsents to fetch.
     */
    orderBy?: MarketingConsentOrderByWithRelationInput | MarketingConsentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MarketingConsents.
     */
    cursor?: MarketingConsentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MarketingConsents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MarketingConsents.
     */
    skip?: number
    distinct?: MarketingConsentScalarFieldEnum | MarketingConsentScalarFieldEnum[]
  }

  /**
   * MarketingConsent create
   */
  export type MarketingConsentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * The data needed to create a MarketingConsent.
     */
    data: XOR<MarketingConsentCreateInput, MarketingConsentUncheckedCreateInput>
  }

  /**
   * MarketingConsent createMany
   */
  export type MarketingConsentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MarketingConsents.
     */
    data: MarketingConsentCreateManyInput | MarketingConsentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MarketingConsent createManyAndReturn
   */
  export type MarketingConsentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * The data used to create many MarketingConsents.
     */
    data: MarketingConsentCreateManyInput | MarketingConsentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MarketingConsent update
   */
  export type MarketingConsentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * The data needed to update a MarketingConsent.
     */
    data: XOR<MarketingConsentUpdateInput, MarketingConsentUncheckedUpdateInput>
    /**
     * Choose, which MarketingConsent to update.
     */
    where: MarketingConsentWhereUniqueInput
  }

  /**
   * MarketingConsent updateMany
   */
  export type MarketingConsentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MarketingConsents.
     */
    data: XOR<MarketingConsentUpdateManyMutationInput, MarketingConsentUncheckedUpdateManyInput>
    /**
     * Filter which MarketingConsents to update
     */
    where?: MarketingConsentWhereInput
    /**
     * Limit how many MarketingConsents to update.
     */
    limit?: number
  }

  /**
   * MarketingConsent updateManyAndReturn
   */
  export type MarketingConsentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * The data used to update MarketingConsents.
     */
    data: XOR<MarketingConsentUpdateManyMutationInput, MarketingConsentUncheckedUpdateManyInput>
    /**
     * Filter which MarketingConsents to update
     */
    where?: MarketingConsentWhereInput
    /**
     * Limit how many MarketingConsents to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MarketingConsent upsert
   */
  export type MarketingConsentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * The filter to search for the MarketingConsent to update in case it exists.
     */
    where: MarketingConsentWhereUniqueInput
    /**
     * In case the MarketingConsent found by the `where` argument doesn't exist, create a new MarketingConsent with this data.
     */
    create: XOR<MarketingConsentCreateInput, MarketingConsentUncheckedCreateInput>
    /**
     * In case the MarketingConsent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MarketingConsentUpdateInput, MarketingConsentUncheckedUpdateInput>
  }

  /**
   * MarketingConsent delete
   */
  export type MarketingConsentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    /**
     * Filter which MarketingConsent to delete.
     */
    where: MarketingConsentWhereUniqueInput
  }

  /**
   * MarketingConsent deleteMany
   */
  export type MarketingConsentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MarketingConsents to delete
     */
    where?: MarketingConsentWhereInput
    /**
     * Limit how many MarketingConsents to delete.
     */
    limit?: number
  }

  /**
   * MarketingConsent without action
   */
  export type MarketingConsentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
  }


  /**
   * Model Product
   */

  export type AggregateProduct = {
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  export type ProductAvgAggregateOutputType = {
    displayOrder: number | null
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductSumAggregateOutputType = {
    displayOrder: number | null
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    name: string | null
    description: string | null
    isActive: boolean | null
    displayOrder: number | null
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    name: string | null
    description: string | null
    isActive: boolean | null
    displayOrder: number | null
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    name: number
    description: number
    isActive: number
    displayOrder: number
    totalBalance: number
    roi: number
    _all: number
  }


  export type ProductAvgAggregateInputType = {
    displayOrder?: true
    totalBalance?: true
    roi?: true
  }

  export type ProductSumAggregateInputType = {
    displayOrder?: true
    totalBalance?: true
    roi?: true
  }

  export type ProductMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    name?: true
    description?: true
    isActive?: true
    displayOrder?: true
    totalBalance?: true
    roi?: true
  }

  export type ProductMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    name?: true
    description?: true
    isActive?: true
    displayOrder?: true
    totalBalance?: true
    roi?: true
  }

  export type ProductCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    name?: true
    description?: true
    isActive?: true
    displayOrder?: true
    totalBalance?: true
    roi?: true
    _all?: true
  }

  export type ProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Product to aggregate.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Products
    **/
    _count?: true | ProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMaxAggregateInputType
  }

  export type GetProductAggregateType<T extends ProductAggregateArgs> = {
        [P in keyof T & keyof AggregateProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduct[P]>
      : GetScalarType<T[P], AggregateProduct[P]>
  }




  export type ProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductWhereInput
    orderBy?: ProductOrderByWithAggregationInput | ProductOrderByWithAggregationInput[]
    by: ProductScalarFieldEnum[] | ProductScalarFieldEnum
    having?: ProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductCountAggregateInputType | true
    _avg?: ProductAvgAggregateInputType
    _sum?: ProductSumAggregateInputType
    _min?: ProductMinAggregateInputType
    _max?: ProductMaxAggregateInputType
  }

  export type ProductGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    name: string
    description: string
    isActive: boolean
    displayOrder: number
    totalBalance: Decimal | null
    roi: Decimal | null
    _count: ProductCountAggregateOutputType | null
    _avg: ProductAvgAggregateOutputType | null
    _sum: ProductSumAggregateOutputType | null
    _min: ProductMinAggregateOutputType | null
    _max: ProductMaxAggregateOutputType | null
  }

  type GetProductGroupByPayload<T extends ProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductGroupByOutputType[P]>
            : GetScalarType<T[P], ProductGroupByOutputType[P]>
        }
      >
    >


  export type ProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    displayOrder?: boolean
    totalBalance?: boolean
    roi?: boolean
    metrics?: boolean | Product$metricsArgs<ExtArgs>
    positions?: boolean | Product$positionsArgs<ExtArgs>
    histories?: boolean | Product$historiesArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["product"]>

  export type ProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    displayOrder?: boolean
    totalBalance?: boolean
    roi?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    displayOrder?: boolean
    totalBalance?: boolean
    roi?: boolean
  }, ExtArgs["result"]["product"]>

  export type ProductSelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    displayOrder?: boolean
    totalBalance?: boolean
    roi?: boolean
  }

  export type ProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "name" | "description" | "isActive" | "displayOrder" | "totalBalance" | "roi", ExtArgs["result"]["product"]>
  export type ProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    metrics?: boolean | Product$metricsArgs<ExtArgs>
    positions?: boolean | Product$positionsArgs<ExtArgs>
    histories?: boolean | Product$historiesArgs<ExtArgs>
    _count?: boolean | ProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Product"
    objects: {
      metrics: Prisma.$ProductMetricDailyPayload<ExtArgs>[]
      positions: Prisma.$UserPositionPayload<ExtArgs>[]
      histories: Prisma.$HistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      name: string
      description: string
      isActive: boolean
      displayOrder: number
      totalBalance: Prisma.Decimal | null
      roi: Prisma.Decimal | null
    }, ExtArgs["result"]["product"]>
    composites: {}
  }

  type ProductGetPayload<S extends boolean | null | undefined | ProductDefaultArgs> = $Result.GetResult<Prisma.$ProductPayload, S>

  type ProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductCountAggregateInputType | true
    }

  export interface ProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Product'], meta: { name: 'Product' } }
    /**
     * Find zero or one Product that matches the filter.
     * @param {ProductFindUniqueArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductFindUniqueArgs>(args: SelectSubset<T, ProductFindUniqueArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Product that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductFindUniqueOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductFindFirstArgs>(args?: SelectSubset<T, ProductFindFirstArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Product that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindFirstOrThrowArgs} args - Arguments to find a Product
     * @example
     * // Get one Product
     * const product = await prisma.product.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Products that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Products
     * const products = await prisma.product.findMany()
     * 
     * // Get first 10 Products
     * const products = await prisma.product.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productWithIdOnly = await prisma.product.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductFindManyArgs>(args?: SelectSubset<T, ProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Product.
     * @param {ProductCreateArgs} args - Arguments to create a Product.
     * @example
     * // Create one Product
     * const Product = await prisma.product.create({
     *   data: {
     *     // ... data to create a Product
     *   }
     * })
     * 
     */
    create<T extends ProductCreateArgs>(args: SelectSubset<T, ProductCreateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Products.
     * @param {ProductCreateManyArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductCreateManyArgs>(args?: SelectSubset<T, ProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Products and returns the data saved in the database.
     * @param {ProductCreateManyAndReturnArgs} args - Arguments to create many Products.
     * @example
     * // Create many Products
     * const product = await prisma.product.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Products and only return the `id`
     * const productWithIdOnly = await prisma.product.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Product.
     * @param {ProductDeleteArgs} args - Arguments to delete one Product.
     * @example
     * // Delete one Product
     * const Product = await prisma.product.delete({
     *   where: {
     *     // ... filter to delete one Product
     *   }
     * })
     * 
     */
    delete<T extends ProductDeleteArgs>(args: SelectSubset<T, ProductDeleteArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Product.
     * @param {ProductUpdateArgs} args - Arguments to update one Product.
     * @example
     * // Update one Product
     * const product = await prisma.product.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductUpdateArgs>(args: SelectSubset<T, ProductUpdateArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Products.
     * @param {ProductDeleteManyArgs} args - Arguments to filter Products to delete.
     * @example
     * // Delete a few Products
     * const { count } = await prisma.product.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductDeleteManyArgs>(args?: SelectSubset<T, ProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductUpdateManyArgs>(args: SelectSubset<T, ProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Products and returns the data updated in the database.
     * @param {ProductUpdateManyAndReturnArgs} args - Arguments to update many Products.
     * @example
     * // Update many Products
     * const product = await prisma.product.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Products and only return the `id`
     * const productWithIdOnly = await prisma.product.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Product.
     * @param {ProductUpsertArgs} args - Arguments to update or create a Product.
     * @example
     * // Update or create a Product
     * const product = await prisma.product.upsert({
     *   create: {
     *     // ... data to create a Product
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Product we want to update
     *   }
     * })
     */
    upsert<T extends ProductUpsertArgs>(args: SelectSubset<T, ProductUpsertArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Products.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductCountArgs} args - Arguments to filter Products to count.
     * @example
     * // Count the number of Products
     * const count = await prisma.product.count({
     *   where: {
     *     // ... the filter for the Products we want to count
     *   }
     * })
    **/
    count<T extends ProductCountArgs>(
      args?: Subset<T, ProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductAggregateArgs>(args: Subset<T, ProductAggregateArgs>): Prisma.PrismaPromise<GetProductAggregateType<T>>

    /**
     * Group by Product.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductGroupByArgs['orderBy'] }
        : { orderBy?: ProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Product model
   */
  readonly fields: ProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Product.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    metrics<T extends Product$metricsArgs<ExtArgs> = {}>(args?: Subset<T, Product$metricsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    positions<T extends Product$positionsArgs<ExtArgs> = {}>(args?: Subset<T, Product$positionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    histories<T extends Product$historiesArgs<ExtArgs> = {}>(args?: Subset<T, Product$historiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Product model
   */
  interface ProductFieldRefs {
    readonly id: FieldRef<"Product", 'String'>
    readonly createdAt: FieldRef<"Product", 'DateTime'>
    readonly updatedAt: FieldRef<"Product", 'DateTime'>
    readonly name: FieldRef<"Product", 'String'>
    readonly description: FieldRef<"Product", 'String'>
    readonly isActive: FieldRef<"Product", 'Boolean'>
    readonly displayOrder: FieldRef<"Product", 'Int'>
    readonly totalBalance: FieldRef<"Product", 'Decimal'>
    readonly roi: FieldRef<"Product", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * Product findUnique
   */
  export type ProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findUniqueOrThrow
   */
  export type ProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product findFirst
   */
  export type ProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findFirstOrThrow
   */
  export type ProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Product to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Products.
     */
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product findMany
   */
  export type ProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter, which Products to fetch.
     */
    where?: ProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Products to fetch.
     */
    orderBy?: ProductOrderByWithRelationInput | ProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Products.
     */
    cursor?: ProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Products from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Products.
     */
    skip?: number
    distinct?: ProductScalarFieldEnum | ProductScalarFieldEnum[]
  }

  /**
   * Product create
   */
  export type ProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to create a Product.
     */
    data: XOR<ProductCreateInput, ProductUncheckedCreateInput>
  }

  /**
   * Product createMany
   */
  export type ProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product createManyAndReturn
   */
  export type ProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to create many Products.
     */
    data: ProductCreateManyInput | ProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Product update
   */
  export type ProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The data needed to update a Product.
     */
    data: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
    /**
     * Choose, which Product to update.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product updateMany
   */
  export type ProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product updateManyAndReturn
   */
  export type ProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * The data used to update Products.
     */
    data: XOR<ProductUpdateManyMutationInput, ProductUncheckedUpdateManyInput>
    /**
     * Filter which Products to update
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to update.
     */
    limit?: number
  }

  /**
   * Product upsert
   */
  export type ProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * The filter to search for the Product to update in case it exists.
     */
    where: ProductWhereUniqueInput
    /**
     * In case the Product found by the `where` argument doesn't exist, create a new Product with this data.
     */
    create: XOR<ProductCreateInput, ProductUncheckedCreateInput>
    /**
     * In case the Product was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductUpdateInput, ProductUncheckedUpdateInput>
  }

  /**
   * Product delete
   */
  export type ProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
    /**
     * Filter which Product to delete.
     */
    where: ProductWhereUniqueInput
  }

  /**
   * Product deleteMany
   */
  export type ProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Products to delete
     */
    where?: ProductWhereInput
    /**
     * Limit how many Products to delete.
     */
    limit?: number
  }

  /**
   * Product.metrics
   */
  export type Product$metricsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    where?: ProductMetricDailyWhereInput
    orderBy?: ProductMetricDailyOrderByWithRelationInput | ProductMetricDailyOrderByWithRelationInput[]
    cursor?: ProductMetricDailyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProductMetricDailyScalarFieldEnum | ProductMetricDailyScalarFieldEnum[]
  }

  /**
   * Product.positions
   */
  export type Product$positionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    where?: UserPositionWhereInput
    orderBy?: UserPositionOrderByWithRelationInput | UserPositionOrderByWithRelationInput[]
    cursor?: UserPositionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserPositionScalarFieldEnum | UserPositionScalarFieldEnum[]
  }

  /**
   * Product.histories
   */
  export type Product$historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    where?: HistoryWhereInput
    orderBy?: HistoryOrderByWithRelationInput | HistoryOrderByWithRelationInput[]
    cursor?: HistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HistoryScalarFieldEnum | HistoryScalarFieldEnum[]
  }

  /**
   * Product without action
   */
  export type ProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Product
     */
    select?: ProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Product
     */
    omit?: ProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductInclude<ExtArgs> | null
  }


  /**
   * Model ProductMetricDaily
   */

  export type AggregateProductMetricDaily = {
    _count: ProductMetricDailyCountAggregateOutputType | null
    _avg: ProductMetricDailyAvgAggregateOutputType | null
    _sum: ProductMetricDailySumAggregateOutputType | null
    _min: ProductMetricDailyMinAggregateOutputType | null
    _max: ProductMetricDailyMaxAggregateOutputType | null
  }

  export type ProductMetricDailyAvgAggregateOutputType = {
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductMetricDailySumAggregateOutputType = {
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductMetricDailyMinAggregateOutputType = {
    id: string | null
    productId: string | null
    date: Date | null
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductMetricDailyMaxAggregateOutputType = {
    id: string | null
    productId: string | null
    date: Date | null
    totalBalance: Decimal | null
    roi: Decimal | null
  }

  export type ProductMetricDailyCountAggregateOutputType = {
    id: number
    productId: number
    date: number
    totalBalance: number
    roi: number
    _all: number
  }


  export type ProductMetricDailyAvgAggregateInputType = {
    totalBalance?: true
    roi?: true
  }

  export type ProductMetricDailySumAggregateInputType = {
    totalBalance?: true
    roi?: true
  }

  export type ProductMetricDailyMinAggregateInputType = {
    id?: true
    productId?: true
    date?: true
    totalBalance?: true
    roi?: true
  }

  export type ProductMetricDailyMaxAggregateInputType = {
    id?: true
    productId?: true
    date?: true
    totalBalance?: true
    roi?: true
  }

  export type ProductMetricDailyCountAggregateInputType = {
    id?: true
    productId?: true
    date?: true
    totalBalance?: true
    roi?: true
    _all?: true
  }

  export type ProductMetricDailyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductMetricDaily to aggregate.
     */
    where?: ProductMetricDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductMetricDailies to fetch.
     */
    orderBy?: ProductMetricDailyOrderByWithRelationInput | ProductMetricDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductMetricDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductMetricDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductMetricDailies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductMetricDailies
    **/
    _count?: true | ProductMetricDailyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProductMetricDailyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProductMetricDailySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductMetricDailyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductMetricDailyMaxAggregateInputType
  }

  export type GetProductMetricDailyAggregateType<T extends ProductMetricDailyAggregateArgs> = {
        [P in keyof T & keyof AggregateProductMetricDaily]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductMetricDaily[P]>
      : GetScalarType<T[P], AggregateProductMetricDaily[P]>
  }




  export type ProductMetricDailyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductMetricDailyWhereInput
    orderBy?: ProductMetricDailyOrderByWithAggregationInput | ProductMetricDailyOrderByWithAggregationInput[]
    by: ProductMetricDailyScalarFieldEnum[] | ProductMetricDailyScalarFieldEnum
    having?: ProductMetricDailyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductMetricDailyCountAggregateInputType | true
    _avg?: ProductMetricDailyAvgAggregateInputType
    _sum?: ProductMetricDailySumAggregateInputType
    _min?: ProductMetricDailyMinAggregateInputType
    _max?: ProductMetricDailyMaxAggregateInputType
  }

  export type ProductMetricDailyGroupByOutputType = {
    id: string
    productId: string
    date: Date
    totalBalance: Decimal
    roi: Decimal
    _count: ProductMetricDailyCountAggregateOutputType | null
    _avg: ProductMetricDailyAvgAggregateOutputType | null
    _sum: ProductMetricDailySumAggregateOutputType | null
    _min: ProductMetricDailyMinAggregateOutputType | null
    _max: ProductMetricDailyMaxAggregateOutputType | null
  }

  type GetProductMetricDailyGroupByPayload<T extends ProductMetricDailyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductMetricDailyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductMetricDailyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductMetricDailyGroupByOutputType[P]>
            : GetScalarType<T[P], ProductMetricDailyGroupByOutputType[P]>
        }
      >
    >


  export type ProductMetricDailySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    date?: boolean
    totalBalance?: boolean
    roi?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productMetricDaily"]>

  export type ProductMetricDailySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    date?: boolean
    totalBalance?: boolean
    roi?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productMetricDaily"]>

  export type ProductMetricDailySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productId?: boolean
    date?: boolean
    totalBalance?: boolean
    roi?: boolean
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productMetricDaily"]>

  export type ProductMetricDailySelectScalar = {
    id?: boolean
    productId?: boolean
    date?: boolean
    totalBalance?: boolean
    roi?: boolean
  }

  export type ProductMetricDailyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productId" | "date" | "totalBalance" | "roi", ExtArgs["result"]["productMetricDaily"]>
  export type ProductMetricDailyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductMetricDailyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type ProductMetricDailyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $ProductMetricDailyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductMetricDaily"
    objects: {
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productId: string
      date: Date
      totalBalance: Prisma.Decimal
      roi: Prisma.Decimal
    }, ExtArgs["result"]["productMetricDaily"]>
    composites: {}
  }

  type ProductMetricDailyGetPayload<S extends boolean | null | undefined | ProductMetricDailyDefaultArgs> = $Result.GetResult<Prisma.$ProductMetricDailyPayload, S>

  type ProductMetricDailyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductMetricDailyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductMetricDailyCountAggregateInputType | true
    }

  export interface ProductMetricDailyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductMetricDaily'], meta: { name: 'ProductMetricDaily' } }
    /**
     * Find zero or one ProductMetricDaily that matches the filter.
     * @param {ProductMetricDailyFindUniqueArgs} args - Arguments to find a ProductMetricDaily
     * @example
     * // Get one ProductMetricDaily
     * const productMetricDaily = await prisma.productMetricDaily.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductMetricDailyFindUniqueArgs>(args: SelectSubset<T, ProductMetricDailyFindUniqueArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductMetricDaily that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductMetricDailyFindUniqueOrThrowArgs} args - Arguments to find a ProductMetricDaily
     * @example
     * // Get one ProductMetricDaily
     * const productMetricDaily = await prisma.productMetricDaily.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductMetricDailyFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductMetricDailyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductMetricDaily that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyFindFirstArgs} args - Arguments to find a ProductMetricDaily
     * @example
     * // Get one ProductMetricDaily
     * const productMetricDaily = await prisma.productMetricDaily.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductMetricDailyFindFirstArgs>(args?: SelectSubset<T, ProductMetricDailyFindFirstArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductMetricDaily that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyFindFirstOrThrowArgs} args - Arguments to find a ProductMetricDaily
     * @example
     * // Get one ProductMetricDaily
     * const productMetricDaily = await prisma.productMetricDaily.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductMetricDailyFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductMetricDailyFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductMetricDailies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductMetricDailies
     * const productMetricDailies = await prisma.productMetricDaily.findMany()
     * 
     * // Get first 10 ProductMetricDailies
     * const productMetricDailies = await prisma.productMetricDaily.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productMetricDailyWithIdOnly = await prisma.productMetricDaily.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductMetricDailyFindManyArgs>(args?: SelectSubset<T, ProductMetricDailyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductMetricDaily.
     * @param {ProductMetricDailyCreateArgs} args - Arguments to create a ProductMetricDaily.
     * @example
     * // Create one ProductMetricDaily
     * const ProductMetricDaily = await prisma.productMetricDaily.create({
     *   data: {
     *     // ... data to create a ProductMetricDaily
     *   }
     * })
     * 
     */
    create<T extends ProductMetricDailyCreateArgs>(args: SelectSubset<T, ProductMetricDailyCreateArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductMetricDailies.
     * @param {ProductMetricDailyCreateManyArgs} args - Arguments to create many ProductMetricDailies.
     * @example
     * // Create many ProductMetricDailies
     * const productMetricDaily = await prisma.productMetricDaily.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductMetricDailyCreateManyArgs>(args?: SelectSubset<T, ProductMetricDailyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductMetricDailies and returns the data saved in the database.
     * @param {ProductMetricDailyCreateManyAndReturnArgs} args - Arguments to create many ProductMetricDailies.
     * @example
     * // Create many ProductMetricDailies
     * const productMetricDaily = await prisma.productMetricDaily.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductMetricDailies and only return the `id`
     * const productMetricDailyWithIdOnly = await prisma.productMetricDaily.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductMetricDailyCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductMetricDailyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductMetricDaily.
     * @param {ProductMetricDailyDeleteArgs} args - Arguments to delete one ProductMetricDaily.
     * @example
     * // Delete one ProductMetricDaily
     * const ProductMetricDaily = await prisma.productMetricDaily.delete({
     *   where: {
     *     // ... filter to delete one ProductMetricDaily
     *   }
     * })
     * 
     */
    delete<T extends ProductMetricDailyDeleteArgs>(args: SelectSubset<T, ProductMetricDailyDeleteArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductMetricDaily.
     * @param {ProductMetricDailyUpdateArgs} args - Arguments to update one ProductMetricDaily.
     * @example
     * // Update one ProductMetricDaily
     * const productMetricDaily = await prisma.productMetricDaily.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductMetricDailyUpdateArgs>(args: SelectSubset<T, ProductMetricDailyUpdateArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductMetricDailies.
     * @param {ProductMetricDailyDeleteManyArgs} args - Arguments to filter ProductMetricDailies to delete.
     * @example
     * // Delete a few ProductMetricDailies
     * const { count } = await prisma.productMetricDaily.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductMetricDailyDeleteManyArgs>(args?: SelectSubset<T, ProductMetricDailyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductMetricDailies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductMetricDailies
     * const productMetricDaily = await prisma.productMetricDaily.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductMetricDailyUpdateManyArgs>(args: SelectSubset<T, ProductMetricDailyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductMetricDailies and returns the data updated in the database.
     * @param {ProductMetricDailyUpdateManyAndReturnArgs} args - Arguments to update many ProductMetricDailies.
     * @example
     * // Update many ProductMetricDailies
     * const productMetricDaily = await prisma.productMetricDaily.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductMetricDailies and only return the `id`
     * const productMetricDailyWithIdOnly = await prisma.productMetricDaily.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductMetricDailyUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductMetricDailyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductMetricDaily.
     * @param {ProductMetricDailyUpsertArgs} args - Arguments to update or create a ProductMetricDaily.
     * @example
     * // Update or create a ProductMetricDaily
     * const productMetricDaily = await prisma.productMetricDaily.upsert({
     *   create: {
     *     // ... data to create a ProductMetricDaily
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductMetricDaily we want to update
     *   }
     * })
     */
    upsert<T extends ProductMetricDailyUpsertArgs>(args: SelectSubset<T, ProductMetricDailyUpsertArgs<ExtArgs>>): Prisma__ProductMetricDailyClient<$Result.GetResult<Prisma.$ProductMetricDailyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductMetricDailies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyCountArgs} args - Arguments to filter ProductMetricDailies to count.
     * @example
     * // Count the number of ProductMetricDailies
     * const count = await prisma.productMetricDaily.count({
     *   where: {
     *     // ... the filter for the ProductMetricDailies we want to count
     *   }
     * })
    **/
    count<T extends ProductMetricDailyCountArgs>(
      args?: Subset<T, ProductMetricDailyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductMetricDailyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductMetricDaily.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductMetricDailyAggregateArgs>(args: Subset<T, ProductMetricDailyAggregateArgs>): Prisma.PrismaPromise<GetProductMetricDailyAggregateType<T>>

    /**
     * Group by ProductMetricDaily.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductMetricDailyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductMetricDailyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductMetricDailyGroupByArgs['orderBy'] }
        : { orderBy?: ProductMetricDailyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductMetricDailyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductMetricDailyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductMetricDaily model
   */
  readonly fields: ProductMetricDailyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductMetricDaily.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductMetricDailyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductMetricDaily model
   */
  interface ProductMetricDailyFieldRefs {
    readonly id: FieldRef<"ProductMetricDaily", 'String'>
    readonly productId: FieldRef<"ProductMetricDaily", 'String'>
    readonly date: FieldRef<"ProductMetricDaily", 'DateTime'>
    readonly totalBalance: FieldRef<"ProductMetricDaily", 'Decimal'>
    readonly roi: FieldRef<"ProductMetricDaily", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * ProductMetricDaily findUnique
   */
  export type ProductMetricDailyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * Filter, which ProductMetricDaily to fetch.
     */
    where: ProductMetricDailyWhereUniqueInput
  }

  /**
   * ProductMetricDaily findUniqueOrThrow
   */
  export type ProductMetricDailyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * Filter, which ProductMetricDaily to fetch.
     */
    where: ProductMetricDailyWhereUniqueInput
  }

  /**
   * ProductMetricDaily findFirst
   */
  export type ProductMetricDailyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * Filter, which ProductMetricDaily to fetch.
     */
    where?: ProductMetricDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductMetricDailies to fetch.
     */
    orderBy?: ProductMetricDailyOrderByWithRelationInput | ProductMetricDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductMetricDailies.
     */
    cursor?: ProductMetricDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductMetricDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductMetricDailies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductMetricDailies.
     */
    distinct?: ProductMetricDailyScalarFieldEnum | ProductMetricDailyScalarFieldEnum[]
  }

  /**
   * ProductMetricDaily findFirstOrThrow
   */
  export type ProductMetricDailyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * Filter, which ProductMetricDaily to fetch.
     */
    where?: ProductMetricDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductMetricDailies to fetch.
     */
    orderBy?: ProductMetricDailyOrderByWithRelationInput | ProductMetricDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductMetricDailies.
     */
    cursor?: ProductMetricDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductMetricDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductMetricDailies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductMetricDailies.
     */
    distinct?: ProductMetricDailyScalarFieldEnum | ProductMetricDailyScalarFieldEnum[]
  }

  /**
   * ProductMetricDaily findMany
   */
  export type ProductMetricDailyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * Filter, which ProductMetricDailies to fetch.
     */
    where?: ProductMetricDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductMetricDailies to fetch.
     */
    orderBy?: ProductMetricDailyOrderByWithRelationInput | ProductMetricDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductMetricDailies.
     */
    cursor?: ProductMetricDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductMetricDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductMetricDailies.
     */
    skip?: number
    distinct?: ProductMetricDailyScalarFieldEnum | ProductMetricDailyScalarFieldEnum[]
  }

  /**
   * ProductMetricDaily create
   */
  export type ProductMetricDailyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductMetricDaily.
     */
    data: XOR<ProductMetricDailyCreateInput, ProductMetricDailyUncheckedCreateInput>
  }

  /**
   * ProductMetricDaily createMany
   */
  export type ProductMetricDailyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductMetricDailies.
     */
    data: ProductMetricDailyCreateManyInput | ProductMetricDailyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductMetricDaily createManyAndReturn
   */
  export type ProductMetricDailyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * The data used to create many ProductMetricDailies.
     */
    data: ProductMetricDailyCreateManyInput | ProductMetricDailyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductMetricDaily update
   */
  export type ProductMetricDailyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductMetricDaily.
     */
    data: XOR<ProductMetricDailyUpdateInput, ProductMetricDailyUncheckedUpdateInput>
    /**
     * Choose, which ProductMetricDaily to update.
     */
    where: ProductMetricDailyWhereUniqueInput
  }

  /**
   * ProductMetricDaily updateMany
   */
  export type ProductMetricDailyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductMetricDailies.
     */
    data: XOR<ProductMetricDailyUpdateManyMutationInput, ProductMetricDailyUncheckedUpdateManyInput>
    /**
     * Filter which ProductMetricDailies to update
     */
    where?: ProductMetricDailyWhereInput
    /**
     * Limit how many ProductMetricDailies to update.
     */
    limit?: number
  }

  /**
   * ProductMetricDaily updateManyAndReturn
   */
  export type ProductMetricDailyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * The data used to update ProductMetricDailies.
     */
    data: XOR<ProductMetricDailyUpdateManyMutationInput, ProductMetricDailyUncheckedUpdateManyInput>
    /**
     * Filter which ProductMetricDailies to update
     */
    where?: ProductMetricDailyWhereInput
    /**
     * Limit how many ProductMetricDailies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProductMetricDaily upsert
   */
  export type ProductMetricDailyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductMetricDaily to update in case it exists.
     */
    where: ProductMetricDailyWhereUniqueInput
    /**
     * In case the ProductMetricDaily found by the `where` argument doesn't exist, create a new ProductMetricDaily with this data.
     */
    create: XOR<ProductMetricDailyCreateInput, ProductMetricDailyUncheckedCreateInput>
    /**
     * In case the ProductMetricDaily was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductMetricDailyUpdateInput, ProductMetricDailyUncheckedUpdateInput>
  }

  /**
   * ProductMetricDaily delete
   */
  export type ProductMetricDailyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
    /**
     * Filter which ProductMetricDaily to delete.
     */
    where: ProductMetricDailyWhereUniqueInput
  }

  /**
   * ProductMetricDaily deleteMany
   */
  export type ProductMetricDailyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductMetricDailies to delete
     */
    where?: ProductMetricDailyWhereInput
    /**
     * Limit how many ProductMetricDailies to delete.
     */
    limit?: number
  }

  /**
   * ProductMetricDaily without action
   */
  export type ProductMetricDailyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductMetricDaily
     */
    select?: ProductMetricDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductMetricDaily
     */
    omit?: ProductMetricDailyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductMetricDailyInclude<ExtArgs> | null
  }


  /**
   * Model SupportInquiry
   */

  export type AggregateSupportInquiry = {
    _count: SupportInquiryCountAggregateOutputType | null
    _min: SupportInquiryMinAggregateOutputType | null
    _max: SupportInquiryMaxAggregateOutputType | null
  }

  export type SupportInquiryMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    type: $Enums.InquiryType | null
    phone: string | null
    email: string | null
    writer: string | null
    title: string | null
    content: string | null
  }

  export type SupportInquiryMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    type: $Enums.InquiryType | null
    phone: string | null
    email: string | null
    writer: string | null
    title: string | null
    content: string | null
  }

  export type SupportInquiryCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    userId: number
    type: number
    phone: number
    email: number
    writer: number
    title: number
    content: number
    _all: number
  }


  export type SupportInquiryMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    type?: true
    phone?: true
    email?: true
    writer?: true
    title?: true
    content?: true
  }

  export type SupportInquiryMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    type?: true
    phone?: true
    email?: true
    writer?: true
    title?: true
    content?: true
  }

  export type SupportInquiryCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    type?: true
    phone?: true
    email?: true
    writer?: true
    title?: true
    content?: true
    _all?: true
  }

  export type SupportInquiryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SupportInquiry to aggregate.
     */
    where?: SupportInquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportInquiries to fetch.
     */
    orderBy?: SupportInquiryOrderByWithRelationInput | SupportInquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SupportInquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportInquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportInquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SupportInquiries
    **/
    _count?: true | SupportInquiryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SupportInquiryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SupportInquiryMaxAggregateInputType
  }

  export type GetSupportInquiryAggregateType<T extends SupportInquiryAggregateArgs> = {
        [P in keyof T & keyof AggregateSupportInquiry]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSupportInquiry[P]>
      : GetScalarType<T[P], AggregateSupportInquiry[P]>
  }




  export type SupportInquiryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupportInquiryWhereInput
    orderBy?: SupportInquiryOrderByWithAggregationInput | SupportInquiryOrderByWithAggregationInput[]
    by: SupportInquiryScalarFieldEnum[] | SupportInquiryScalarFieldEnum
    having?: SupportInquiryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SupportInquiryCountAggregateInputType | true
    _min?: SupportInquiryMinAggregateInputType
    _max?: SupportInquiryMaxAggregateInputType
  }

  export type SupportInquiryGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    userId: string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
    _count: SupportInquiryCountAggregateOutputType | null
    _min: SupportInquiryMinAggregateOutputType | null
    _max: SupportInquiryMaxAggregateOutputType | null
  }

  type GetSupportInquiryGroupByPayload<T extends SupportInquiryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SupportInquiryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SupportInquiryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SupportInquiryGroupByOutputType[P]>
            : GetScalarType<T[P], SupportInquiryGroupByOutputType[P]>
        }
      >
    >


  export type SupportInquirySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    phone?: boolean
    email?: boolean
    writer?: boolean
    title?: boolean
    content?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    files?: boolean | SupportInquiry$filesArgs<ExtArgs>
    _count?: boolean | SupportInquiryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supportInquiry"]>

  export type SupportInquirySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    phone?: boolean
    email?: boolean
    writer?: boolean
    title?: boolean
    content?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supportInquiry"]>

  export type SupportInquirySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    phone?: boolean
    email?: boolean
    writer?: boolean
    title?: boolean
    content?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supportInquiry"]>

  export type SupportInquirySelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    type?: boolean
    phone?: boolean
    email?: boolean
    writer?: boolean
    title?: boolean
    content?: boolean
  }

  export type SupportInquiryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "userId" | "type" | "phone" | "email" | "writer" | "title" | "content", ExtArgs["result"]["supportInquiry"]>
  export type SupportInquiryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    files?: boolean | SupportInquiry$filesArgs<ExtArgs>
    _count?: boolean | SupportInquiryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SupportInquiryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type SupportInquiryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $SupportInquiryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SupportInquiry"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      files: Prisma.$SupportFilePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      userId: string
      type: $Enums.InquiryType
      phone: string
      email: string
      writer: string
      title: string
      content: string
    }, ExtArgs["result"]["supportInquiry"]>
    composites: {}
  }

  type SupportInquiryGetPayload<S extends boolean | null | undefined | SupportInquiryDefaultArgs> = $Result.GetResult<Prisma.$SupportInquiryPayload, S>

  type SupportInquiryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SupportInquiryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SupportInquiryCountAggregateInputType | true
    }

  export interface SupportInquiryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SupportInquiry'], meta: { name: 'SupportInquiry' } }
    /**
     * Find zero or one SupportInquiry that matches the filter.
     * @param {SupportInquiryFindUniqueArgs} args - Arguments to find a SupportInquiry
     * @example
     * // Get one SupportInquiry
     * const supportInquiry = await prisma.supportInquiry.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SupportInquiryFindUniqueArgs>(args: SelectSubset<T, SupportInquiryFindUniqueArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SupportInquiry that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SupportInquiryFindUniqueOrThrowArgs} args - Arguments to find a SupportInquiry
     * @example
     * // Get one SupportInquiry
     * const supportInquiry = await prisma.supportInquiry.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SupportInquiryFindUniqueOrThrowArgs>(args: SelectSubset<T, SupportInquiryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SupportInquiry that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryFindFirstArgs} args - Arguments to find a SupportInquiry
     * @example
     * // Get one SupportInquiry
     * const supportInquiry = await prisma.supportInquiry.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SupportInquiryFindFirstArgs>(args?: SelectSubset<T, SupportInquiryFindFirstArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SupportInquiry that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryFindFirstOrThrowArgs} args - Arguments to find a SupportInquiry
     * @example
     * // Get one SupportInquiry
     * const supportInquiry = await prisma.supportInquiry.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SupportInquiryFindFirstOrThrowArgs>(args?: SelectSubset<T, SupportInquiryFindFirstOrThrowArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SupportInquiries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SupportInquiries
     * const supportInquiries = await prisma.supportInquiry.findMany()
     * 
     * // Get first 10 SupportInquiries
     * const supportInquiries = await prisma.supportInquiry.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const supportInquiryWithIdOnly = await prisma.supportInquiry.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SupportInquiryFindManyArgs>(args?: SelectSubset<T, SupportInquiryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SupportInquiry.
     * @param {SupportInquiryCreateArgs} args - Arguments to create a SupportInquiry.
     * @example
     * // Create one SupportInquiry
     * const SupportInquiry = await prisma.supportInquiry.create({
     *   data: {
     *     // ... data to create a SupportInquiry
     *   }
     * })
     * 
     */
    create<T extends SupportInquiryCreateArgs>(args: SelectSubset<T, SupportInquiryCreateArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SupportInquiries.
     * @param {SupportInquiryCreateManyArgs} args - Arguments to create many SupportInquiries.
     * @example
     * // Create many SupportInquiries
     * const supportInquiry = await prisma.supportInquiry.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SupportInquiryCreateManyArgs>(args?: SelectSubset<T, SupportInquiryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SupportInquiries and returns the data saved in the database.
     * @param {SupportInquiryCreateManyAndReturnArgs} args - Arguments to create many SupportInquiries.
     * @example
     * // Create many SupportInquiries
     * const supportInquiry = await prisma.supportInquiry.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SupportInquiries and only return the `id`
     * const supportInquiryWithIdOnly = await prisma.supportInquiry.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SupportInquiryCreateManyAndReturnArgs>(args?: SelectSubset<T, SupportInquiryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SupportInquiry.
     * @param {SupportInquiryDeleteArgs} args - Arguments to delete one SupportInquiry.
     * @example
     * // Delete one SupportInquiry
     * const SupportInquiry = await prisma.supportInquiry.delete({
     *   where: {
     *     // ... filter to delete one SupportInquiry
     *   }
     * })
     * 
     */
    delete<T extends SupportInquiryDeleteArgs>(args: SelectSubset<T, SupportInquiryDeleteArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SupportInquiry.
     * @param {SupportInquiryUpdateArgs} args - Arguments to update one SupportInquiry.
     * @example
     * // Update one SupportInquiry
     * const supportInquiry = await prisma.supportInquiry.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SupportInquiryUpdateArgs>(args: SelectSubset<T, SupportInquiryUpdateArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SupportInquiries.
     * @param {SupportInquiryDeleteManyArgs} args - Arguments to filter SupportInquiries to delete.
     * @example
     * // Delete a few SupportInquiries
     * const { count } = await prisma.supportInquiry.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SupportInquiryDeleteManyArgs>(args?: SelectSubset<T, SupportInquiryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SupportInquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SupportInquiries
     * const supportInquiry = await prisma.supportInquiry.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SupportInquiryUpdateManyArgs>(args: SelectSubset<T, SupportInquiryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SupportInquiries and returns the data updated in the database.
     * @param {SupportInquiryUpdateManyAndReturnArgs} args - Arguments to update many SupportInquiries.
     * @example
     * // Update many SupportInquiries
     * const supportInquiry = await prisma.supportInquiry.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SupportInquiries and only return the `id`
     * const supportInquiryWithIdOnly = await prisma.supportInquiry.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SupportInquiryUpdateManyAndReturnArgs>(args: SelectSubset<T, SupportInquiryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SupportInquiry.
     * @param {SupportInquiryUpsertArgs} args - Arguments to update or create a SupportInquiry.
     * @example
     * // Update or create a SupportInquiry
     * const supportInquiry = await prisma.supportInquiry.upsert({
     *   create: {
     *     // ... data to create a SupportInquiry
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SupportInquiry we want to update
     *   }
     * })
     */
    upsert<T extends SupportInquiryUpsertArgs>(args: SelectSubset<T, SupportInquiryUpsertArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SupportInquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryCountArgs} args - Arguments to filter SupportInquiries to count.
     * @example
     * // Count the number of SupportInquiries
     * const count = await prisma.supportInquiry.count({
     *   where: {
     *     // ... the filter for the SupportInquiries we want to count
     *   }
     * })
    **/
    count<T extends SupportInquiryCountArgs>(
      args?: Subset<T, SupportInquiryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SupportInquiryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SupportInquiry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SupportInquiryAggregateArgs>(args: Subset<T, SupportInquiryAggregateArgs>): Prisma.PrismaPromise<GetSupportInquiryAggregateType<T>>

    /**
     * Group by SupportInquiry.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportInquiryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SupportInquiryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SupportInquiryGroupByArgs['orderBy'] }
        : { orderBy?: SupportInquiryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SupportInquiryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupportInquiryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SupportInquiry model
   */
  readonly fields: SupportInquiryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SupportInquiry.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SupportInquiryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    files<T extends SupportInquiry$filesArgs<ExtArgs> = {}>(args?: Subset<T, SupportInquiry$filesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SupportInquiry model
   */
  interface SupportInquiryFieldRefs {
    readonly id: FieldRef<"SupportInquiry", 'String'>
    readonly createdAt: FieldRef<"SupportInquiry", 'DateTime'>
    readonly updatedAt: FieldRef<"SupportInquiry", 'DateTime'>
    readonly userId: FieldRef<"SupportInquiry", 'String'>
    readonly type: FieldRef<"SupportInquiry", 'InquiryType'>
    readonly phone: FieldRef<"SupportInquiry", 'String'>
    readonly email: FieldRef<"SupportInquiry", 'String'>
    readonly writer: FieldRef<"SupportInquiry", 'String'>
    readonly title: FieldRef<"SupportInquiry", 'String'>
    readonly content: FieldRef<"SupportInquiry", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SupportInquiry findUnique
   */
  export type SupportInquiryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * Filter, which SupportInquiry to fetch.
     */
    where: SupportInquiryWhereUniqueInput
  }

  /**
   * SupportInquiry findUniqueOrThrow
   */
  export type SupportInquiryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * Filter, which SupportInquiry to fetch.
     */
    where: SupportInquiryWhereUniqueInput
  }

  /**
   * SupportInquiry findFirst
   */
  export type SupportInquiryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * Filter, which SupportInquiry to fetch.
     */
    where?: SupportInquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportInquiries to fetch.
     */
    orderBy?: SupportInquiryOrderByWithRelationInput | SupportInquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SupportInquiries.
     */
    cursor?: SupportInquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportInquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportInquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupportInquiries.
     */
    distinct?: SupportInquiryScalarFieldEnum | SupportInquiryScalarFieldEnum[]
  }

  /**
   * SupportInquiry findFirstOrThrow
   */
  export type SupportInquiryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * Filter, which SupportInquiry to fetch.
     */
    where?: SupportInquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportInquiries to fetch.
     */
    orderBy?: SupportInquiryOrderByWithRelationInput | SupportInquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SupportInquiries.
     */
    cursor?: SupportInquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportInquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportInquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupportInquiries.
     */
    distinct?: SupportInquiryScalarFieldEnum | SupportInquiryScalarFieldEnum[]
  }

  /**
   * SupportInquiry findMany
   */
  export type SupportInquiryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * Filter, which SupportInquiries to fetch.
     */
    where?: SupportInquiryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportInquiries to fetch.
     */
    orderBy?: SupportInquiryOrderByWithRelationInput | SupportInquiryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SupportInquiries.
     */
    cursor?: SupportInquiryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportInquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportInquiries.
     */
    skip?: number
    distinct?: SupportInquiryScalarFieldEnum | SupportInquiryScalarFieldEnum[]
  }

  /**
   * SupportInquiry create
   */
  export type SupportInquiryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * The data needed to create a SupportInquiry.
     */
    data: XOR<SupportInquiryCreateInput, SupportInquiryUncheckedCreateInput>
  }

  /**
   * SupportInquiry createMany
   */
  export type SupportInquiryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SupportInquiries.
     */
    data: SupportInquiryCreateManyInput | SupportInquiryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SupportInquiry createManyAndReturn
   */
  export type SupportInquiryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * The data used to create many SupportInquiries.
     */
    data: SupportInquiryCreateManyInput | SupportInquiryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SupportInquiry update
   */
  export type SupportInquiryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * The data needed to update a SupportInquiry.
     */
    data: XOR<SupportInquiryUpdateInput, SupportInquiryUncheckedUpdateInput>
    /**
     * Choose, which SupportInquiry to update.
     */
    where: SupportInquiryWhereUniqueInput
  }

  /**
   * SupportInquiry updateMany
   */
  export type SupportInquiryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SupportInquiries.
     */
    data: XOR<SupportInquiryUpdateManyMutationInput, SupportInquiryUncheckedUpdateManyInput>
    /**
     * Filter which SupportInquiries to update
     */
    where?: SupportInquiryWhereInput
    /**
     * Limit how many SupportInquiries to update.
     */
    limit?: number
  }

  /**
   * SupportInquiry updateManyAndReturn
   */
  export type SupportInquiryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * The data used to update SupportInquiries.
     */
    data: XOR<SupportInquiryUpdateManyMutationInput, SupportInquiryUncheckedUpdateManyInput>
    /**
     * Filter which SupportInquiries to update
     */
    where?: SupportInquiryWhereInput
    /**
     * Limit how many SupportInquiries to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SupportInquiry upsert
   */
  export type SupportInquiryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * The filter to search for the SupportInquiry to update in case it exists.
     */
    where: SupportInquiryWhereUniqueInput
    /**
     * In case the SupportInquiry found by the `where` argument doesn't exist, create a new SupportInquiry with this data.
     */
    create: XOR<SupportInquiryCreateInput, SupportInquiryUncheckedCreateInput>
    /**
     * In case the SupportInquiry was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SupportInquiryUpdateInput, SupportInquiryUncheckedUpdateInput>
  }

  /**
   * SupportInquiry delete
   */
  export type SupportInquiryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    /**
     * Filter which SupportInquiry to delete.
     */
    where: SupportInquiryWhereUniqueInput
  }

  /**
   * SupportInquiry deleteMany
   */
  export type SupportInquiryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SupportInquiries to delete
     */
    where?: SupportInquiryWhereInput
    /**
     * Limit how many SupportInquiries to delete.
     */
    limit?: number
  }

  /**
   * SupportInquiry.files
   */
  export type SupportInquiry$filesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    where?: SupportFileWhereInput
    orderBy?: SupportFileOrderByWithRelationInput | SupportFileOrderByWithRelationInput[]
    cursor?: SupportFileWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SupportFileScalarFieldEnum | SupportFileScalarFieldEnum[]
  }

  /**
   * SupportInquiry without action
   */
  export type SupportInquiryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
  }


  /**
   * Model SupportFile
   */

  export type AggregateSupportFile = {
    _count: SupportFileCountAggregateOutputType | null
    _avg: SupportFileAvgAggregateOutputType | null
    _sum: SupportFileSumAggregateOutputType | null
    _min: SupportFileMinAggregateOutputType | null
    _max: SupportFileMaxAggregateOutputType | null
  }

  export type SupportFileAvgAggregateOutputType = {
    size: number | null
  }

  export type SupportFileSumAggregateOutputType = {
    size: number | null
  }

  export type SupportFileMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    inquiryId: string | null
    path: string | null
    name: string | null
    mime: string | null
    size: number | null
  }

  export type SupportFileMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    inquiryId: string | null
    path: string | null
    name: string | null
    mime: string | null
    size: number | null
  }

  export type SupportFileCountAggregateOutputType = {
    id: number
    createdAt: number
    inquiryId: number
    path: number
    name: number
    mime: number
    size: number
    _all: number
  }


  export type SupportFileAvgAggregateInputType = {
    size?: true
  }

  export type SupportFileSumAggregateInputType = {
    size?: true
  }

  export type SupportFileMinAggregateInputType = {
    id?: true
    createdAt?: true
    inquiryId?: true
    path?: true
    name?: true
    mime?: true
    size?: true
  }

  export type SupportFileMaxAggregateInputType = {
    id?: true
    createdAt?: true
    inquiryId?: true
    path?: true
    name?: true
    mime?: true
    size?: true
  }

  export type SupportFileCountAggregateInputType = {
    id?: true
    createdAt?: true
    inquiryId?: true
    path?: true
    name?: true
    mime?: true
    size?: true
    _all?: true
  }

  export type SupportFileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SupportFile to aggregate.
     */
    where?: SupportFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportFiles to fetch.
     */
    orderBy?: SupportFileOrderByWithRelationInput | SupportFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SupportFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportFiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SupportFiles
    **/
    _count?: true | SupportFileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SupportFileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SupportFileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SupportFileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SupportFileMaxAggregateInputType
  }

  export type GetSupportFileAggregateType<T extends SupportFileAggregateArgs> = {
        [P in keyof T & keyof AggregateSupportFile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSupportFile[P]>
      : GetScalarType<T[P], AggregateSupportFile[P]>
  }




  export type SupportFileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupportFileWhereInput
    orderBy?: SupportFileOrderByWithAggregationInput | SupportFileOrderByWithAggregationInput[]
    by: SupportFileScalarFieldEnum[] | SupportFileScalarFieldEnum
    having?: SupportFileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SupportFileCountAggregateInputType | true
    _avg?: SupportFileAvgAggregateInputType
    _sum?: SupportFileSumAggregateInputType
    _min?: SupportFileMinAggregateInputType
    _max?: SupportFileMaxAggregateInputType
  }

  export type SupportFileGroupByOutputType = {
    id: string
    createdAt: Date
    inquiryId: string
    path: string
    name: string
    mime: string
    size: number
    _count: SupportFileCountAggregateOutputType | null
    _avg: SupportFileAvgAggregateOutputType | null
    _sum: SupportFileSumAggregateOutputType | null
    _min: SupportFileMinAggregateOutputType | null
    _max: SupportFileMaxAggregateOutputType | null
  }

  type GetSupportFileGroupByPayload<T extends SupportFileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SupportFileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SupportFileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SupportFileGroupByOutputType[P]>
            : GetScalarType<T[P], SupportFileGroupByOutputType[P]>
        }
      >
    >


  export type SupportFileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    inquiryId?: boolean
    path?: boolean
    name?: boolean
    mime?: boolean
    size?: boolean
    inquiry?: boolean | SupportInquiryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supportFile"]>

  export type SupportFileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    inquiryId?: boolean
    path?: boolean
    name?: boolean
    mime?: boolean
    size?: boolean
    inquiry?: boolean | SupportInquiryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supportFile"]>

  export type SupportFileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    inquiryId?: boolean
    path?: boolean
    name?: boolean
    mime?: boolean
    size?: boolean
    inquiry?: boolean | SupportInquiryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supportFile"]>

  export type SupportFileSelectScalar = {
    id?: boolean
    createdAt?: boolean
    inquiryId?: boolean
    path?: boolean
    name?: boolean
    mime?: boolean
    size?: boolean
  }

  export type SupportFileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "inquiryId" | "path" | "name" | "mime" | "size", ExtArgs["result"]["supportFile"]>
  export type SupportFileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inquiry?: boolean | SupportInquiryDefaultArgs<ExtArgs>
  }
  export type SupportFileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inquiry?: boolean | SupportInquiryDefaultArgs<ExtArgs>
  }
  export type SupportFileIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inquiry?: boolean | SupportInquiryDefaultArgs<ExtArgs>
  }

  export type $SupportFilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SupportFile"
    objects: {
      inquiry: Prisma.$SupportInquiryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      inquiryId: string
      path: string
      name: string
      mime: string
      size: number
    }, ExtArgs["result"]["supportFile"]>
    composites: {}
  }

  type SupportFileGetPayload<S extends boolean | null | undefined | SupportFileDefaultArgs> = $Result.GetResult<Prisma.$SupportFilePayload, S>

  type SupportFileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SupportFileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SupportFileCountAggregateInputType | true
    }

  export interface SupportFileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SupportFile'], meta: { name: 'SupportFile' } }
    /**
     * Find zero or one SupportFile that matches the filter.
     * @param {SupportFileFindUniqueArgs} args - Arguments to find a SupportFile
     * @example
     * // Get one SupportFile
     * const supportFile = await prisma.supportFile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SupportFileFindUniqueArgs>(args: SelectSubset<T, SupportFileFindUniqueArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SupportFile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SupportFileFindUniqueOrThrowArgs} args - Arguments to find a SupportFile
     * @example
     * // Get one SupportFile
     * const supportFile = await prisma.supportFile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SupportFileFindUniqueOrThrowArgs>(args: SelectSubset<T, SupportFileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SupportFile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileFindFirstArgs} args - Arguments to find a SupportFile
     * @example
     * // Get one SupportFile
     * const supportFile = await prisma.supportFile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SupportFileFindFirstArgs>(args?: SelectSubset<T, SupportFileFindFirstArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SupportFile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileFindFirstOrThrowArgs} args - Arguments to find a SupportFile
     * @example
     * // Get one SupportFile
     * const supportFile = await prisma.supportFile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SupportFileFindFirstOrThrowArgs>(args?: SelectSubset<T, SupportFileFindFirstOrThrowArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SupportFiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SupportFiles
     * const supportFiles = await prisma.supportFile.findMany()
     * 
     * // Get first 10 SupportFiles
     * const supportFiles = await prisma.supportFile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const supportFileWithIdOnly = await prisma.supportFile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SupportFileFindManyArgs>(args?: SelectSubset<T, SupportFileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SupportFile.
     * @param {SupportFileCreateArgs} args - Arguments to create a SupportFile.
     * @example
     * // Create one SupportFile
     * const SupportFile = await prisma.supportFile.create({
     *   data: {
     *     // ... data to create a SupportFile
     *   }
     * })
     * 
     */
    create<T extends SupportFileCreateArgs>(args: SelectSubset<T, SupportFileCreateArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SupportFiles.
     * @param {SupportFileCreateManyArgs} args - Arguments to create many SupportFiles.
     * @example
     * // Create many SupportFiles
     * const supportFile = await prisma.supportFile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SupportFileCreateManyArgs>(args?: SelectSubset<T, SupportFileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SupportFiles and returns the data saved in the database.
     * @param {SupportFileCreateManyAndReturnArgs} args - Arguments to create many SupportFiles.
     * @example
     * // Create many SupportFiles
     * const supportFile = await prisma.supportFile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SupportFiles and only return the `id`
     * const supportFileWithIdOnly = await prisma.supportFile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SupportFileCreateManyAndReturnArgs>(args?: SelectSubset<T, SupportFileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SupportFile.
     * @param {SupportFileDeleteArgs} args - Arguments to delete one SupportFile.
     * @example
     * // Delete one SupportFile
     * const SupportFile = await prisma.supportFile.delete({
     *   where: {
     *     // ... filter to delete one SupportFile
     *   }
     * })
     * 
     */
    delete<T extends SupportFileDeleteArgs>(args: SelectSubset<T, SupportFileDeleteArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SupportFile.
     * @param {SupportFileUpdateArgs} args - Arguments to update one SupportFile.
     * @example
     * // Update one SupportFile
     * const supportFile = await prisma.supportFile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SupportFileUpdateArgs>(args: SelectSubset<T, SupportFileUpdateArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SupportFiles.
     * @param {SupportFileDeleteManyArgs} args - Arguments to filter SupportFiles to delete.
     * @example
     * // Delete a few SupportFiles
     * const { count } = await prisma.supportFile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SupportFileDeleteManyArgs>(args?: SelectSubset<T, SupportFileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SupportFiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SupportFiles
     * const supportFile = await prisma.supportFile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SupportFileUpdateManyArgs>(args: SelectSubset<T, SupportFileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SupportFiles and returns the data updated in the database.
     * @param {SupportFileUpdateManyAndReturnArgs} args - Arguments to update many SupportFiles.
     * @example
     * // Update many SupportFiles
     * const supportFile = await prisma.supportFile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SupportFiles and only return the `id`
     * const supportFileWithIdOnly = await prisma.supportFile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SupportFileUpdateManyAndReturnArgs>(args: SelectSubset<T, SupportFileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SupportFile.
     * @param {SupportFileUpsertArgs} args - Arguments to update or create a SupportFile.
     * @example
     * // Update or create a SupportFile
     * const supportFile = await prisma.supportFile.upsert({
     *   create: {
     *     // ... data to create a SupportFile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SupportFile we want to update
     *   }
     * })
     */
    upsert<T extends SupportFileUpsertArgs>(args: SelectSubset<T, SupportFileUpsertArgs<ExtArgs>>): Prisma__SupportFileClient<$Result.GetResult<Prisma.$SupportFilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SupportFiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileCountArgs} args - Arguments to filter SupportFiles to count.
     * @example
     * // Count the number of SupportFiles
     * const count = await prisma.supportFile.count({
     *   where: {
     *     // ... the filter for the SupportFiles we want to count
     *   }
     * })
    **/
    count<T extends SupportFileCountArgs>(
      args?: Subset<T, SupportFileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SupportFileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SupportFile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SupportFileAggregateArgs>(args: Subset<T, SupportFileAggregateArgs>): Prisma.PrismaPromise<GetSupportFileAggregateType<T>>

    /**
     * Group by SupportFile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SupportFileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SupportFileGroupByArgs['orderBy'] }
        : { orderBy?: SupportFileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SupportFileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupportFileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SupportFile model
   */
  readonly fields: SupportFileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SupportFile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SupportFileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inquiry<T extends SupportInquiryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SupportInquiryDefaultArgs<ExtArgs>>): Prisma__SupportInquiryClient<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SupportFile model
   */
  interface SupportFileFieldRefs {
    readonly id: FieldRef<"SupportFile", 'String'>
    readonly createdAt: FieldRef<"SupportFile", 'DateTime'>
    readonly inquiryId: FieldRef<"SupportFile", 'String'>
    readonly path: FieldRef<"SupportFile", 'String'>
    readonly name: FieldRef<"SupportFile", 'String'>
    readonly mime: FieldRef<"SupportFile", 'String'>
    readonly size: FieldRef<"SupportFile", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * SupportFile findUnique
   */
  export type SupportFileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * Filter, which SupportFile to fetch.
     */
    where: SupportFileWhereUniqueInput
  }

  /**
   * SupportFile findUniqueOrThrow
   */
  export type SupportFileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * Filter, which SupportFile to fetch.
     */
    where: SupportFileWhereUniqueInput
  }

  /**
   * SupportFile findFirst
   */
  export type SupportFileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * Filter, which SupportFile to fetch.
     */
    where?: SupportFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportFiles to fetch.
     */
    orderBy?: SupportFileOrderByWithRelationInput | SupportFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SupportFiles.
     */
    cursor?: SupportFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportFiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupportFiles.
     */
    distinct?: SupportFileScalarFieldEnum | SupportFileScalarFieldEnum[]
  }

  /**
   * SupportFile findFirstOrThrow
   */
  export type SupportFileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * Filter, which SupportFile to fetch.
     */
    where?: SupportFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportFiles to fetch.
     */
    orderBy?: SupportFileOrderByWithRelationInput | SupportFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SupportFiles.
     */
    cursor?: SupportFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportFiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupportFiles.
     */
    distinct?: SupportFileScalarFieldEnum | SupportFileScalarFieldEnum[]
  }

  /**
   * SupportFile findMany
   */
  export type SupportFileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * Filter, which SupportFiles to fetch.
     */
    where?: SupportFileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupportFiles to fetch.
     */
    orderBy?: SupportFileOrderByWithRelationInput | SupportFileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SupportFiles.
     */
    cursor?: SupportFileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupportFiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupportFiles.
     */
    skip?: number
    distinct?: SupportFileScalarFieldEnum | SupportFileScalarFieldEnum[]
  }

  /**
   * SupportFile create
   */
  export type SupportFileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * The data needed to create a SupportFile.
     */
    data: XOR<SupportFileCreateInput, SupportFileUncheckedCreateInput>
  }

  /**
   * SupportFile createMany
   */
  export type SupportFileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SupportFiles.
     */
    data: SupportFileCreateManyInput | SupportFileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SupportFile createManyAndReturn
   */
  export type SupportFileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * The data used to create many SupportFiles.
     */
    data: SupportFileCreateManyInput | SupportFileCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SupportFile update
   */
  export type SupportFileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * The data needed to update a SupportFile.
     */
    data: XOR<SupportFileUpdateInput, SupportFileUncheckedUpdateInput>
    /**
     * Choose, which SupportFile to update.
     */
    where: SupportFileWhereUniqueInput
  }

  /**
   * SupportFile updateMany
   */
  export type SupportFileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SupportFiles.
     */
    data: XOR<SupportFileUpdateManyMutationInput, SupportFileUncheckedUpdateManyInput>
    /**
     * Filter which SupportFiles to update
     */
    where?: SupportFileWhereInput
    /**
     * Limit how many SupportFiles to update.
     */
    limit?: number
  }

  /**
   * SupportFile updateManyAndReturn
   */
  export type SupportFileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * The data used to update SupportFiles.
     */
    data: XOR<SupportFileUpdateManyMutationInput, SupportFileUncheckedUpdateManyInput>
    /**
     * Filter which SupportFiles to update
     */
    where?: SupportFileWhereInput
    /**
     * Limit how many SupportFiles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SupportFile upsert
   */
  export type SupportFileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * The filter to search for the SupportFile to update in case it exists.
     */
    where: SupportFileWhereUniqueInput
    /**
     * In case the SupportFile found by the `where` argument doesn't exist, create a new SupportFile with this data.
     */
    create: XOR<SupportFileCreateInput, SupportFileUncheckedCreateInput>
    /**
     * In case the SupportFile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SupportFileUpdateInput, SupportFileUncheckedUpdateInput>
  }

  /**
   * SupportFile delete
   */
  export type SupportFileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
    /**
     * Filter which SupportFile to delete.
     */
    where: SupportFileWhereUniqueInput
  }

  /**
   * SupportFile deleteMany
   */
  export type SupportFileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SupportFiles to delete
     */
    where?: SupportFileWhereInput
    /**
     * Limit how many SupportFiles to delete.
     */
    limit?: number
  }

  /**
   * SupportFile without action
   */
  export type SupportFileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportFile
     */
    select?: SupportFileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportFile
     */
    omit?: SupportFileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportFileInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    email: string | null
    role: string | null
    passwordHash: string | null
    name: string | null
    phone: string | null
    marketingOptIn: boolean | null
    emailVerifiedAt: Date | null
    phoneVerifiedAt: Date | null
    referralCode: string | null
    referrerId: string | null
    deletedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    email: string | null
    role: string | null
    passwordHash: string | null
    name: string | null
    phone: string | null
    marketingOptIn: boolean | null
    emailVerifiedAt: Date | null
    phoneVerifiedAt: Date | null
    referralCode: string | null
    referrerId: string | null
    deletedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    email: number
    role: number
    passwordHash: number
    name: number
    phone: number
    marketingOptIn: number
    emailVerifiedAt: number
    phoneVerifiedAt: number
    referralCode: number
    referrerId: number
    deletedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    email?: true
    role?: true
    passwordHash?: true
    name?: true
    phone?: true
    marketingOptIn?: true
    emailVerifiedAt?: true
    phoneVerifiedAt?: true
    referralCode?: true
    referrerId?: true
    deletedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    email?: true
    role?: true
    passwordHash?: true
    name?: true
    phone?: true
    marketingOptIn?: true
    emailVerifiedAt?: true
    phoneVerifiedAt?: true
    referralCode?: true
    referrerId?: true
    deletedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    email?: true
    role?: true
    passwordHash?: true
    name?: true
    phone?: true
    marketingOptIn?: true
    emailVerifiedAt?: true
    phoneVerifiedAt?: true
    referralCode?: true
    referrerId?: true
    deletedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    email: string
    role: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn: boolean
    emailVerifiedAt: Date | null
    phoneVerifiedAt: Date | null
    referralCode: string
    referrerId: string | null
    deletedAt: Date | null
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    email?: boolean
    role?: boolean
    passwordHash?: boolean
    name?: boolean
    phone?: boolean
    marketingOptIn?: boolean
    emailVerifiedAt?: boolean
    phoneVerifiedAt?: boolean
    referralCode?: boolean
    referrerId?: boolean
    deletedAt?: boolean
    referrer?: boolean | User$referrerArgs<ExtArgs>
    referees?: boolean | User$refereesArgs<ExtArgs>
    bankAccounts?: boolean | User$bankAccountsArgs<ExtArgs>
    positions?: boolean | User$positionsArgs<ExtArgs>
    histories?: boolean | User$historiesArgs<ExtArgs>
    inquiries?: boolean | User$inquiriesArgs<ExtArgs>
    marketingConsents?: boolean | User$marketingConsentsArgs<ExtArgs>
    SupportInquiry?: boolean | User$SupportInquiryArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    email?: boolean
    role?: boolean
    passwordHash?: boolean
    name?: boolean
    phone?: boolean
    marketingOptIn?: boolean
    emailVerifiedAt?: boolean
    phoneVerifiedAt?: boolean
    referralCode?: boolean
    referrerId?: boolean
    deletedAt?: boolean
    referrer?: boolean | User$referrerArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    email?: boolean
    role?: boolean
    passwordHash?: boolean
    name?: boolean
    phone?: boolean
    marketingOptIn?: boolean
    emailVerifiedAt?: boolean
    phoneVerifiedAt?: boolean
    referralCode?: boolean
    referrerId?: boolean
    deletedAt?: boolean
    referrer?: boolean | User$referrerArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    email?: boolean
    role?: boolean
    passwordHash?: boolean
    name?: boolean
    phone?: boolean
    marketingOptIn?: boolean
    emailVerifiedAt?: boolean
    phoneVerifiedAt?: boolean
    referralCode?: boolean
    referrerId?: boolean
    deletedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "email" | "role" | "passwordHash" | "name" | "phone" | "marketingOptIn" | "emailVerifiedAt" | "phoneVerifiedAt" | "referralCode" | "referrerId" | "deletedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    referrer?: boolean | User$referrerArgs<ExtArgs>
    referees?: boolean | User$refereesArgs<ExtArgs>
    bankAccounts?: boolean | User$bankAccountsArgs<ExtArgs>
    positions?: boolean | User$positionsArgs<ExtArgs>
    histories?: boolean | User$historiesArgs<ExtArgs>
    inquiries?: boolean | User$inquiriesArgs<ExtArgs>
    marketingConsents?: boolean | User$marketingConsentsArgs<ExtArgs>
    SupportInquiry?: boolean | User$SupportInquiryArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    referrer?: boolean | User$referrerArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    referrer?: boolean | User$referrerArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      referrer: Prisma.$UserPayload<ExtArgs> | null
      referees: Prisma.$UserPayload<ExtArgs>[]
      bankAccounts: Prisma.$BankAccountPayload<ExtArgs>[]
      positions: Prisma.$UserPositionPayload<ExtArgs>[]
      histories: Prisma.$HistoryPayload<ExtArgs>[]
      inquiries: Prisma.$InquiryPayload<ExtArgs>[]
      marketingConsents: Prisma.$MarketingConsentPayload<ExtArgs>[]
      SupportInquiry: Prisma.$SupportInquiryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      email: string
      role: string
      passwordHash: string
      name: string
      phone: string
      marketingOptIn: boolean
      emailVerifiedAt: Date | null
      phoneVerifiedAt: Date | null
      referralCode: string
      referrerId: string | null
      deletedAt: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    referrer<T extends User$referrerArgs<ExtArgs> = {}>(args?: Subset<T, User$referrerArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    referees<T extends User$refereesArgs<ExtArgs> = {}>(args?: Subset<T, User$refereesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bankAccounts<T extends User$bankAccountsArgs<ExtArgs> = {}>(args?: Subset<T, User$bankAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BankAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    positions<T extends User$positionsArgs<ExtArgs> = {}>(args?: Subset<T, User$positionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    histories<T extends User$historiesArgs<ExtArgs> = {}>(args?: Subset<T, User$historiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    inquiries<T extends User$inquiriesArgs<ExtArgs> = {}>(args?: Subset<T, User$inquiriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquiryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    marketingConsents<T extends User$marketingConsentsArgs<ExtArgs> = {}>(args?: Subset<T, User$marketingConsentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MarketingConsentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    SupportInquiry<T extends User$SupportInquiryArgs<ExtArgs> = {}>(args?: Subset<T, User$SupportInquiryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportInquiryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
    readonly email: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly marketingOptIn: FieldRef<"User", 'Boolean'>
    readonly emailVerifiedAt: FieldRef<"User", 'DateTime'>
    readonly phoneVerifiedAt: FieldRef<"User", 'DateTime'>
    readonly referralCode: FieldRef<"User", 'String'>
    readonly referrerId: FieldRef<"User", 'String'>
    readonly deletedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.referrer
   */
  export type User$referrerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * User.referees
   */
  export type User$refereesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User.bankAccounts
   */
  export type User$bankAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BankAccount
     */
    select?: BankAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BankAccount
     */
    omit?: BankAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BankAccountInclude<ExtArgs> | null
    where?: BankAccountWhereInput
    orderBy?: BankAccountOrderByWithRelationInput | BankAccountOrderByWithRelationInput[]
    cursor?: BankAccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BankAccountScalarFieldEnum | BankAccountScalarFieldEnum[]
  }

  /**
   * User.positions
   */
  export type User$positionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    where?: UserPositionWhereInput
    orderBy?: UserPositionOrderByWithRelationInput | UserPositionOrderByWithRelationInput[]
    cursor?: UserPositionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserPositionScalarFieldEnum | UserPositionScalarFieldEnum[]
  }

  /**
   * User.histories
   */
  export type User$historiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the History
     */
    select?: HistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the History
     */
    omit?: HistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HistoryInclude<ExtArgs> | null
    where?: HistoryWhereInput
    orderBy?: HistoryOrderByWithRelationInput | HistoryOrderByWithRelationInput[]
    cursor?: HistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HistoryScalarFieldEnum | HistoryScalarFieldEnum[]
  }

  /**
   * User.inquiries
   */
  export type User$inquiriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquiry
     */
    select?: InquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquiry
     */
    omit?: InquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquiryInclude<ExtArgs> | null
    where?: InquiryWhereInput
    orderBy?: InquiryOrderByWithRelationInput | InquiryOrderByWithRelationInput[]
    cursor?: InquiryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InquiryScalarFieldEnum | InquiryScalarFieldEnum[]
  }

  /**
   * User.marketingConsents
   */
  export type User$marketingConsentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarketingConsent
     */
    select?: MarketingConsentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MarketingConsent
     */
    omit?: MarketingConsentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MarketingConsentInclude<ExtArgs> | null
    where?: MarketingConsentWhereInput
    orderBy?: MarketingConsentOrderByWithRelationInput | MarketingConsentOrderByWithRelationInput[]
    cursor?: MarketingConsentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MarketingConsentScalarFieldEnum | MarketingConsentScalarFieldEnum[]
  }

  /**
   * User.SupportInquiry
   */
  export type User$SupportInquiryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupportInquiry
     */
    select?: SupportInquirySelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupportInquiry
     */
    omit?: SupportInquiryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInquiryInclude<ExtArgs> | null
    where?: SupportInquiryWhereInput
    orderBy?: SupportInquiryOrderByWithRelationInput | SupportInquiryOrderByWithRelationInput[]
    cursor?: SupportInquiryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SupportInquiryScalarFieldEnum | SupportInquiryScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model UserPosition
   */

  export type AggregateUserPosition = {
    _count: UserPositionCountAggregateOutputType | null
    _avg: UserPositionAvgAggregateOutputType | null
    _sum: UserPositionSumAggregateOutputType | null
    _min: UserPositionMinAggregateOutputType | null
    _max: UserPositionMaxAggregateOutputType | null
  }

  export type UserPositionAvgAggregateOutputType = {
    quantity: Decimal | null
    amount: Decimal | null
  }

  export type UserPositionSumAggregateOutputType = {
    quantity: Decimal | null
    amount: Decimal | null
  }

  export type UserPositionMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    productId: string | null
    quantity: Decimal | null
    amount: Decimal | null
  }

  export type UserPositionMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: string | null
    productId: string | null
    quantity: Decimal | null
    amount: Decimal | null
  }

  export type UserPositionCountAggregateOutputType = {
    id: number
    createdAt: number
    updatedAt: number
    userId: number
    productId: number
    quantity: number
    amount: number
    _all: number
  }


  export type UserPositionAvgAggregateInputType = {
    quantity?: true
    amount?: true
  }

  export type UserPositionSumAggregateInputType = {
    quantity?: true
    amount?: true
  }

  export type UserPositionMinAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    productId?: true
    quantity?: true
    amount?: true
  }

  export type UserPositionMaxAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    productId?: true
    quantity?: true
    amount?: true
  }

  export type UserPositionCountAggregateInputType = {
    id?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    productId?: true
    quantity?: true
    amount?: true
    _all?: true
  }

  export type UserPositionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserPosition to aggregate.
     */
    where?: UserPositionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserPositions to fetch.
     */
    orderBy?: UserPositionOrderByWithRelationInput | UserPositionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserPositionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserPositions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserPositions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserPositions
    **/
    _count?: true | UserPositionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserPositionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserPositionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserPositionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserPositionMaxAggregateInputType
  }

  export type GetUserPositionAggregateType<T extends UserPositionAggregateArgs> = {
        [P in keyof T & keyof AggregateUserPosition]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserPosition[P]>
      : GetScalarType<T[P], AggregateUserPosition[P]>
  }




  export type UserPositionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserPositionWhereInput
    orderBy?: UserPositionOrderByWithAggregationInput | UserPositionOrderByWithAggregationInput[]
    by: UserPositionScalarFieldEnum[] | UserPositionScalarFieldEnum
    having?: UserPositionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserPositionCountAggregateInputType | true
    _avg?: UserPositionAvgAggregateInputType
    _sum?: UserPositionSumAggregateInputType
    _min?: UserPositionMinAggregateInputType
    _max?: UserPositionMaxAggregateInputType
  }

  export type UserPositionGroupByOutputType = {
    id: string
    createdAt: Date
    updatedAt: Date
    userId: string
    productId: string
    quantity: Decimal
    amount: Decimal
    _count: UserPositionCountAggregateOutputType | null
    _avg: UserPositionAvgAggregateOutputType | null
    _sum: UserPositionSumAggregateOutputType | null
    _min: UserPositionMinAggregateOutputType | null
    _max: UserPositionMaxAggregateOutputType | null
  }

  type GetUserPositionGroupByPayload<T extends UserPositionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserPositionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserPositionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserPositionGroupByOutputType[P]>
            : GetScalarType<T[P], UserPositionGroupByOutputType[P]>
        }
      >
    >


  export type UserPositionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    quantity?: boolean
    amount?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userPosition"]>

  export type UserPositionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    quantity?: boolean
    amount?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userPosition"]>

  export type UserPositionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    quantity?: boolean
    amount?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userPosition"]>

  export type UserPositionSelectScalar = {
    id?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    productId?: boolean
    quantity?: boolean
    amount?: boolean
  }

  export type UserPositionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "updatedAt" | "userId" | "productId" | "quantity" | "amount", ExtArgs["result"]["userPosition"]>
  export type UserPositionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type UserPositionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }
  export type UserPositionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    product?: boolean | ProductDefaultArgs<ExtArgs>
  }

  export type $UserPositionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserPosition"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      product: Prisma.$ProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      updatedAt: Date
      userId: string
      productId: string
      quantity: Prisma.Decimal
      amount: Prisma.Decimal
    }, ExtArgs["result"]["userPosition"]>
    composites: {}
  }

  type UserPositionGetPayload<S extends boolean | null | undefined | UserPositionDefaultArgs> = $Result.GetResult<Prisma.$UserPositionPayload, S>

  type UserPositionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserPositionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserPositionCountAggregateInputType | true
    }

  export interface UserPositionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserPosition'], meta: { name: 'UserPosition' } }
    /**
     * Find zero or one UserPosition that matches the filter.
     * @param {UserPositionFindUniqueArgs} args - Arguments to find a UserPosition
     * @example
     * // Get one UserPosition
     * const userPosition = await prisma.userPosition.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserPositionFindUniqueArgs>(args: SelectSubset<T, UserPositionFindUniqueArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UserPosition that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserPositionFindUniqueOrThrowArgs} args - Arguments to find a UserPosition
     * @example
     * // Get one UserPosition
     * const userPosition = await prisma.userPosition.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserPositionFindUniqueOrThrowArgs>(args: SelectSubset<T, UserPositionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserPosition that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionFindFirstArgs} args - Arguments to find a UserPosition
     * @example
     * // Get one UserPosition
     * const userPosition = await prisma.userPosition.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserPositionFindFirstArgs>(args?: SelectSubset<T, UserPositionFindFirstArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserPosition that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionFindFirstOrThrowArgs} args - Arguments to find a UserPosition
     * @example
     * // Get one UserPosition
     * const userPosition = await prisma.userPosition.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserPositionFindFirstOrThrowArgs>(args?: SelectSubset<T, UserPositionFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UserPositions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserPositions
     * const userPositions = await prisma.userPosition.findMany()
     * 
     * // Get first 10 UserPositions
     * const userPositions = await prisma.userPosition.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userPositionWithIdOnly = await prisma.userPosition.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserPositionFindManyArgs>(args?: SelectSubset<T, UserPositionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UserPosition.
     * @param {UserPositionCreateArgs} args - Arguments to create a UserPosition.
     * @example
     * // Create one UserPosition
     * const UserPosition = await prisma.userPosition.create({
     *   data: {
     *     // ... data to create a UserPosition
     *   }
     * })
     * 
     */
    create<T extends UserPositionCreateArgs>(args: SelectSubset<T, UserPositionCreateArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UserPositions.
     * @param {UserPositionCreateManyArgs} args - Arguments to create many UserPositions.
     * @example
     * // Create many UserPositions
     * const userPosition = await prisma.userPosition.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserPositionCreateManyArgs>(args?: SelectSubset<T, UserPositionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserPositions and returns the data saved in the database.
     * @param {UserPositionCreateManyAndReturnArgs} args - Arguments to create many UserPositions.
     * @example
     * // Create many UserPositions
     * const userPosition = await prisma.userPosition.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserPositions and only return the `id`
     * const userPositionWithIdOnly = await prisma.userPosition.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserPositionCreateManyAndReturnArgs>(args?: SelectSubset<T, UserPositionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UserPosition.
     * @param {UserPositionDeleteArgs} args - Arguments to delete one UserPosition.
     * @example
     * // Delete one UserPosition
     * const UserPosition = await prisma.userPosition.delete({
     *   where: {
     *     // ... filter to delete one UserPosition
     *   }
     * })
     * 
     */
    delete<T extends UserPositionDeleteArgs>(args: SelectSubset<T, UserPositionDeleteArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UserPosition.
     * @param {UserPositionUpdateArgs} args - Arguments to update one UserPosition.
     * @example
     * // Update one UserPosition
     * const userPosition = await prisma.userPosition.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserPositionUpdateArgs>(args: SelectSubset<T, UserPositionUpdateArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UserPositions.
     * @param {UserPositionDeleteManyArgs} args - Arguments to filter UserPositions to delete.
     * @example
     * // Delete a few UserPositions
     * const { count } = await prisma.userPosition.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserPositionDeleteManyArgs>(args?: SelectSubset<T, UserPositionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserPositions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserPositions
     * const userPosition = await prisma.userPosition.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserPositionUpdateManyArgs>(args: SelectSubset<T, UserPositionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserPositions and returns the data updated in the database.
     * @param {UserPositionUpdateManyAndReturnArgs} args - Arguments to update many UserPositions.
     * @example
     * // Update many UserPositions
     * const userPosition = await prisma.userPosition.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UserPositions and only return the `id`
     * const userPositionWithIdOnly = await prisma.userPosition.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserPositionUpdateManyAndReturnArgs>(args: SelectSubset<T, UserPositionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UserPosition.
     * @param {UserPositionUpsertArgs} args - Arguments to update or create a UserPosition.
     * @example
     * // Update or create a UserPosition
     * const userPosition = await prisma.userPosition.upsert({
     *   create: {
     *     // ... data to create a UserPosition
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserPosition we want to update
     *   }
     * })
     */
    upsert<T extends UserPositionUpsertArgs>(args: SelectSubset<T, UserPositionUpsertArgs<ExtArgs>>): Prisma__UserPositionClient<$Result.GetResult<Prisma.$UserPositionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UserPositions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionCountArgs} args - Arguments to filter UserPositions to count.
     * @example
     * // Count the number of UserPositions
     * const count = await prisma.userPosition.count({
     *   where: {
     *     // ... the filter for the UserPositions we want to count
     *   }
     * })
    **/
    count<T extends UserPositionCountArgs>(
      args?: Subset<T, UserPositionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserPositionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserPosition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserPositionAggregateArgs>(args: Subset<T, UserPositionAggregateArgs>): Prisma.PrismaPromise<GetUserPositionAggregateType<T>>

    /**
     * Group by UserPosition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserPositionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserPositionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserPositionGroupByArgs['orderBy'] }
        : { orderBy?: UserPositionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserPositionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserPositionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserPosition model
   */
  readonly fields: UserPositionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserPosition.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserPositionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    product<T extends ProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductDefaultArgs<ExtArgs>>): Prisma__ProductClient<$Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserPosition model
   */
  interface UserPositionFieldRefs {
    readonly id: FieldRef<"UserPosition", 'String'>
    readonly createdAt: FieldRef<"UserPosition", 'DateTime'>
    readonly updatedAt: FieldRef<"UserPosition", 'DateTime'>
    readonly userId: FieldRef<"UserPosition", 'String'>
    readonly productId: FieldRef<"UserPosition", 'String'>
    readonly quantity: FieldRef<"UserPosition", 'Decimal'>
    readonly amount: FieldRef<"UserPosition", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * UserPosition findUnique
   */
  export type UserPositionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * Filter, which UserPosition to fetch.
     */
    where: UserPositionWhereUniqueInput
  }

  /**
   * UserPosition findUniqueOrThrow
   */
  export type UserPositionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * Filter, which UserPosition to fetch.
     */
    where: UserPositionWhereUniqueInput
  }

  /**
   * UserPosition findFirst
   */
  export type UserPositionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * Filter, which UserPosition to fetch.
     */
    where?: UserPositionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserPositions to fetch.
     */
    orderBy?: UserPositionOrderByWithRelationInput | UserPositionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserPositions.
     */
    cursor?: UserPositionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserPositions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserPositions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserPositions.
     */
    distinct?: UserPositionScalarFieldEnum | UserPositionScalarFieldEnum[]
  }

  /**
   * UserPosition findFirstOrThrow
   */
  export type UserPositionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * Filter, which UserPosition to fetch.
     */
    where?: UserPositionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserPositions to fetch.
     */
    orderBy?: UserPositionOrderByWithRelationInput | UserPositionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserPositions.
     */
    cursor?: UserPositionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserPositions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserPositions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserPositions.
     */
    distinct?: UserPositionScalarFieldEnum | UserPositionScalarFieldEnum[]
  }

  /**
   * UserPosition findMany
   */
  export type UserPositionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * Filter, which UserPositions to fetch.
     */
    where?: UserPositionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserPositions to fetch.
     */
    orderBy?: UserPositionOrderByWithRelationInput | UserPositionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserPositions.
     */
    cursor?: UserPositionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserPositions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserPositions.
     */
    skip?: number
    distinct?: UserPositionScalarFieldEnum | UserPositionScalarFieldEnum[]
  }

  /**
   * UserPosition create
   */
  export type UserPositionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * The data needed to create a UserPosition.
     */
    data: XOR<UserPositionCreateInput, UserPositionUncheckedCreateInput>
  }

  /**
   * UserPosition createMany
   */
  export type UserPositionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserPositions.
     */
    data: UserPositionCreateManyInput | UserPositionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserPosition createManyAndReturn
   */
  export type UserPositionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * The data used to create many UserPositions.
     */
    data: UserPositionCreateManyInput | UserPositionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserPosition update
   */
  export type UserPositionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * The data needed to update a UserPosition.
     */
    data: XOR<UserPositionUpdateInput, UserPositionUncheckedUpdateInput>
    /**
     * Choose, which UserPosition to update.
     */
    where: UserPositionWhereUniqueInput
  }

  /**
   * UserPosition updateMany
   */
  export type UserPositionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserPositions.
     */
    data: XOR<UserPositionUpdateManyMutationInput, UserPositionUncheckedUpdateManyInput>
    /**
     * Filter which UserPositions to update
     */
    where?: UserPositionWhereInput
    /**
     * Limit how many UserPositions to update.
     */
    limit?: number
  }

  /**
   * UserPosition updateManyAndReturn
   */
  export type UserPositionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * The data used to update UserPositions.
     */
    data: XOR<UserPositionUpdateManyMutationInput, UserPositionUncheckedUpdateManyInput>
    /**
     * Filter which UserPositions to update
     */
    where?: UserPositionWhereInput
    /**
     * Limit how many UserPositions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserPosition upsert
   */
  export type UserPositionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * The filter to search for the UserPosition to update in case it exists.
     */
    where: UserPositionWhereUniqueInput
    /**
     * In case the UserPosition found by the `where` argument doesn't exist, create a new UserPosition with this data.
     */
    create: XOR<UserPositionCreateInput, UserPositionUncheckedCreateInput>
    /**
     * In case the UserPosition was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserPositionUpdateInput, UserPositionUncheckedUpdateInput>
  }

  /**
   * UserPosition delete
   */
  export type UserPositionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
    /**
     * Filter which UserPosition to delete.
     */
    where: UserPositionWhereUniqueInput
  }

  /**
   * UserPosition deleteMany
   */
  export type UserPositionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserPositions to delete
     */
    where?: UserPositionWhereInput
    /**
     * Limit how many UserPositions to delete.
     */
    limit?: number
  }

  /**
   * UserPosition without action
   */
  export type UserPositionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserPosition
     */
    select?: UserPositionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserPosition
     */
    omit?: UserPositionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserPositionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const BankAccountScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    bankName: 'bankName',
    accountNumber: 'accountNumber',
    holderName: 'holderName',
    isDefault: 'isDefault',
    verifiedAt: 'verifiedAt'
  };

  export type BankAccountScalarFieldEnum = (typeof BankAccountScalarFieldEnum)[keyof typeof BankAccountScalarFieldEnum]


  export const HistoryScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    productId: 'productId',
    kind: 'kind',
    status: 'status',
    amount: 'amount',
    quantity: 'quantity',
    externalRef: 'externalRef',
    memo: 'memo',
    requestedAt: 'requestedAt',
    processedAt: 'processedAt'
  };

  export type HistoryScalarFieldEnum = (typeof HistoryScalarFieldEnum)[keyof typeof HistoryScalarFieldEnum]


  export const InquiryScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    type: 'type',
    status: 'status',
    authorName: 'authorName',
    phone: 'phone',
    title: 'title',
    body: 'body',
    assigneeId: 'assigneeId'
  };

  export type InquiryScalarFieldEnum = (typeof InquiryScalarFieldEnum)[keyof typeof InquiryScalarFieldEnum]


  export const InquiryAttachmentScalarFieldEnum: {
    id: 'id',
    inquiryId: 'inquiryId',
    fileName: 'fileName',
    fileUrl: 'fileUrl',
    fileSize: 'fileSize',
    mimeType: 'mimeType'
  };

  export type InquiryAttachmentScalarFieldEnum = (typeof InquiryAttachmentScalarFieldEnum)[keyof typeof InquiryAttachmentScalarFieldEnum]


  export const MarketingConsentScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    userId: 'userId',
    policyVersion: 'policyVersion',
    consented: 'consented',
    consentedAt: 'consentedAt',
    ipAddress: 'ipAddress'
  };

  export type MarketingConsentScalarFieldEnum = (typeof MarketingConsentScalarFieldEnum)[keyof typeof MarketingConsentScalarFieldEnum]


  export const ProductScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    name: 'name',
    description: 'description',
    isActive: 'isActive',
    displayOrder: 'displayOrder',
    totalBalance: 'totalBalance',
    roi: 'roi'
  };

  export type ProductScalarFieldEnum = (typeof ProductScalarFieldEnum)[keyof typeof ProductScalarFieldEnum]


  export const ProductMetricDailyScalarFieldEnum: {
    id: 'id',
    productId: 'productId',
    date: 'date',
    totalBalance: 'totalBalance',
    roi: 'roi'
  };

  export type ProductMetricDailyScalarFieldEnum = (typeof ProductMetricDailyScalarFieldEnum)[keyof typeof ProductMetricDailyScalarFieldEnum]


  export const SupportInquiryScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    type: 'type',
    phone: 'phone',
    email: 'email',
    writer: 'writer',
    title: 'title',
    content: 'content'
  };

  export type SupportInquiryScalarFieldEnum = (typeof SupportInquiryScalarFieldEnum)[keyof typeof SupportInquiryScalarFieldEnum]


  export const SupportFileScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    inquiryId: 'inquiryId',
    path: 'path',
    name: 'name',
    mime: 'mime',
    size: 'size'
  };

  export type SupportFileScalarFieldEnum = (typeof SupportFileScalarFieldEnum)[keyof typeof SupportFileScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    email: 'email',
    role: 'role',
    passwordHash: 'passwordHash',
    name: 'name',
    phone: 'phone',
    marketingOptIn: 'marketingOptIn',
    emailVerifiedAt: 'emailVerifiedAt',
    phoneVerifiedAt: 'phoneVerifiedAt',
    referralCode: 'referralCode',
    referrerId: 'referrerId',
    deletedAt: 'deletedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const UserPositionScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId',
    productId: 'productId',
    quantity: 'quantity',
    amount: 'amount'
  };

  export type UserPositionScalarFieldEnum = (typeof UserPositionScalarFieldEnum)[keyof typeof UserPositionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'HistoryKind'
   */
  export type EnumHistoryKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HistoryKind'>
    


  /**
   * Reference to a field of type 'HistoryKind[]'
   */
  export type ListEnumHistoryKindFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HistoryKind[]'>
    


  /**
   * Reference to a field of type 'HistoryStatus'
   */
  export type EnumHistoryStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HistoryStatus'>
    


  /**
   * Reference to a field of type 'HistoryStatus[]'
   */
  export type ListEnumHistoryStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HistoryStatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'InquiryType'
   */
  export type EnumInquiryTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InquiryType'>
    


  /**
   * Reference to a field of type 'InquiryType[]'
   */
  export type ListEnumInquiryTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InquiryType[]'>
    


  /**
   * Reference to a field of type 'InquiryStatus'
   */
  export type EnumInquiryStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InquiryStatus'>
    


  /**
   * Reference to a field of type 'InquiryStatus[]'
   */
  export type ListEnumInquiryStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InquiryStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type BankAccountWhereInput = {
    AND?: BankAccountWhereInput | BankAccountWhereInput[]
    OR?: BankAccountWhereInput[]
    NOT?: BankAccountWhereInput | BankAccountWhereInput[]
    id?: UuidFilter<"BankAccount"> | string
    createdAt?: DateTimeFilter<"BankAccount"> | Date | string
    updatedAt?: DateTimeFilter<"BankAccount"> | Date | string
    userId?: UuidFilter<"BankAccount"> | string
    bankName?: StringFilter<"BankAccount"> | string
    accountNumber?: StringFilter<"BankAccount"> | string
    holderName?: StringFilter<"BankAccount"> | string
    isDefault?: BoolFilter<"BankAccount"> | boolean
    verifiedAt?: DateTimeNullableFilter<"BankAccount"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type BankAccountOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    bankName?: SortOrder
    accountNumber?: SortOrder
    holderName?: SortOrder
    isDefault?: SortOrder
    verifiedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type BankAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_accountNumber?: BankAccountUserIdAccountNumberCompoundUniqueInput
    AND?: BankAccountWhereInput | BankAccountWhereInput[]
    OR?: BankAccountWhereInput[]
    NOT?: BankAccountWhereInput | BankAccountWhereInput[]
    createdAt?: DateTimeFilter<"BankAccount"> | Date | string
    updatedAt?: DateTimeFilter<"BankAccount"> | Date | string
    userId?: UuidFilter<"BankAccount"> | string
    bankName?: StringFilter<"BankAccount"> | string
    accountNumber?: StringFilter<"BankAccount"> | string
    holderName?: StringFilter<"BankAccount"> | string
    isDefault?: BoolFilter<"BankAccount"> | boolean
    verifiedAt?: DateTimeNullableFilter<"BankAccount"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "userId_accountNumber">

  export type BankAccountOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    bankName?: SortOrder
    accountNumber?: SortOrder
    holderName?: SortOrder
    isDefault?: SortOrder
    verifiedAt?: SortOrderInput | SortOrder
    _count?: BankAccountCountOrderByAggregateInput
    _max?: BankAccountMaxOrderByAggregateInput
    _min?: BankAccountMinOrderByAggregateInput
  }

  export type BankAccountScalarWhereWithAggregatesInput = {
    AND?: BankAccountScalarWhereWithAggregatesInput | BankAccountScalarWhereWithAggregatesInput[]
    OR?: BankAccountScalarWhereWithAggregatesInput[]
    NOT?: BankAccountScalarWhereWithAggregatesInput | BankAccountScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BankAccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"BankAccount"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"BankAccount"> | Date | string
    userId?: UuidWithAggregatesFilter<"BankAccount"> | string
    bankName?: StringWithAggregatesFilter<"BankAccount"> | string
    accountNumber?: StringWithAggregatesFilter<"BankAccount"> | string
    holderName?: StringWithAggregatesFilter<"BankAccount"> | string
    isDefault?: BoolWithAggregatesFilter<"BankAccount"> | boolean
    verifiedAt?: DateTimeNullableWithAggregatesFilter<"BankAccount"> | Date | string | null
  }

  export type HistoryWhereInput = {
    AND?: HistoryWhereInput | HistoryWhereInput[]
    OR?: HistoryWhereInput[]
    NOT?: HistoryWhereInput | HistoryWhereInput[]
    id?: UuidFilter<"History"> | string
    createdAt?: DateTimeFilter<"History"> | Date | string
    updatedAt?: DateTimeFilter<"History"> | Date | string
    userId?: UuidFilter<"History"> | string
    productId?: UuidNullableFilter<"History"> | string | null
    kind?: EnumHistoryKindFilter<"History"> | $Enums.HistoryKind
    status?: EnumHistoryStatusFilter<"History"> | $Enums.HistoryStatus
    amount?: DecimalFilter<"History"> | Decimal | DecimalJsLike | number | string
    quantity?: DecimalNullableFilter<"History"> | Decimal | DecimalJsLike | number | string | null
    externalRef?: StringNullableFilter<"History"> | string | null
    memo?: StringNullableFilter<"History"> | string | null
    requestedAt?: DateTimeFilter<"History"> | Date | string
    processedAt?: DateTimeNullableFilter<"History"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    product?: XOR<ProductNullableScalarRelationFilter, ProductWhereInput> | null
  }

  export type HistoryOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrderInput | SortOrder
    kind?: SortOrder
    status?: SortOrder
    amount?: SortOrder
    quantity?: SortOrderInput | SortOrder
    externalRef?: SortOrderInput | SortOrder
    memo?: SortOrderInput | SortOrder
    requestedAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type HistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HistoryWhereInput | HistoryWhereInput[]
    OR?: HistoryWhereInput[]
    NOT?: HistoryWhereInput | HistoryWhereInput[]
    createdAt?: DateTimeFilter<"History"> | Date | string
    updatedAt?: DateTimeFilter<"History"> | Date | string
    userId?: UuidFilter<"History"> | string
    productId?: UuidNullableFilter<"History"> | string | null
    kind?: EnumHistoryKindFilter<"History"> | $Enums.HistoryKind
    status?: EnumHistoryStatusFilter<"History"> | $Enums.HistoryStatus
    amount?: DecimalFilter<"History"> | Decimal | DecimalJsLike | number | string
    quantity?: DecimalNullableFilter<"History"> | Decimal | DecimalJsLike | number | string | null
    externalRef?: StringNullableFilter<"History"> | string | null
    memo?: StringNullableFilter<"History"> | string | null
    requestedAt?: DateTimeFilter<"History"> | Date | string
    processedAt?: DateTimeNullableFilter<"History"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    product?: XOR<ProductNullableScalarRelationFilter, ProductWhereInput> | null
  }, "id">

  export type HistoryOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrderInput | SortOrder
    kind?: SortOrder
    status?: SortOrder
    amount?: SortOrder
    quantity?: SortOrderInput | SortOrder
    externalRef?: SortOrderInput | SortOrder
    memo?: SortOrderInput | SortOrder
    requestedAt?: SortOrder
    processedAt?: SortOrderInput | SortOrder
    _count?: HistoryCountOrderByAggregateInput
    _avg?: HistoryAvgOrderByAggregateInput
    _max?: HistoryMaxOrderByAggregateInput
    _min?: HistoryMinOrderByAggregateInput
    _sum?: HistorySumOrderByAggregateInput
  }

  export type HistoryScalarWhereWithAggregatesInput = {
    AND?: HistoryScalarWhereWithAggregatesInput | HistoryScalarWhereWithAggregatesInput[]
    OR?: HistoryScalarWhereWithAggregatesInput[]
    NOT?: HistoryScalarWhereWithAggregatesInput | HistoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"History"> | string
    createdAt?: DateTimeWithAggregatesFilter<"History"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"History"> | Date | string
    userId?: UuidWithAggregatesFilter<"History"> | string
    productId?: UuidNullableWithAggregatesFilter<"History"> | string | null
    kind?: EnumHistoryKindWithAggregatesFilter<"History"> | $Enums.HistoryKind
    status?: EnumHistoryStatusWithAggregatesFilter<"History"> | $Enums.HistoryStatus
    amount?: DecimalWithAggregatesFilter<"History"> | Decimal | DecimalJsLike | number | string
    quantity?: DecimalNullableWithAggregatesFilter<"History"> | Decimal | DecimalJsLike | number | string | null
    externalRef?: StringNullableWithAggregatesFilter<"History"> | string | null
    memo?: StringNullableWithAggregatesFilter<"History"> | string | null
    requestedAt?: DateTimeWithAggregatesFilter<"History"> | Date | string
    processedAt?: DateTimeNullableWithAggregatesFilter<"History"> | Date | string | null
  }

  export type InquiryWhereInput = {
    AND?: InquiryWhereInput | InquiryWhereInput[]
    OR?: InquiryWhereInput[]
    NOT?: InquiryWhereInput | InquiryWhereInput[]
    id?: UuidFilter<"Inquiry"> | string
    createdAt?: DateTimeFilter<"Inquiry"> | Date | string
    updatedAt?: DateTimeFilter<"Inquiry"> | Date | string
    userId?: UuidNullableFilter<"Inquiry"> | string | null
    type?: EnumInquiryTypeFilter<"Inquiry"> | $Enums.InquiryType
    status?: EnumInquiryStatusFilter<"Inquiry"> | $Enums.InquiryStatus
    authorName?: StringFilter<"Inquiry"> | string
    phone?: StringFilter<"Inquiry"> | string
    title?: StringFilter<"Inquiry"> | string
    body?: StringFilter<"Inquiry"> | string
    assigneeId?: UuidNullableFilter<"Inquiry"> | string | null
    attachments?: InquiryAttachmentListRelationFilter
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type InquiryOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrderInput | SortOrder
    type?: SortOrder
    status?: SortOrder
    authorName?: SortOrder
    phone?: SortOrder
    title?: SortOrder
    body?: SortOrder
    assigneeId?: SortOrderInput | SortOrder
    attachments?: InquiryAttachmentOrderByRelationAggregateInput
    user?: UserOrderByWithRelationInput
  }

  export type InquiryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InquiryWhereInput | InquiryWhereInput[]
    OR?: InquiryWhereInput[]
    NOT?: InquiryWhereInput | InquiryWhereInput[]
    createdAt?: DateTimeFilter<"Inquiry"> | Date | string
    updatedAt?: DateTimeFilter<"Inquiry"> | Date | string
    userId?: UuidNullableFilter<"Inquiry"> | string | null
    type?: EnumInquiryTypeFilter<"Inquiry"> | $Enums.InquiryType
    status?: EnumInquiryStatusFilter<"Inquiry"> | $Enums.InquiryStatus
    authorName?: StringFilter<"Inquiry"> | string
    phone?: StringFilter<"Inquiry"> | string
    title?: StringFilter<"Inquiry"> | string
    body?: StringFilter<"Inquiry"> | string
    assigneeId?: UuidNullableFilter<"Inquiry"> | string | null
    attachments?: InquiryAttachmentListRelationFilter
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id">

  export type InquiryOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrderInput | SortOrder
    type?: SortOrder
    status?: SortOrder
    authorName?: SortOrder
    phone?: SortOrder
    title?: SortOrder
    body?: SortOrder
    assigneeId?: SortOrderInput | SortOrder
    _count?: InquiryCountOrderByAggregateInput
    _max?: InquiryMaxOrderByAggregateInput
    _min?: InquiryMinOrderByAggregateInput
  }

  export type InquiryScalarWhereWithAggregatesInput = {
    AND?: InquiryScalarWhereWithAggregatesInput | InquiryScalarWhereWithAggregatesInput[]
    OR?: InquiryScalarWhereWithAggregatesInput[]
    NOT?: InquiryScalarWhereWithAggregatesInput | InquiryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Inquiry"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Inquiry"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Inquiry"> | Date | string
    userId?: UuidNullableWithAggregatesFilter<"Inquiry"> | string | null
    type?: EnumInquiryTypeWithAggregatesFilter<"Inquiry"> | $Enums.InquiryType
    status?: EnumInquiryStatusWithAggregatesFilter<"Inquiry"> | $Enums.InquiryStatus
    authorName?: StringWithAggregatesFilter<"Inquiry"> | string
    phone?: StringWithAggregatesFilter<"Inquiry"> | string
    title?: StringWithAggregatesFilter<"Inquiry"> | string
    body?: StringWithAggregatesFilter<"Inquiry"> | string
    assigneeId?: UuidNullableWithAggregatesFilter<"Inquiry"> | string | null
  }

  export type InquiryAttachmentWhereInput = {
    AND?: InquiryAttachmentWhereInput | InquiryAttachmentWhereInput[]
    OR?: InquiryAttachmentWhereInput[]
    NOT?: InquiryAttachmentWhereInput | InquiryAttachmentWhereInput[]
    id?: UuidFilter<"InquiryAttachment"> | string
    inquiryId?: UuidFilter<"InquiryAttachment"> | string
    fileName?: StringFilter<"InquiryAttachment"> | string
    fileUrl?: StringFilter<"InquiryAttachment"> | string
    fileSize?: IntNullableFilter<"InquiryAttachment"> | number | null
    mimeType?: StringNullableFilter<"InquiryAttachment"> | string | null
    inquiry?: XOR<InquiryScalarRelationFilter, InquiryWhereInput>
  }

  export type InquiryAttachmentOrderByWithRelationInput = {
    id?: SortOrder
    inquiryId?: SortOrder
    fileName?: SortOrder
    fileUrl?: SortOrder
    fileSize?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    inquiry?: InquiryOrderByWithRelationInput
  }

  export type InquiryAttachmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InquiryAttachmentWhereInput | InquiryAttachmentWhereInput[]
    OR?: InquiryAttachmentWhereInput[]
    NOT?: InquiryAttachmentWhereInput | InquiryAttachmentWhereInput[]
    inquiryId?: UuidFilter<"InquiryAttachment"> | string
    fileName?: StringFilter<"InquiryAttachment"> | string
    fileUrl?: StringFilter<"InquiryAttachment"> | string
    fileSize?: IntNullableFilter<"InquiryAttachment"> | number | null
    mimeType?: StringNullableFilter<"InquiryAttachment"> | string | null
    inquiry?: XOR<InquiryScalarRelationFilter, InquiryWhereInput>
  }, "id">

  export type InquiryAttachmentOrderByWithAggregationInput = {
    id?: SortOrder
    inquiryId?: SortOrder
    fileName?: SortOrder
    fileUrl?: SortOrder
    fileSize?: SortOrderInput | SortOrder
    mimeType?: SortOrderInput | SortOrder
    _count?: InquiryAttachmentCountOrderByAggregateInput
    _avg?: InquiryAttachmentAvgOrderByAggregateInput
    _max?: InquiryAttachmentMaxOrderByAggregateInput
    _min?: InquiryAttachmentMinOrderByAggregateInput
    _sum?: InquiryAttachmentSumOrderByAggregateInput
  }

  export type InquiryAttachmentScalarWhereWithAggregatesInput = {
    AND?: InquiryAttachmentScalarWhereWithAggregatesInput | InquiryAttachmentScalarWhereWithAggregatesInput[]
    OR?: InquiryAttachmentScalarWhereWithAggregatesInput[]
    NOT?: InquiryAttachmentScalarWhereWithAggregatesInput | InquiryAttachmentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"InquiryAttachment"> | string
    inquiryId?: UuidWithAggregatesFilter<"InquiryAttachment"> | string
    fileName?: StringWithAggregatesFilter<"InquiryAttachment"> | string
    fileUrl?: StringWithAggregatesFilter<"InquiryAttachment"> | string
    fileSize?: IntNullableWithAggregatesFilter<"InquiryAttachment"> | number | null
    mimeType?: StringNullableWithAggregatesFilter<"InquiryAttachment"> | string | null
  }

  export type MarketingConsentWhereInput = {
    AND?: MarketingConsentWhereInput | MarketingConsentWhereInput[]
    OR?: MarketingConsentWhereInput[]
    NOT?: MarketingConsentWhereInput | MarketingConsentWhereInput[]
    id?: UuidFilter<"MarketingConsent"> | string
    createdAt?: DateTimeFilter<"MarketingConsent"> | Date | string
    userId?: UuidFilter<"MarketingConsent"> | string
    policyVersion?: StringFilter<"MarketingConsent"> | string
    consented?: BoolFilter<"MarketingConsent"> | boolean
    consentedAt?: DateTimeFilter<"MarketingConsent"> | Date | string
    ipAddress?: StringNullableFilter<"MarketingConsent"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type MarketingConsentOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    userId?: SortOrder
    policyVersion?: SortOrder
    consented?: SortOrder
    consentedAt?: SortOrder
    ipAddress?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type MarketingConsentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MarketingConsentWhereInput | MarketingConsentWhereInput[]
    OR?: MarketingConsentWhereInput[]
    NOT?: MarketingConsentWhereInput | MarketingConsentWhereInput[]
    createdAt?: DateTimeFilter<"MarketingConsent"> | Date | string
    userId?: UuidFilter<"MarketingConsent"> | string
    policyVersion?: StringFilter<"MarketingConsent"> | string
    consented?: BoolFilter<"MarketingConsent"> | boolean
    consentedAt?: DateTimeFilter<"MarketingConsent"> | Date | string
    ipAddress?: StringNullableFilter<"MarketingConsent"> | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type MarketingConsentOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    userId?: SortOrder
    policyVersion?: SortOrder
    consented?: SortOrder
    consentedAt?: SortOrder
    ipAddress?: SortOrderInput | SortOrder
    _count?: MarketingConsentCountOrderByAggregateInput
    _max?: MarketingConsentMaxOrderByAggregateInput
    _min?: MarketingConsentMinOrderByAggregateInput
  }

  export type MarketingConsentScalarWhereWithAggregatesInput = {
    AND?: MarketingConsentScalarWhereWithAggregatesInput | MarketingConsentScalarWhereWithAggregatesInput[]
    OR?: MarketingConsentScalarWhereWithAggregatesInput[]
    NOT?: MarketingConsentScalarWhereWithAggregatesInput | MarketingConsentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"MarketingConsent"> | string
    createdAt?: DateTimeWithAggregatesFilter<"MarketingConsent"> | Date | string
    userId?: UuidWithAggregatesFilter<"MarketingConsent"> | string
    policyVersion?: StringWithAggregatesFilter<"MarketingConsent"> | string
    consented?: BoolWithAggregatesFilter<"MarketingConsent"> | boolean
    consentedAt?: DateTimeWithAggregatesFilter<"MarketingConsent"> | Date | string
    ipAddress?: StringNullableWithAggregatesFilter<"MarketingConsent"> | string | null
  }

  export type ProductWhereInput = {
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    id?: UuidFilter<"Product"> | string
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    name?: StringFilter<"Product"> | string
    description?: StringFilter<"Product"> | string
    isActive?: BoolFilter<"Product"> | boolean
    displayOrder?: IntFilter<"Product"> | number
    totalBalance?: DecimalNullableFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    roi?: DecimalNullableFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyListRelationFilter
    positions?: UserPositionListRelationFilter
    histories?: HistoryListRelationFilter
  }

  export type ProductOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    displayOrder?: SortOrder
    totalBalance?: SortOrderInput | SortOrder
    roi?: SortOrderInput | SortOrder
    metrics?: ProductMetricDailyOrderByRelationAggregateInput
    positions?: UserPositionOrderByRelationAggregateInput
    histories?: HistoryOrderByRelationAggregateInput
  }

  export type ProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: ProductWhereInput | ProductWhereInput[]
    OR?: ProductWhereInput[]
    NOT?: ProductWhereInput | ProductWhereInput[]
    createdAt?: DateTimeFilter<"Product"> | Date | string
    updatedAt?: DateTimeFilter<"Product"> | Date | string
    description?: StringFilter<"Product"> | string
    isActive?: BoolFilter<"Product"> | boolean
    displayOrder?: IntFilter<"Product"> | number
    totalBalance?: DecimalNullableFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    roi?: DecimalNullableFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyListRelationFilter
    positions?: UserPositionListRelationFilter
    histories?: HistoryListRelationFilter
  }, "id" | "name">

  export type ProductOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    displayOrder?: SortOrder
    totalBalance?: SortOrderInput | SortOrder
    roi?: SortOrderInput | SortOrder
    _count?: ProductCountOrderByAggregateInput
    _avg?: ProductAvgOrderByAggregateInput
    _max?: ProductMaxOrderByAggregateInput
    _min?: ProductMinOrderByAggregateInput
    _sum?: ProductSumOrderByAggregateInput
  }

  export type ProductScalarWhereWithAggregatesInput = {
    AND?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    OR?: ProductScalarWhereWithAggregatesInput[]
    NOT?: ProductScalarWhereWithAggregatesInput | ProductScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Product"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Product"> | Date | string
    name?: StringWithAggregatesFilter<"Product"> | string
    description?: StringWithAggregatesFilter<"Product"> | string
    isActive?: BoolWithAggregatesFilter<"Product"> | boolean
    displayOrder?: IntWithAggregatesFilter<"Product"> | number
    totalBalance?: DecimalNullableWithAggregatesFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
    roi?: DecimalNullableWithAggregatesFilter<"Product"> | Decimal | DecimalJsLike | number | string | null
  }

  export type ProductMetricDailyWhereInput = {
    AND?: ProductMetricDailyWhereInput | ProductMetricDailyWhereInput[]
    OR?: ProductMetricDailyWhereInput[]
    NOT?: ProductMetricDailyWhereInput | ProductMetricDailyWhereInput[]
    id?: UuidFilter<"ProductMetricDaily"> | string
    productId?: UuidFilter<"ProductMetricDaily"> | string
    date?: DateTimeFilter<"ProductMetricDaily"> | Date | string
    totalBalance?: DecimalFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
    roi?: DecimalFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type ProductMetricDailyOrderByWithRelationInput = {
    id?: SortOrder
    productId?: SortOrder
    date?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
    product?: ProductOrderByWithRelationInput
  }

  export type ProductMetricDailyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    productId_date?: ProductMetricDailyProductIdDateCompoundUniqueInput
    AND?: ProductMetricDailyWhereInput | ProductMetricDailyWhereInput[]
    OR?: ProductMetricDailyWhereInput[]
    NOT?: ProductMetricDailyWhereInput | ProductMetricDailyWhereInput[]
    productId?: UuidFilter<"ProductMetricDaily"> | string
    date?: DateTimeFilter<"ProductMetricDaily"> | Date | string
    totalBalance?: DecimalFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
    roi?: DecimalFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id" | "productId_date">

  export type ProductMetricDailyOrderByWithAggregationInput = {
    id?: SortOrder
    productId?: SortOrder
    date?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
    _count?: ProductMetricDailyCountOrderByAggregateInput
    _avg?: ProductMetricDailyAvgOrderByAggregateInput
    _max?: ProductMetricDailyMaxOrderByAggregateInput
    _min?: ProductMetricDailyMinOrderByAggregateInput
    _sum?: ProductMetricDailySumOrderByAggregateInput
  }

  export type ProductMetricDailyScalarWhereWithAggregatesInput = {
    AND?: ProductMetricDailyScalarWhereWithAggregatesInput | ProductMetricDailyScalarWhereWithAggregatesInput[]
    OR?: ProductMetricDailyScalarWhereWithAggregatesInput[]
    NOT?: ProductMetricDailyScalarWhereWithAggregatesInput | ProductMetricDailyScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProductMetricDaily"> | string
    productId?: UuidWithAggregatesFilter<"ProductMetricDaily"> | string
    date?: DateTimeWithAggregatesFilter<"ProductMetricDaily"> | Date | string
    totalBalance?: DecimalWithAggregatesFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
    roi?: DecimalWithAggregatesFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
  }

  export type SupportInquiryWhereInput = {
    AND?: SupportInquiryWhereInput | SupportInquiryWhereInput[]
    OR?: SupportInquiryWhereInput[]
    NOT?: SupportInquiryWhereInput | SupportInquiryWhereInput[]
    id?: UuidFilter<"SupportInquiry"> | string
    createdAt?: DateTimeFilter<"SupportInquiry"> | Date | string
    updatedAt?: DateTimeFilter<"SupportInquiry"> | Date | string
    userId?: UuidFilter<"SupportInquiry"> | string
    type?: EnumInquiryTypeFilter<"SupportInquiry"> | $Enums.InquiryType
    phone?: StringFilter<"SupportInquiry"> | string
    email?: StringFilter<"SupportInquiry"> | string
    writer?: StringFilter<"SupportInquiry"> | string
    title?: StringFilter<"SupportInquiry"> | string
    content?: StringFilter<"SupportInquiry"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    files?: SupportFileListRelationFilter
  }

  export type SupportInquiryOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    writer?: SortOrder
    title?: SortOrder
    content?: SortOrder
    user?: UserOrderByWithRelationInput
    files?: SupportFileOrderByRelationAggregateInput
  }

  export type SupportInquiryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SupportInquiryWhereInput | SupportInquiryWhereInput[]
    OR?: SupportInquiryWhereInput[]
    NOT?: SupportInquiryWhereInput | SupportInquiryWhereInput[]
    createdAt?: DateTimeFilter<"SupportInquiry"> | Date | string
    updatedAt?: DateTimeFilter<"SupportInquiry"> | Date | string
    userId?: UuidFilter<"SupportInquiry"> | string
    type?: EnumInquiryTypeFilter<"SupportInquiry"> | $Enums.InquiryType
    phone?: StringFilter<"SupportInquiry"> | string
    email?: StringFilter<"SupportInquiry"> | string
    writer?: StringFilter<"SupportInquiry"> | string
    title?: StringFilter<"SupportInquiry"> | string
    content?: StringFilter<"SupportInquiry"> | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    files?: SupportFileListRelationFilter
  }, "id">

  export type SupportInquiryOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    writer?: SortOrder
    title?: SortOrder
    content?: SortOrder
    _count?: SupportInquiryCountOrderByAggregateInput
    _max?: SupportInquiryMaxOrderByAggregateInput
    _min?: SupportInquiryMinOrderByAggregateInput
  }

  export type SupportInquiryScalarWhereWithAggregatesInput = {
    AND?: SupportInquiryScalarWhereWithAggregatesInput | SupportInquiryScalarWhereWithAggregatesInput[]
    OR?: SupportInquiryScalarWhereWithAggregatesInput[]
    NOT?: SupportInquiryScalarWhereWithAggregatesInput | SupportInquiryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"SupportInquiry"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SupportInquiry"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SupportInquiry"> | Date | string
    userId?: UuidWithAggregatesFilter<"SupportInquiry"> | string
    type?: EnumInquiryTypeWithAggregatesFilter<"SupportInquiry"> | $Enums.InquiryType
    phone?: StringWithAggregatesFilter<"SupportInquiry"> | string
    email?: StringWithAggregatesFilter<"SupportInquiry"> | string
    writer?: StringWithAggregatesFilter<"SupportInquiry"> | string
    title?: StringWithAggregatesFilter<"SupportInquiry"> | string
    content?: StringWithAggregatesFilter<"SupportInquiry"> | string
  }

  export type SupportFileWhereInput = {
    AND?: SupportFileWhereInput | SupportFileWhereInput[]
    OR?: SupportFileWhereInput[]
    NOT?: SupportFileWhereInput | SupportFileWhereInput[]
    id?: UuidFilter<"SupportFile"> | string
    createdAt?: DateTimeFilter<"SupportFile"> | Date | string
    inquiryId?: UuidFilter<"SupportFile"> | string
    path?: StringFilter<"SupportFile"> | string
    name?: StringFilter<"SupportFile"> | string
    mime?: StringFilter<"SupportFile"> | string
    size?: IntFilter<"SupportFile"> | number
    inquiry?: XOR<SupportInquiryScalarRelationFilter, SupportInquiryWhereInput>
  }

  export type SupportFileOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    inquiryId?: SortOrder
    path?: SortOrder
    name?: SortOrder
    mime?: SortOrder
    size?: SortOrder
    inquiry?: SupportInquiryOrderByWithRelationInput
  }

  export type SupportFileWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SupportFileWhereInput | SupportFileWhereInput[]
    OR?: SupportFileWhereInput[]
    NOT?: SupportFileWhereInput | SupportFileWhereInput[]
    createdAt?: DateTimeFilter<"SupportFile"> | Date | string
    inquiryId?: UuidFilter<"SupportFile"> | string
    path?: StringFilter<"SupportFile"> | string
    name?: StringFilter<"SupportFile"> | string
    mime?: StringFilter<"SupportFile"> | string
    size?: IntFilter<"SupportFile"> | number
    inquiry?: XOR<SupportInquiryScalarRelationFilter, SupportInquiryWhereInput>
  }, "id">

  export type SupportFileOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    inquiryId?: SortOrder
    path?: SortOrder
    name?: SortOrder
    mime?: SortOrder
    size?: SortOrder
    _count?: SupportFileCountOrderByAggregateInput
    _avg?: SupportFileAvgOrderByAggregateInput
    _max?: SupportFileMaxOrderByAggregateInput
    _min?: SupportFileMinOrderByAggregateInput
    _sum?: SupportFileSumOrderByAggregateInput
  }

  export type SupportFileScalarWhereWithAggregatesInput = {
    AND?: SupportFileScalarWhereWithAggregatesInput | SupportFileScalarWhereWithAggregatesInput[]
    OR?: SupportFileScalarWhereWithAggregatesInput[]
    NOT?: SupportFileScalarWhereWithAggregatesInput | SupportFileScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"SupportFile"> | string
    createdAt?: DateTimeWithAggregatesFilter<"SupportFile"> | Date | string
    inquiryId?: UuidWithAggregatesFilter<"SupportFile"> | string
    path?: StringWithAggregatesFilter<"SupportFile"> | string
    name?: StringWithAggregatesFilter<"SupportFile"> | string
    mime?: StringWithAggregatesFilter<"SupportFile"> | string
    size?: IntWithAggregatesFilter<"SupportFile"> | number
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: UuidFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    email?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    phone?: StringFilter<"User"> | string
    marketingOptIn?: BoolFilter<"User"> | boolean
    emailVerifiedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    phoneVerifiedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    referralCode?: StringFilter<"User"> | string
    referrerId?: UuidNullableFilter<"User"> | string | null
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    referrer?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    referees?: UserListRelationFilter
    bankAccounts?: BankAccountListRelationFilter
    positions?: UserPositionListRelationFilter
    histories?: HistoryListRelationFilter
    inquiries?: InquiryListRelationFilter
    marketingConsents?: MarketingConsentListRelationFilter
    SupportInquiry?: SupportInquiryListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    email?: SortOrder
    role?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    marketingOptIn?: SortOrder
    emailVerifiedAt?: SortOrderInput | SortOrder
    phoneVerifiedAt?: SortOrderInput | SortOrder
    referralCode?: SortOrder
    referrerId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    referrer?: UserOrderByWithRelationInput
    referees?: UserOrderByRelationAggregateInput
    bankAccounts?: BankAccountOrderByRelationAggregateInput
    positions?: UserPositionOrderByRelationAggregateInput
    histories?: HistoryOrderByRelationAggregateInput
    inquiries?: InquiryOrderByRelationAggregateInput
    marketingConsents?: MarketingConsentOrderByRelationAggregateInput
    SupportInquiry?: SupportInquiryOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    phone?: string
    referralCode?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    role?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    marketingOptIn?: BoolFilter<"User"> | boolean
    emailVerifiedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    phoneVerifiedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    referrerId?: UuidNullableFilter<"User"> | string | null
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    referrer?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    referees?: UserListRelationFilter
    bankAccounts?: BankAccountListRelationFilter
    positions?: UserPositionListRelationFilter
    histories?: HistoryListRelationFilter
    inquiries?: InquiryListRelationFilter
    marketingConsents?: MarketingConsentListRelationFilter
    SupportInquiry?: SupportInquiryListRelationFilter
  }, "id" | "email" | "phone" | "referralCode">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    email?: SortOrder
    role?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    marketingOptIn?: SortOrder
    emailVerifiedAt?: SortOrderInput | SortOrder
    phoneVerifiedAt?: SortOrderInput | SortOrder
    referralCode?: SortOrder
    referrerId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    email?: StringWithAggregatesFilter<"User"> | string
    role?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    phone?: StringWithAggregatesFilter<"User"> | string
    marketingOptIn?: BoolWithAggregatesFilter<"User"> | boolean
    emailVerifiedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    phoneVerifiedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    referralCode?: StringWithAggregatesFilter<"User"> | string
    referrerId?: UuidNullableWithAggregatesFilter<"User"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type UserPositionWhereInput = {
    AND?: UserPositionWhereInput | UserPositionWhereInput[]
    OR?: UserPositionWhereInput[]
    NOT?: UserPositionWhereInput | UserPositionWhereInput[]
    id?: UuidFilter<"UserPosition"> | string
    createdAt?: DateTimeFilter<"UserPosition"> | Date | string
    updatedAt?: DateTimeFilter<"UserPosition"> | Date | string
    userId?: UuidFilter<"UserPosition"> | string
    productId?: UuidFilter<"UserPosition"> | string
    quantity?: DecimalFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }

  export type UserPositionOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    user?: UserOrderByWithRelationInput
    product?: ProductOrderByWithRelationInput
  }

  export type UserPositionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_productId?: UserPositionUserIdProductIdCompoundUniqueInput
    AND?: UserPositionWhereInput | UserPositionWhereInput[]
    OR?: UserPositionWhereInput[]
    NOT?: UserPositionWhereInput | UserPositionWhereInput[]
    createdAt?: DateTimeFilter<"UserPosition"> | Date | string
    updatedAt?: DateTimeFilter<"UserPosition"> | Date | string
    userId?: UuidFilter<"UserPosition"> | string
    productId?: UuidFilter<"UserPosition"> | string
    quantity?: DecimalFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    product?: XOR<ProductScalarRelationFilter, ProductWhereInput>
  }, "id" | "userId_productId">

  export type UserPositionOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    _count?: UserPositionCountOrderByAggregateInput
    _avg?: UserPositionAvgOrderByAggregateInput
    _max?: UserPositionMaxOrderByAggregateInput
    _min?: UserPositionMinOrderByAggregateInput
    _sum?: UserPositionSumOrderByAggregateInput
  }

  export type UserPositionScalarWhereWithAggregatesInput = {
    AND?: UserPositionScalarWhereWithAggregatesInput | UserPositionScalarWhereWithAggregatesInput[]
    OR?: UserPositionScalarWhereWithAggregatesInput[]
    NOT?: UserPositionScalarWhereWithAggregatesInput | UserPositionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"UserPosition"> | string
    createdAt?: DateTimeWithAggregatesFilter<"UserPosition"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"UserPosition"> | Date | string
    userId?: UuidWithAggregatesFilter<"UserPosition"> | string
    productId?: UuidWithAggregatesFilter<"UserPosition"> | string
    quantity?: DecimalWithAggregatesFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalWithAggregatesFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
  }

  export type BankAccountCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault?: boolean
    verifiedAt?: Date | string | null
    user: UserCreateNestedOneWithoutBankAccountsInput
  }

  export type BankAccountUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault?: boolean
    verifiedAt?: Date | string | null
  }

  export type BankAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutBankAccountsNestedInput
  }

  export type BankAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BankAccountCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault?: boolean
    verifiedAt?: Date | string | null
  }

  export type BankAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BankAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type HistoryCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
    user: UserCreateNestedOneWithoutHistoriesInput
    product?: ProductCreateNestedOneWithoutHistoriesInput
  }

  export type HistoryUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    productId?: string | null
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type HistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutHistoriesNestedInput
    product?: ProductUpdateOneWithoutHistoriesNestedInput
  }

  export type HistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    productId?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type HistoryCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    productId?: string | null
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type HistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type HistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    productId?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type InquiryCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
    attachments?: InquiryAttachmentCreateNestedManyWithoutInquiryInput
    user?: UserCreateNestedOneWithoutInquiriesInput
  }

  export type InquiryUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
    attachments?: InquiryAttachmentUncheckedCreateNestedManyWithoutInquiryInput
  }

  export type InquiryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    attachments?: InquiryAttachmentUpdateManyWithoutInquiryNestedInput
    user?: UserUpdateOneWithoutInquiriesNestedInput
  }

  export type InquiryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    attachments?: InquiryAttachmentUncheckedUpdateManyWithoutInquiryNestedInput
  }

  export type InquiryCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
  }

  export type InquiryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquiryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquiryAttachmentCreateInput = {
    id?: string
    fileName: string
    fileUrl: string
    fileSize?: number | null
    mimeType?: string | null
    inquiry: InquiryCreateNestedOneWithoutAttachmentsInput
  }

  export type InquiryAttachmentUncheckedCreateInput = {
    id?: string
    inquiryId: string
    fileName: string
    fileUrl: string
    fileSize?: number | null
    mimeType?: string | null
  }

  export type InquiryAttachmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
    inquiry?: InquiryUpdateOneRequiredWithoutAttachmentsNestedInput
  }

  export type InquiryAttachmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    inquiryId?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquiryAttachmentCreateManyInput = {
    id?: string
    inquiryId: string
    fileName: string
    fileUrl: string
    fileSize?: number | null
    mimeType?: string | null
  }

  export type InquiryAttachmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquiryAttachmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    inquiryId?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MarketingConsentCreateInput = {
    id?: string
    createdAt?: Date | string
    policyVersion: string
    consented: boolean
    consentedAt?: Date | string
    ipAddress?: string | null
    user: UserCreateNestedOneWithoutMarketingConsentsInput
  }

  export type MarketingConsentUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    userId: string
    policyVersion: string
    consented: boolean
    consentedAt?: Date | string
    ipAddress?: string | null
  }

  export type MarketingConsentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneRequiredWithoutMarketingConsentsNestedInput
  }

  export type MarketingConsentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MarketingConsentCreateManyInput = {
    id?: string
    createdAt?: Date | string
    userId: string
    policyVersion: string
    consented: boolean
    consentedAt?: Date | string
    ipAddress?: string | null
  }

  export type MarketingConsentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MarketingConsentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyCreateNestedManyWithoutProductInput
    positions?: UserPositionCreateNestedManyWithoutProductInput
    histories?: HistoryCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUncheckedCreateNestedManyWithoutProductInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutProductInput
    histories?: HistoryUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUpdateManyWithoutProductNestedInput
    positions?: UserPositionUpdateManyWithoutProductNestedInput
    histories?: HistoryUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUncheckedUpdateManyWithoutProductNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutProductNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutProductNestedInput
  }

  export type ProductCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
  }

  export type ProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type ProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type ProductMetricDailyCreateInput = {
    id?: string
    date: Date | string
    totalBalance: Decimal | DecimalJsLike | number | string
    roi: Decimal | DecimalJsLike | number | string
    product: ProductCreateNestedOneWithoutMetricsInput
  }

  export type ProductMetricDailyUncheckedCreateInput = {
    id?: string
    productId: string
    date: Date | string
    totalBalance: Decimal | DecimalJsLike | number | string
    roi: Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    product?: ProductUpdateOneRequiredWithoutMetricsNestedInput
  }

  export type ProductMetricDailyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyCreateManyInput = {
    id?: string
    productId: string
    date: Date | string
    totalBalance: Decimal | DecimalJsLike | number | string
    roi: Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type SupportInquiryCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
    user: UserCreateNestedOneWithoutSupportInquiryInput
    files?: SupportFileCreateNestedManyWithoutInquiryInput
  }

  export type SupportInquiryUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
    files?: SupportFileUncheckedCreateNestedManyWithoutInquiryInput
  }

  export type SupportInquiryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    user?: UserUpdateOneRequiredWithoutSupportInquiryNestedInput
    files?: SupportFileUpdateManyWithoutInquiryNestedInput
  }

  export type SupportInquiryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    files?: SupportFileUncheckedUpdateManyWithoutInquiryNestedInput
  }

  export type SupportInquiryCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
  }

  export type SupportInquiryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type SupportInquiryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type SupportFileCreateInput = {
    id?: string
    createdAt?: Date | string
    path: string
    name: string
    mime: string
    size: number
    inquiry: SupportInquiryCreateNestedOneWithoutFilesInput
  }

  export type SupportFileUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    inquiryId: string
    path: string
    name: string
    mime: string
    size: number
  }

  export type SupportFileUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
    inquiry?: SupportInquiryUpdateOneRequiredWithoutFilesNestedInput
  }

  export type SupportFileUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inquiryId?: StringFieldUpdateOperationsInput | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
  }

  export type SupportFileCreateManyInput = {
    id?: string
    createdAt?: Date | string
    inquiryId: string
    path: string
    name: string
    mime: string
    size: number
  }

  export type SupportFileUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
  }

  export type SupportFileUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    inquiryId?: StringFieldUpdateOperationsInput | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
  }

  export type UserCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserPositionCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
    user: UserCreateNestedOneWithoutPositionsInput
    product: ProductCreateNestedOneWithoutPositionsInput
  }

  export type UserPositionUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    productId: string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    user?: UserUpdateOneRequiredWithoutPositionsNestedInput
    product?: ProductUpdateOneRequiredWithoutPositionsNestedInput
  }

  export type UserPositionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type UserPositionCreateManyInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    productId: string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type BankAccountUserIdAccountNumberCompoundUniqueInput = {
    userId: string
    accountNumber: string
  }

  export type BankAccountCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    bankName?: SortOrder
    accountNumber?: SortOrder
    holderName?: SortOrder
    isDefault?: SortOrder
    verifiedAt?: SortOrder
  }

  export type BankAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    bankName?: SortOrder
    accountNumber?: SortOrder
    holderName?: SortOrder
    isDefault?: SortOrder
    verifiedAt?: SortOrder
  }

  export type BankAccountMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    bankName?: SortOrder
    accountNumber?: SortOrder
    holderName?: SortOrder
    isDefault?: SortOrder
    verifiedAt?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type EnumHistoryKindFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryKind | EnumHistoryKindFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryKindFilter<$PrismaModel> | $Enums.HistoryKind
  }

  export type EnumHistoryStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryStatus | EnumHistoryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryStatusFilter<$PrismaModel> | $Enums.HistoryStatus
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type ProductNullableScalarRelationFilter = {
    is?: ProductWhereInput | null
    isNot?: ProductWhereInput | null
  }

  export type HistoryCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    amount?: SortOrder
    quantity?: SortOrder
    externalRef?: SortOrder
    memo?: SortOrder
    requestedAt?: SortOrder
    processedAt?: SortOrder
  }

  export type HistoryAvgOrderByAggregateInput = {
    amount?: SortOrder
    quantity?: SortOrder
  }

  export type HistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    amount?: SortOrder
    quantity?: SortOrder
    externalRef?: SortOrder
    memo?: SortOrder
    requestedAt?: SortOrder
    processedAt?: SortOrder
  }

  export type HistoryMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    kind?: SortOrder
    status?: SortOrder
    amount?: SortOrder
    quantity?: SortOrder
    externalRef?: SortOrder
    memo?: SortOrder
    requestedAt?: SortOrder
    processedAt?: SortOrder
  }

  export type HistorySumOrderByAggregateInput = {
    amount?: SortOrder
    quantity?: SortOrder
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumHistoryKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryKind | EnumHistoryKindFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryKindWithAggregatesFilter<$PrismaModel> | $Enums.HistoryKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHistoryKindFilter<$PrismaModel>
    _max?: NestedEnumHistoryKindFilter<$PrismaModel>
  }

  export type EnumHistoryStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryStatus | EnumHistoryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryStatusWithAggregatesFilter<$PrismaModel> | $Enums.HistoryStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHistoryStatusFilter<$PrismaModel>
    _max?: NestedEnumHistoryStatusFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumInquiryTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryType | EnumInquiryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryTypeFilter<$PrismaModel> | $Enums.InquiryType
  }

  export type EnumInquiryStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryStatus | EnumInquiryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryStatusFilter<$PrismaModel> | $Enums.InquiryStatus
  }

  export type InquiryAttachmentListRelationFilter = {
    every?: InquiryAttachmentWhereInput
    some?: InquiryAttachmentWhereInput
    none?: InquiryAttachmentWhereInput
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type InquiryAttachmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InquiryCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    authorName?: SortOrder
    phone?: SortOrder
    title?: SortOrder
    body?: SortOrder
    assigneeId?: SortOrder
  }

  export type InquiryMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    authorName?: SortOrder
    phone?: SortOrder
    title?: SortOrder
    body?: SortOrder
    assigneeId?: SortOrder
  }

  export type InquiryMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    status?: SortOrder
    authorName?: SortOrder
    phone?: SortOrder
    title?: SortOrder
    body?: SortOrder
    assigneeId?: SortOrder
  }

  export type EnumInquiryTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryType | EnumInquiryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryTypeWithAggregatesFilter<$PrismaModel> | $Enums.InquiryType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInquiryTypeFilter<$PrismaModel>
    _max?: NestedEnumInquiryTypeFilter<$PrismaModel>
  }

  export type EnumInquiryStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryStatus | EnumInquiryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryStatusWithAggregatesFilter<$PrismaModel> | $Enums.InquiryStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInquiryStatusFilter<$PrismaModel>
    _max?: NestedEnumInquiryStatusFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type InquiryScalarRelationFilter = {
    is?: InquiryWhereInput
    isNot?: InquiryWhereInput
  }

  export type InquiryAttachmentCountOrderByAggregateInput = {
    id?: SortOrder
    inquiryId?: SortOrder
    fileName?: SortOrder
    fileUrl?: SortOrder
    fileSize?: SortOrder
    mimeType?: SortOrder
  }

  export type InquiryAttachmentAvgOrderByAggregateInput = {
    fileSize?: SortOrder
  }

  export type InquiryAttachmentMaxOrderByAggregateInput = {
    id?: SortOrder
    inquiryId?: SortOrder
    fileName?: SortOrder
    fileUrl?: SortOrder
    fileSize?: SortOrder
    mimeType?: SortOrder
  }

  export type InquiryAttachmentMinOrderByAggregateInput = {
    id?: SortOrder
    inquiryId?: SortOrder
    fileName?: SortOrder
    fileUrl?: SortOrder
    fileSize?: SortOrder
    mimeType?: SortOrder
  }

  export type InquiryAttachmentSumOrderByAggregateInput = {
    fileSize?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type MarketingConsentCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    userId?: SortOrder
    policyVersion?: SortOrder
    consented?: SortOrder
    consentedAt?: SortOrder
    ipAddress?: SortOrder
  }

  export type MarketingConsentMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    userId?: SortOrder
    policyVersion?: SortOrder
    consented?: SortOrder
    consentedAt?: SortOrder
    ipAddress?: SortOrder
  }

  export type MarketingConsentMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    userId?: SortOrder
    policyVersion?: SortOrder
    consented?: SortOrder
    consentedAt?: SortOrder
    ipAddress?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type ProductMetricDailyListRelationFilter = {
    every?: ProductMetricDailyWhereInput
    some?: ProductMetricDailyWhereInput
    none?: ProductMetricDailyWhereInput
  }

  export type UserPositionListRelationFilter = {
    every?: UserPositionWhereInput
    some?: UserPositionWhereInput
    none?: UserPositionWhereInput
  }

  export type HistoryListRelationFilter = {
    every?: HistoryWhereInput
    some?: HistoryWhereInput
    none?: HistoryWhereInput
  }

  export type ProductMetricDailyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserPositionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    displayOrder?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductAvgOrderByAggregateInput = {
    displayOrder?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    displayOrder?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    displayOrder?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductSumOrderByAggregateInput = {
    displayOrder?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type ProductScalarRelationFilter = {
    is?: ProductWhereInput
    isNot?: ProductWhereInput
  }

  export type ProductMetricDailyProductIdDateCompoundUniqueInput = {
    productId: string
    date: Date | string
  }

  export type ProductMetricDailyCountOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    date?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductMetricDailyAvgOrderByAggregateInput = {
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductMetricDailyMaxOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    date?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductMetricDailyMinOrderByAggregateInput = {
    id?: SortOrder
    productId?: SortOrder
    date?: SortOrder
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type ProductMetricDailySumOrderByAggregateInput = {
    totalBalance?: SortOrder
    roi?: SortOrder
  }

  export type SupportFileListRelationFilter = {
    every?: SupportFileWhereInput
    some?: SupportFileWhereInput
    none?: SupportFileWhereInput
  }

  export type SupportFileOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SupportInquiryCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    writer?: SortOrder
    title?: SortOrder
    content?: SortOrder
  }

  export type SupportInquiryMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    writer?: SortOrder
    title?: SortOrder
    content?: SortOrder
  }

  export type SupportInquiryMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    type?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    writer?: SortOrder
    title?: SortOrder
    content?: SortOrder
  }

  export type SupportInquiryScalarRelationFilter = {
    is?: SupportInquiryWhereInput
    isNot?: SupportInquiryWhereInput
  }

  export type SupportFileCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    inquiryId?: SortOrder
    path?: SortOrder
    name?: SortOrder
    mime?: SortOrder
    size?: SortOrder
  }

  export type SupportFileAvgOrderByAggregateInput = {
    size?: SortOrder
  }

  export type SupportFileMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    inquiryId?: SortOrder
    path?: SortOrder
    name?: SortOrder
    mime?: SortOrder
    size?: SortOrder
  }

  export type SupportFileMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    inquiryId?: SortOrder
    path?: SortOrder
    name?: SortOrder
    mime?: SortOrder
    size?: SortOrder
  }

  export type SupportFileSumOrderByAggregateInput = {
    size?: SortOrder
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type BankAccountListRelationFilter = {
    every?: BankAccountWhereInput
    some?: BankAccountWhereInput
    none?: BankAccountWhereInput
  }

  export type InquiryListRelationFilter = {
    every?: InquiryWhereInput
    some?: InquiryWhereInput
    none?: InquiryWhereInput
  }

  export type MarketingConsentListRelationFilter = {
    every?: MarketingConsentWhereInput
    some?: MarketingConsentWhereInput
    none?: MarketingConsentWhereInput
  }

  export type SupportInquiryListRelationFilter = {
    every?: SupportInquiryWhereInput
    some?: SupportInquiryWhereInput
    none?: SupportInquiryWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BankAccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InquiryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MarketingConsentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SupportInquiryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    email?: SortOrder
    role?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    marketingOptIn?: SortOrder
    emailVerifiedAt?: SortOrder
    phoneVerifiedAt?: SortOrder
    referralCode?: SortOrder
    referrerId?: SortOrder
    deletedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    email?: SortOrder
    role?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    marketingOptIn?: SortOrder
    emailVerifiedAt?: SortOrder
    phoneVerifiedAt?: SortOrder
    referralCode?: SortOrder
    referrerId?: SortOrder
    deletedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    email?: SortOrder
    role?: SortOrder
    passwordHash?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    marketingOptIn?: SortOrder
    emailVerifiedAt?: SortOrder
    phoneVerifiedAt?: SortOrder
    referralCode?: SortOrder
    referrerId?: SortOrder
    deletedAt?: SortOrder
  }

  export type UserPositionUserIdProductIdCompoundUniqueInput = {
    userId: string
    productId: string
  }

  export type UserPositionCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type UserPositionAvgOrderByAggregateInput = {
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type UserPositionMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type UserPositionMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type UserPositionSumOrderByAggregateInput = {
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type UserCreateNestedOneWithoutBankAccountsInput = {
    create?: XOR<UserCreateWithoutBankAccountsInput, UserUncheckedCreateWithoutBankAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutBankAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutBankAccountsNestedInput = {
    create?: XOR<UserCreateWithoutBankAccountsInput, UserUncheckedCreateWithoutBankAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutBankAccountsInput
    upsert?: UserUpsertWithoutBankAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutBankAccountsInput, UserUpdateWithoutBankAccountsInput>, UserUncheckedUpdateWithoutBankAccountsInput>
  }

  export type UserCreateNestedOneWithoutHistoriesInput = {
    create?: XOR<UserCreateWithoutHistoriesInput, UserUncheckedCreateWithoutHistoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutHistoriesInput
    connect?: UserWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutHistoriesInput = {
    create?: XOR<ProductCreateWithoutHistoriesInput, ProductUncheckedCreateWithoutHistoriesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutHistoriesInput
    connect?: ProductWhereUniqueInput
  }

  export type EnumHistoryKindFieldUpdateOperationsInput = {
    set?: $Enums.HistoryKind
  }

  export type EnumHistoryStatusFieldUpdateOperationsInput = {
    set?: $Enums.HistoryStatus
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UserUpdateOneRequiredWithoutHistoriesNestedInput = {
    create?: XOR<UserCreateWithoutHistoriesInput, UserUncheckedCreateWithoutHistoriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutHistoriesInput
    upsert?: UserUpsertWithoutHistoriesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutHistoriesInput, UserUpdateWithoutHistoriesInput>, UserUncheckedUpdateWithoutHistoriesInput>
  }

  export type ProductUpdateOneWithoutHistoriesNestedInput = {
    create?: XOR<ProductCreateWithoutHistoriesInput, ProductUncheckedCreateWithoutHistoriesInput>
    connectOrCreate?: ProductCreateOrConnectWithoutHistoriesInput
    upsert?: ProductUpsertWithoutHistoriesInput
    disconnect?: ProductWhereInput | boolean
    delete?: ProductWhereInput | boolean
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutHistoriesInput, ProductUpdateWithoutHistoriesInput>, ProductUncheckedUpdateWithoutHistoriesInput>
  }

  export type InquiryAttachmentCreateNestedManyWithoutInquiryInput = {
    create?: XOR<InquiryAttachmentCreateWithoutInquiryInput, InquiryAttachmentUncheckedCreateWithoutInquiryInput> | InquiryAttachmentCreateWithoutInquiryInput[] | InquiryAttachmentUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: InquiryAttachmentCreateOrConnectWithoutInquiryInput | InquiryAttachmentCreateOrConnectWithoutInquiryInput[]
    createMany?: InquiryAttachmentCreateManyInquiryInputEnvelope
    connect?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
  }

  export type UserCreateNestedOneWithoutInquiriesInput = {
    create?: XOR<UserCreateWithoutInquiriesInput, UserUncheckedCreateWithoutInquiriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutInquiriesInput
    connect?: UserWhereUniqueInput
  }

  export type InquiryAttachmentUncheckedCreateNestedManyWithoutInquiryInput = {
    create?: XOR<InquiryAttachmentCreateWithoutInquiryInput, InquiryAttachmentUncheckedCreateWithoutInquiryInput> | InquiryAttachmentCreateWithoutInquiryInput[] | InquiryAttachmentUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: InquiryAttachmentCreateOrConnectWithoutInquiryInput | InquiryAttachmentCreateOrConnectWithoutInquiryInput[]
    createMany?: InquiryAttachmentCreateManyInquiryInputEnvelope
    connect?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
  }

  export type EnumInquiryTypeFieldUpdateOperationsInput = {
    set?: $Enums.InquiryType
  }

  export type EnumInquiryStatusFieldUpdateOperationsInput = {
    set?: $Enums.InquiryStatus
  }

  export type InquiryAttachmentUpdateManyWithoutInquiryNestedInput = {
    create?: XOR<InquiryAttachmentCreateWithoutInquiryInput, InquiryAttachmentUncheckedCreateWithoutInquiryInput> | InquiryAttachmentCreateWithoutInquiryInput[] | InquiryAttachmentUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: InquiryAttachmentCreateOrConnectWithoutInquiryInput | InquiryAttachmentCreateOrConnectWithoutInquiryInput[]
    upsert?: InquiryAttachmentUpsertWithWhereUniqueWithoutInquiryInput | InquiryAttachmentUpsertWithWhereUniqueWithoutInquiryInput[]
    createMany?: InquiryAttachmentCreateManyInquiryInputEnvelope
    set?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    disconnect?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    delete?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    connect?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    update?: InquiryAttachmentUpdateWithWhereUniqueWithoutInquiryInput | InquiryAttachmentUpdateWithWhereUniqueWithoutInquiryInput[]
    updateMany?: InquiryAttachmentUpdateManyWithWhereWithoutInquiryInput | InquiryAttachmentUpdateManyWithWhereWithoutInquiryInput[]
    deleteMany?: InquiryAttachmentScalarWhereInput | InquiryAttachmentScalarWhereInput[]
  }

  export type UserUpdateOneWithoutInquiriesNestedInput = {
    create?: XOR<UserCreateWithoutInquiriesInput, UserUncheckedCreateWithoutInquiriesInput>
    connectOrCreate?: UserCreateOrConnectWithoutInquiriesInput
    upsert?: UserUpsertWithoutInquiriesInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutInquiriesInput, UserUpdateWithoutInquiriesInput>, UserUncheckedUpdateWithoutInquiriesInput>
  }

  export type InquiryAttachmentUncheckedUpdateManyWithoutInquiryNestedInput = {
    create?: XOR<InquiryAttachmentCreateWithoutInquiryInput, InquiryAttachmentUncheckedCreateWithoutInquiryInput> | InquiryAttachmentCreateWithoutInquiryInput[] | InquiryAttachmentUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: InquiryAttachmentCreateOrConnectWithoutInquiryInput | InquiryAttachmentCreateOrConnectWithoutInquiryInput[]
    upsert?: InquiryAttachmentUpsertWithWhereUniqueWithoutInquiryInput | InquiryAttachmentUpsertWithWhereUniqueWithoutInquiryInput[]
    createMany?: InquiryAttachmentCreateManyInquiryInputEnvelope
    set?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    disconnect?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    delete?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    connect?: InquiryAttachmentWhereUniqueInput | InquiryAttachmentWhereUniqueInput[]
    update?: InquiryAttachmentUpdateWithWhereUniqueWithoutInquiryInput | InquiryAttachmentUpdateWithWhereUniqueWithoutInquiryInput[]
    updateMany?: InquiryAttachmentUpdateManyWithWhereWithoutInquiryInput | InquiryAttachmentUpdateManyWithWhereWithoutInquiryInput[]
    deleteMany?: InquiryAttachmentScalarWhereInput | InquiryAttachmentScalarWhereInput[]
  }

  export type InquiryCreateNestedOneWithoutAttachmentsInput = {
    create?: XOR<InquiryCreateWithoutAttachmentsInput, InquiryUncheckedCreateWithoutAttachmentsInput>
    connectOrCreate?: InquiryCreateOrConnectWithoutAttachmentsInput
    connect?: InquiryWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type InquiryUpdateOneRequiredWithoutAttachmentsNestedInput = {
    create?: XOR<InquiryCreateWithoutAttachmentsInput, InquiryUncheckedCreateWithoutAttachmentsInput>
    connectOrCreate?: InquiryCreateOrConnectWithoutAttachmentsInput
    upsert?: InquiryUpsertWithoutAttachmentsInput
    connect?: InquiryWhereUniqueInput
    update?: XOR<XOR<InquiryUpdateToOneWithWhereWithoutAttachmentsInput, InquiryUpdateWithoutAttachmentsInput>, InquiryUncheckedUpdateWithoutAttachmentsInput>
  }

  export type UserCreateNestedOneWithoutMarketingConsentsInput = {
    create?: XOR<UserCreateWithoutMarketingConsentsInput, UserUncheckedCreateWithoutMarketingConsentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMarketingConsentsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutMarketingConsentsNestedInput = {
    create?: XOR<UserCreateWithoutMarketingConsentsInput, UserUncheckedCreateWithoutMarketingConsentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMarketingConsentsInput
    upsert?: UserUpsertWithoutMarketingConsentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutMarketingConsentsInput, UserUpdateWithoutMarketingConsentsInput>, UserUncheckedUpdateWithoutMarketingConsentsInput>
  }

  export type ProductMetricDailyCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductMetricDailyCreateWithoutProductInput, ProductMetricDailyUncheckedCreateWithoutProductInput> | ProductMetricDailyCreateWithoutProductInput[] | ProductMetricDailyUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductMetricDailyCreateOrConnectWithoutProductInput | ProductMetricDailyCreateOrConnectWithoutProductInput[]
    createMany?: ProductMetricDailyCreateManyProductInputEnvelope
    connect?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
  }

  export type UserPositionCreateNestedManyWithoutProductInput = {
    create?: XOR<UserPositionCreateWithoutProductInput, UserPositionUncheckedCreateWithoutProductInput> | UserPositionCreateWithoutProductInput[] | UserPositionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutProductInput | UserPositionCreateOrConnectWithoutProductInput[]
    createMany?: UserPositionCreateManyProductInputEnvelope
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
  }

  export type HistoryCreateNestedManyWithoutProductInput = {
    create?: XOR<HistoryCreateWithoutProductInput, HistoryUncheckedCreateWithoutProductInput> | HistoryCreateWithoutProductInput[] | HistoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutProductInput | HistoryCreateOrConnectWithoutProductInput[]
    createMany?: HistoryCreateManyProductInputEnvelope
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
  }

  export type ProductMetricDailyUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ProductMetricDailyCreateWithoutProductInput, ProductMetricDailyUncheckedCreateWithoutProductInput> | ProductMetricDailyCreateWithoutProductInput[] | ProductMetricDailyUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductMetricDailyCreateOrConnectWithoutProductInput | ProductMetricDailyCreateOrConnectWithoutProductInput[]
    createMany?: ProductMetricDailyCreateManyProductInputEnvelope
    connect?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
  }

  export type UserPositionUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<UserPositionCreateWithoutProductInput, UserPositionUncheckedCreateWithoutProductInput> | UserPositionCreateWithoutProductInput[] | UserPositionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutProductInput | UserPositionCreateOrConnectWithoutProductInput[]
    createMany?: UserPositionCreateManyProductInputEnvelope
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
  }

  export type HistoryUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<HistoryCreateWithoutProductInput, HistoryUncheckedCreateWithoutProductInput> | HistoryCreateWithoutProductInput[] | HistoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutProductInput | HistoryCreateOrConnectWithoutProductInput[]
    createMany?: HistoryCreateManyProductInputEnvelope
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProductMetricDailyUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductMetricDailyCreateWithoutProductInput, ProductMetricDailyUncheckedCreateWithoutProductInput> | ProductMetricDailyCreateWithoutProductInput[] | ProductMetricDailyUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductMetricDailyCreateOrConnectWithoutProductInput | ProductMetricDailyCreateOrConnectWithoutProductInput[]
    upsert?: ProductMetricDailyUpsertWithWhereUniqueWithoutProductInput | ProductMetricDailyUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductMetricDailyCreateManyProductInputEnvelope
    set?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    disconnect?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    delete?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    connect?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    update?: ProductMetricDailyUpdateWithWhereUniqueWithoutProductInput | ProductMetricDailyUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductMetricDailyUpdateManyWithWhereWithoutProductInput | ProductMetricDailyUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductMetricDailyScalarWhereInput | ProductMetricDailyScalarWhereInput[]
  }

  export type UserPositionUpdateManyWithoutProductNestedInput = {
    create?: XOR<UserPositionCreateWithoutProductInput, UserPositionUncheckedCreateWithoutProductInput> | UserPositionCreateWithoutProductInput[] | UserPositionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutProductInput | UserPositionCreateOrConnectWithoutProductInput[]
    upsert?: UserPositionUpsertWithWhereUniqueWithoutProductInput | UserPositionUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: UserPositionCreateManyProductInputEnvelope
    set?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    disconnect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    delete?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    update?: UserPositionUpdateWithWhereUniqueWithoutProductInput | UserPositionUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: UserPositionUpdateManyWithWhereWithoutProductInput | UserPositionUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: UserPositionScalarWhereInput | UserPositionScalarWhereInput[]
  }

  export type HistoryUpdateManyWithoutProductNestedInput = {
    create?: XOR<HistoryCreateWithoutProductInput, HistoryUncheckedCreateWithoutProductInput> | HistoryCreateWithoutProductInput[] | HistoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutProductInput | HistoryCreateOrConnectWithoutProductInput[]
    upsert?: HistoryUpsertWithWhereUniqueWithoutProductInput | HistoryUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: HistoryCreateManyProductInputEnvelope
    set?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    disconnect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    delete?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    update?: HistoryUpdateWithWhereUniqueWithoutProductInput | HistoryUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: HistoryUpdateManyWithWhereWithoutProductInput | HistoryUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: HistoryScalarWhereInput | HistoryScalarWhereInput[]
  }

  export type ProductMetricDailyUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ProductMetricDailyCreateWithoutProductInput, ProductMetricDailyUncheckedCreateWithoutProductInput> | ProductMetricDailyCreateWithoutProductInput[] | ProductMetricDailyUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ProductMetricDailyCreateOrConnectWithoutProductInput | ProductMetricDailyCreateOrConnectWithoutProductInput[]
    upsert?: ProductMetricDailyUpsertWithWhereUniqueWithoutProductInput | ProductMetricDailyUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ProductMetricDailyCreateManyProductInputEnvelope
    set?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    disconnect?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    delete?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    connect?: ProductMetricDailyWhereUniqueInput | ProductMetricDailyWhereUniqueInput[]
    update?: ProductMetricDailyUpdateWithWhereUniqueWithoutProductInput | ProductMetricDailyUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ProductMetricDailyUpdateManyWithWhereWithoutProductInput | ProductMetricDailyUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ProductMetricDailyScalarWhereInput | ProductMetricDailyScalarWhereInput[]
  }

  export type UserPositionUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<UserPositionCreateWithoutProductInput, UserPositionUncheckedCreateWithoutProductInput> | UserPositionCreateWithoutProductInput[] | UserPositionUncheckedCreateWithoutProductInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutProductInput | UserPositionCreateOrConnectWithoutProductInput[]
    upsert?: UserPositionUpsertWithWhereUniqueWithoutProductInput | UserPositionUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: UserPositionCreateManyProductInputEnvelope
    set?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    disconnect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    delete?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    update?: UserPositionUpdateWithWhereUniqueWithoutProductInput | UserPositionUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: UserPositionUpdateManyWithWhereWithoutProductInput | UserPositionUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: UserPositionScalarWhereInput | UserPositionScalarWhereInput[]
  }

  export type HistoryUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<HistoryCreateWithoutProductInput, HistoryUncheckedCreateWithoutProductInput> | HistoryCreateWithoutProductInput[] | HistoryUncheckedCreateWithoutProductInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutProductInput | HistoryCreateOrConnectWithoutProductInput[]
    upsert?: HistoryUpsertWithWhereUniqueWithoutProductInput | HistoryUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: HistoryCreateManyProductInputEnvelope
    set?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    disconnect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    delete?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    update?: HistoryUpdateWithWhereUniqueWithoutProductInput | HistoryUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: HistoryUpdateManyWithWhereWithoutProductInput | HistoryUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: HistoryScalarWhereInput | HistoryScalarWhereInput[]
  }

  export type ProductCreateNestedOneWithoutMetricsInput = {
    create?: XOR<ProductCreateWithoutMetricsInput, ProductUncheckedCreateWithoutMetricsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutMetricsInput
    connect?: ProductWhereUniqueInput
  }

  export type ProductUpdateOneRequiredWithoutMetricsNestedInput = {
    create?: XOR<ProductCreateWithoutMetricsInput, ProductUncheckedCreateWithoutMetricsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutMetricsInput
    upsert?: ProductUpsertWithoutMetricsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutMetricsInput, ProductUpdateWithoutMetricsInput>, ProductUncheckedUpdateWithoutMetricsInput>
  }

  export type UserCreateNestedOneWithoutSupportInquiryInput = {
    create?: XOR<UserCreateWithoutSupportInquiryInput, UserUncheckedCreateWithoutSupportInquiryInput>
    connectOrCreate?: UserCreateOrConnectWithoutSupportInquiryInput
    connect?: UserWhereUniqueInput
  }

  export type SupportFileCreateNestedManyWithoutInquiryInput = {
    create?: XOR<SupportFileCreateWithoutInquiryInput, SupportFileUncheckedCreateWithoutInquiryInput> | SupportFileCreateWithoutInquiryInput[] | SupportFileUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: SupportFileCreateOrConnectWithoutInquiryInput | SupportFileCreateOrConnectWithoutInquiryInput[]
    createMany?: SupportFileCreateManyInquiryInputEnvelope
    connect?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
  }

  export type SupportFileUncheckedCreateNestedManyWithoutInquiryInput = {
    create?: XOR<SupportFileCreateWithoutInquiryInput, SupportFileUncheckedCreateWithoutInquiryInput> | SupportFileCreateWithoutInquiryInput[] | SupportFileUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: SupportFileCreateOrConnectWithoutInquiryInput | SupportFileCreateOrConnectWithoutInquiryInput[]
    createMany?: SupportFileCreateManyInquiryInputEnvelope
    connect?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutSupportInquiryNestedInput = {
    create?: XOR<UserCreateWithoutSupportInquiryInput, UserUncheckedCreateWithoutSupportInquiryInput>
    connectOrCreate?: UserCreateOrConnectWithoutSupportInquiryInput
    upsert?: UserUpsertWithoutSupportInquiryInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSupportInquiryInput, UserUpdateWithoutSupportInquiryInput>, UserUncheckedUpdateWithoutSupportInquiryInput>
  }

  export type SupportFileUpdateManyWithoutInquiryNestedInput = {
    create?: XOR<SupportFileCreateWithoutInquiryInput, SupportFileUncheckedCreateWithoutInquiryInput> | SupportFileCreateWithoutInquiryInput[] | SupportFileUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: SupportFileCreateOrConnectWithoutInquiryInput | SupportFileCreateOrConnectWithoutInquiryInput[]
    upsert?: SupportFileUpsertWithWhereUniqueWithoutInquiryInput | SupportFileUpsertWithWhereUniqueWithoutInquiryInput[]
    createMany?: SupportFileCreateManyInquiryInputEnvelope
    set?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    disconnect?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    delete?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    connect?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    update?: SupportFileUpdateWithWhereUniqueWithoutInquiryInput | SupportFileUpdateWithWhereUniqueWithoutInquiryInput[]
    updateMany?: SupportFileUpdateManyWithWhereWithoutInquiryInput | SupportFileUpdateManyWithWhereWithoutInquiryInput[]
    deleteMany?: SupportFileScalarWhereInput | SupportFileScalarWhereInput[]
  }

  export type SupportFileUncheckedUpdateManyWithoutInquiryNestedInput = {
    create?: XOR<SupportFileCreateWithoutInquiryInput, SupportFileUncheckedCreateWithoutInquiryInput> | SupportFileCreateWithoutInquiryInput[] | SupportFileUncheckedCreateWithoutInquiryInput[]
    connectOrCreate?: SupportFileCreateOrConnectWithoutInquiryInput | SupportFileCreateOrConnectWithoutInquiryInput[]
    upsert?: SupportFileUpsertWithWhereUniqueWithoutInquiryInput | SupportFileUpsertWithWhereUniqueWithoutInquiryInput[]
    createMany?: SupportFileCreateManyInquiryInputEnvelope
    set?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    disconnect?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    delete?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    connect?: SupportFileWhereUniqueInput | SupportFileWhereUniqueInput[]
    update?: SupportFileUpdateWithWhereUniqueWithoutInquiryInput | SupportFileUpdateWithWhereUniqueWithoutInquiryInput[]
    updateMany?: SupportFileUpdateManyWithWhereWithoutInquiryInput | SupportFileUpdateManyWithWhereWithoutInquiryInput[]
    deleteMany?: SupportFileScalarWhereInput | SupportFileScalarWhereInput[]
  }

  export type SupportInquiryCreateNestedOneWithoutFilesInput = {
    create?: XOR<SupportInquiryCreateWithoutFilesInput, SupportInquiryUncheckedCreateWithoutFilesInput>
    connectOrCreate?: SupportInquiryCreateOrConnectWithoutFilesInput
    connect?: SupportInquiryWhereUniqueInput
  }

  export type SupportInquiryUpdateOneRequiredWithoutFilesNestedInput = {
    create?: XOR<SupportInquiryCreateWithoutFilesInput, SupportInquiryUncheckedCreateWithoutFilesInput>
    connectOrCreate?: SupportInquiryCreateOrConnectWithoutFilesInput
    upsert?: SupportInquiryUpsertWithoutFilesInput
    connect?: SupportInquiryWhereUniqueInput
    update?: XOR<XOR<SupportInquiryUpdateToOneWithWhereWithoutFilesInput, SupportInquiryUpdateWithoutFilesInput>, SupportInquiryUncheckedUpdateWithoutFilesInput>
  }

  export type UserCreateNestedOneWithoutRefereesInput = {
    create?: XOR<UserCreateWithoutRefereesInput, UserUncheckedCreateWithoutRefereesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRefereesInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedManyWithoutReferrerInput = {
    create?: XOR<UserCreateWithoutReferrerInput, UserUncheckedCreateWithoutReferrerInput> | UserCreateWithoutReferrerInput[] | UserUncheckedCreateWithoutReferrerInput[]
    connectOrCreate?: UserCreateOrConnectWithoutReferrerInput | UserCreateOrConnectWithoutReferrerInput[]
    createMany?: UserCreateManyReferrerInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type BankAccountCreateNestedManyWithoutUserInput = {
    create?: XOR<BankAccountCreateWithoutUserInput, BankAccountUncheckedCreateWithoutUserInput> | BankAccountCreateWithoutUserInput[] | BankAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BankAccountCreateOrConnectWithoutUserInput | BankAccountCreateOrConnectWithoutUserInput[]
    createMany?: BankAccountCreateManyUserInputEnvelope
    connect?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
  }

  export type UserPositionCreateNestedManyWithoutUserInput = {
    create?: XOR<UserPositionCreateWithoutUserInput, UserPositionUncheckedCreateWithoutUserInput> | UserPositionCreateWithoutUserInput[] | UserPositionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutUserInput | UserPositionCreateOrConnectWithoutUserInput[]
    createMany?: UserPositionCreateManyUserInputEnvelope
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
  }

  export type HistoryCreateNestedManyWithoutUserInput = {
    create?: XOR<HistoryCreateWithoutUserInput, HistoryUncheckedCreateWithoutUserInput> | HistoryCreateWithoutUserInput[] | HistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutUserInput | HistoryCreateOrConnectWithoutUserInput[]
    createMany?: HistoryCreateManyUserInputEnvelope
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
  }

  export type InquiryCreateNestedManyWithoutUserInput = {
    create?: XOR<InquiryCreateWithoutUserInput, InquiryUncheckedCreateWithoutUserInput> | InquiryCreateWithoutUserInput[] | InquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InquiryCreateOrConnectWithoutUserInput | InquiryCreateOrConnectWithoutUserInput[]
    createMany?: InquiryCreateManyUserInputEnvelope
    connect?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
  }

  export type MarketingConsentCreateNestedManyWithoutUserInput = {
    create?: XOR<MarketingConsentCreateWithoutUserInput, MarketingConsentUncheckedCreateWithoutUserInput> | MarketingConsentCreateWithoutUserInput[] | MarketingConsentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MarketingConsentCreateOrConnectWithoutUserInput | MarketingConsentCreateOrConnectWithoutUserInput[]
    createMany?: MarketingConsentCreateManyUserInputEnvelope
    connect?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
  }

  export type SupportInquiryCreateNestedManyWithoutUserInput = {
    create?: XOR<SupportInquiryCreateWithoutUserInput, SupportInquiryUncheckedCreateWithoutUserInput> | SupportInquiryCreateWithoutUserInput[] | SupportInquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SupportInquiryCreateOrConnectWithoutUserInput | SupportInquiryCreateOrConnectWithoutUserInput[]
    createMany?: SupportInquiryCreateManyUserInputEnvelope
    connect?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutReferrerInput = {
    create?: XOR<UserCreateWithoutReferrerInput, UserUncheckedCreateWithoutReferrerInput> | UserCreateWithoutReferrerInput[] | UserUncheckedCreateWithoutReferrerInput[]
    connectOrCreate?: UserCreateOrConnectWithoutReferrerInput | UserCreateOrConnectWithoutReferrerInput[]
    createMany?: UserCreateManyReferrerInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type BankAccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<BankAccountCreateWithoutUserInput, BankAccountUncheckedCreateWithoutUserInput> | BankAccountCreateWithoutUserInput[] | BankAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BankAccountCreateOrConnectWithoutUserInput | BankAccountCreateOrConnectWithoutUserInput[]
    createMany?: BankAccountCreateManyUserInputEnvelope
    connect?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
  }

  export type UserPositionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<UserPositionCreateWithoutUserInput, UserPositionUncheckedCreateWithoutUserInput> | UserPositionCreateWithoutUserInput[] | UserPositionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutUserInput | UserPositionCreateOrConnectWithoutUserInput[]
    createMany?: UserPositionCreateManyUserInputEnvelope
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
  }

  export type HistoryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<HistoryCreateWithoutUserInput, HistoryUncheckedCreateWithoutUserInput> | HistoryCreateWithoutUserInput[] | HistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutUserInput | HistoryCreateOrConnectWithoutUserInput[]
    createMany?: HistoryCreateManyUserInputEnvelope
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
  }

  export type InquiryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<InquiryCreateWithoutUserInput, InquiryUncheckedCreateWithoutUserInput> | InquiryCreateWithoutUserInput[] | InquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InquiryCreateOrConnectWithoutUserInput | InquiryCreateOrConnectWithoutUserInput[]
    createMany?: InquiryCreateManyUserInputEnvelope
    connect?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
  }

  export type MarketingConsentUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<MarketingConsentCreateWithoutUserInput, MarketingConsentUncheckedCreateWithoutUserInput> | MarketingConsentCreateWithoutUserInput[] | MarketingConsentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MarketingConsentCreateOrConnectWithoutUserInput | MarketingConsentCreateOrConnectWithoutUserInput[]
    createMany?: MarketingConsentCreateManyUserInputEnvelope
    connect?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
  }

  export type SupportInquiryUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SupportInquiryCreateWithoutUserInput, SupportInquiryUncheckedCreateWithoutUserInput> | SupportInquiryCreateWithoutUserInput[] | SupportInquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SupportInquiryCreateOrConnectWithoutUserInput | SupportInquiryCreateOrConnectWithoutUserInput[]
    createMany?: SupportInquiryCreateManyUserInputEnvelope
    connect?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
  }

  export type UserUpdateOneWithoutRefereesNestedInput = {
    create?: XOR<UserCreateWithoutRefereesInput, UserUncheckedCreateWithoutRefereesInput>
    connectOrCreate?: UserCreateOrConnectWithoutRefereesInput
    upsert?: UserUpsertWithoutRefereesInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutRefereesInput, UserUpdateWithoutRefereesInput>, UserUncheckedUpdateWithoutRefereesInput>
  }

  export type UserUpdateManyWithoutReferrerNestedInput = {
    create?: XOR<UserCreateWithoutReferrerInput, UserUncheckedCreateWithoutReferrerInput> | UserCreateWithoutReferrerInput[] | UserUncheckedCreateWithoutReferrerInput[]
    connectOrCreate?: UserCreateOrConnectWithoutReferrerInput | UserCreateOrConnectWithoutReferrerInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutReferrerInput | UserUpsertWithWhereUniqueWithoutReferrerInput[]
    createMany?: UserCreateManyReferrerInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutReferrerInput | UserUpdateWithWhereUniqueWithoutReferrerInput[]
    updateMany?: UserUpdateManyWithWhereWithoutReferrerInput | UserUpdateManyWithWhereWithoutReferrerInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type BankAccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<BankAccountCreateWithoutUserInput, BankAccountUncheckedCreateWithoutUserInput> | BankAccountCreateWithoutUserInput[] | BankAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BankAccountCreateOrConnectWithoutUserInput | BankAccountCreateOrConnectWithoutUserInput[]
    upsert?: BankAccountUpsertWithWhereUniqueWithoutUserInput | BankAccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: BankAccountCreateManyUserInputEnvelope
    set?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    disconnect?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    delete?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    connect?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    update?: BankAccountUpdateWithWhereUniqueWithoutUserInput | BankAccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: BankAccountUpdateManyWithWhereWithoutUserInput | BankAccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: BankAccountScalarWhereInput | BankAccountScalarWhereInput[]
  }

  export type UserPositionUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserPositionCreateWithoutUserInput, UserPositionUncheckedCreateWithoutUserInput> | UserPositionCreateWithoutUserInput[] | UserPositionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutUserInput | UserPositionCreateOrConnectWithoutUserInput[]
    upsert?: UserPositionUpsertWithWhereUniqueWithoutUserInput | UserPositionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserPositionCreateManyUserInputEnvelope
    set?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    disconnect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    delete?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    update?: UserPositionUpdateWithWhereUniqueWithoutUserInput | UserPositionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserPositionUpdateManyWithWhereWithoutUserInput | UserPositionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserPositionScalarWhereInput | UserPositionScalarWhereInput[]
  }

  export type HistoryUpdateManyWithoutUserNestedInput = {
    create?: XOR<HistoryCreateWithoutUserInput, HistoryUncheckedCreateWithoutUserInput> | HistoryCreateWithoutUserInput[] | HistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutUserInput | HistoryCreateOrConnectWithoutUserInput[]
    upsert?: HistoryUpsertWithWhereUniqueWithoutUserInput | HistoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: HistoryCreateManyUserInputEnvelope
    set?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    disconnect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    delete?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    update?: HistoryUpdateWithWhereUniqueWithoutUserInput | HistoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: HistoryUpdateManyWithWhereWithoutUserInput | HistoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: HistoryScalarWhereInput | HistoryScalarWhereInput[]
  }

  export type InquiryUpdateManyWithoutUserNestedInput = {
    create?: XOR<InquiryCreateWithoutUserInput, InquiryUncheckedCreateWithoutUserInput> | InquiryCreateWithoutUserInput[] | InquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InquiryCreateOrConnectWithoutUserInput | InquiryCreateOrConnectWithoutUserInput[]
    upsert?: InquiryUpsertWithWhereUniqueWithoutUserInput | InquiryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: InquiryCreateManyUserInputEnvelope
    set?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    disconnect?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    delete?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    connect?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    update?: InquiryUpdateWithWhereUniqueWithoutUserInput | InquiryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: InquiryUpdateManyWithWhereWithoutUserInput | InquiryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: InquiryScalarWhereInput | InquiryScalarWhereInput[]
  }

  export type MarketingConsentUpdateManyWithoutUserNestedInput = {
    create?: XOR<MarketingConsentCreateWithoutUserInput, MarketingConsentUncheckedCreateWithoutUserInput> | MarketingConsentCreateWithoutUserInput[] | MarketingConsentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MarketingConsentCreateOrConnectWithoutUserInput | MarketingConsentCreateOrConnectWithoutUserInput[]
    upsert?: MarketingConsentUpsertWithWhereUniqueWithoutUserInput | MarketingConsentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: MarketingConsentCreateManyUserInputEnvelope
    set?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    disconnect?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    delete?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    connect?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    update?: MarketingConsentUpdateWithWhereUniqueWithoutUserInput | MarketingConsentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: MarketingConsentUpdateManyWithWhereWithoutUserInput | MarketingConsentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: MarketingConsentScalarWhereInput | MarketingConsentScalarWhereInput[]
  }

  export type SupportInquiryUpdateManyWithoutUserNestedInput = {
    create?: XOR<SupportInquiryCreateWithoutUserInput, SupportInquiryUncheckedCreateWithoutUserInput> | SupportInquiryCreateWithoutUserInput[] | SupportInquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SupportInquiryCreateOrConnectWithoutUserInput | SupportInquiryCreateOrConnectWithoutUserInput[]
    upsert?: SupportInquiryUpsertWithWhereUniqueWithoutUserInput | SupportInquiryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SupportInquiryCreateManyUserInputEnvelope
    set?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    disconnect?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    delete?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    connect?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    update?: SupportInquiryUpdateWithWhereUniqueWithoutUserInput | SupportInquiryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SupportInquiryUpdateManyWithWhereWithoutUserInput | SupportInquiryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SupportInquiryScalarWhereInput | SupportInquiryScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutReferrerNestedInput = {
    create?: XOR<UserCreateWithoutReferrerInput, UserUncheckedCreateWithoutReferrerInput> | UserCreateWithoutReferrerInput[] | UserUncheckedCreateWithoutReferrerInput[]
    connectOrCreate?: UserCreateOrConnectWithoutReferrerInput | UserCreateOrConnectWithoutReferrerInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutReferrerInput | UserUpsertWithWhereUniqueWithoutReferrerInput[]
    createMany?: UserCreateManyReferrerInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutReferrerInput | UserUpdateWithWhereUniqueWithoutReferrerInput[]
    updateMany?: UserUpdateManyWithWhereWithoutReferrerInput | UserUpdateManyWithWhereWithoutReferrerInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type BankAccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<BankAccountCreateWithoutUserInput, BankAccountUncheckedCreateWithoutUserInput> | BankAccountCreateWithoutUserInput[] | BankAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: BankAccountCreateOrConnectWithoutUserInput | BankAccountCreateOrConnectWithoutUserInput[]
    upsert?: BankAccountUpsertWithWhereUniqueWithoutUserInput | BankAccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: BankAccountCreateManyUserInputEnvelope
    set?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    disconnect?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    delete?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    connect?: BankAccountWhereUniqueInput | BankAccountWhereUniqueInput[]
    update?: BankAccountUpdateWithWhereUniqueWithoutUserInput | BankAccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: BankAccountUpdateManyWithWhereWithoutUserInput | BankAccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: BankAccountScalarWhereInput | BankAccountScalarWhereInput[]
  }

  export type UserPositionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserPositionCreateWithoutUserInput, UserPositionUncheckedCreateWithoutUserInput> | UserPositionCreateWithoutUserInput[] | UserPositionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserPositionCreateOrConnectWithoutUserInput | UserPositionCreateOrConnectWithoutUserInput[]
    upsert?: UserPositionUpsertWithWhereUniqueWithoutUserInput | UserPositionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserPositionCreateManyUserInputEnvelope
    set?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    disconnect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    delete?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    connect?: UserPositionWhereUniqueInput | UserPositionWhereUniqueInput[]
    update?: UserPositionUpdateWithWhereUniqueWithoutUserInput | UserPositionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserPositionUpdateManyWithWhereWithoutUserInput | UserPositionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserPositionScalarWhereInput | UserPositionScalarWhereInput[]
  }

  export type HistoryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<HistoryCreateWithoutUserInput, HistoryUncheckedCreateWithoutUserInput> | HistoryCreateWithoutUserInput[] | HistoryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: HistoryCreateOrConnectWithoutUserInput | HistoryCreateOrConnectWithoutUserInput[]
    upsert?: HistoryUpsertWithWhereUniqueWithoutUserInput | HistoryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: HistoryCreateManyUserInputEnvelope
    set?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    disconnect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    delete?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    connect?: HistoryWhereUniqueInput | HistoryWhereUniqueInput[]
    update?: HistoryUpdateWithWhereUniqueWithoutUserInput | HistoryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: HistoryUpdateManyWithWhereWithoutUserInput | HistoryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: HistoryScalarWhereInput | HistoryScalarWhereInput[]
  }

  export type InquiryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<InquiryCreateWithoutUserInput, InquiryUncheckedCreateWithoutUserInput> | InquiryCreateWithoutUserInput[] | InquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InquiryCreateOrConnectWithoutUserInput | InquiryCreateOrConnectWithoutUserInput[]
    upsert?: InquiryUpsertWithWhereUniqueWithoutUserInput | InquiryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: InquiryCreateManyUserInputEnvelope
    set?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    disconnect?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    delete?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    connect?: InquiryWhereUniqueInput | InquiryWhereUniqueInput[]
    update?: InquiryUpdateWithWhereUniqueWithoutUserInput | InquiryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: InquiryUpdateManyWithWhereWithoutUserInput | InquiryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: InquiryScalarWhereInput | InquiryScalarWhereInput[]
  }

  export type MarketingConsentUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<MarketingConsentCreateWithoutUserInput, MarketingConsentUncheckedCreateWithoutUserInput> | MarketingConsentCreateWithoutUserInput[] | MarketingConsentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MarketingConsentCreateOrConnectWithoutUserInput | MarketingConsentCreateOrConnectWithoutUserInput[]
    upsert?: MarketingConsentUpsertWithWhereUniqueWithoutUserInput | MarketingConsentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: MarketingConsentCreateManyUserInputEnvelope
    set?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    disconnect?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    delete?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    connect?: MarketingConsentWhereUniqueInput | MarketingConsentWhereUniqueInput[]
    update?: MarketingConsentUpdateWithWhereUniqueWithoutUserInput | MarketingConsentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: MarketingConsentUpdateManyWithWhereWithoutUserInput | MarketingConsentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: MarketingConsentScalarWhereInput | MarketingConsentScalarWhereInput[]
  }

  export type SupportInquiryUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SupportInquiryCreateWithoutUserInput, SupportInquiryUncheckedCreateWithoutUserInput> | SupportInquiryCreateWithoutUserInput[] | SupportInquiryUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SupportInquiryCreateOrConnectWithoutUserInput | SupportInquiryCreateOrConnectWithoutUserInput[]
    upsert?: SupportInquiryUpsertWithWhereUniqueWithoutUserInput | SupportInquiryUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SupportInquiryCreateManyUserInputEnvelope
    set?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    disconnect?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    delete?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    connect?: SupportInquiryWhereUniqueInput | SupportInquiryWhereUniqueInput[]
    update?: SupportInquiryUpdateWithWhereUniqueWithoutUserInput | SupportInquiryUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SupportInquiryUpdateManyWithWhereWithoutUserInput | SupportInquiryUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SupportInquiryScalarWhereInput | SupportInquiryScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutPositionsInput = {
    create?: XOR<UserCreateWithoutPositionsInput, UserUncheckedCreateWithoutPositionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPositionsInput
    connect?: UserWhereUniqueInput
  }

  export type ProductCreateNestedOneWithoutPositionsInput = {
    create?: XOR<ProductCreateWithoutPositionsInput, ProductUncheckedCreateWithoutPositionsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPositionsInput
    connect?: ProductWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutPositionsNestedInput = {
    create?: XOR<UserCreateWithoutPositionsInput, UserUncheckedCreateWithoutPositionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPositionsInput
    upsert?: UserUpsertWithoutPositionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPositionsInput, UserUpdateWithoutPositionsInput>, UserUncheckedUpdateWithoutPositionsInput>
  }

  export type ProductUpdateOneRequiredWithoutPositionsNestedInput = {
    create?: XOR<ProductCreateWithoutPositionsInput, ProductUncheckedCreateWithoutPositionsInput>
    connectOrCreate?: ProductCreateOrConnectWithoutPositionsInput
    upsert?: ProductUpsertWithoutPositionsInput
    connect?: ProductWhereUniqueInput
    update?: XOR<XOR<ProductUpdateToOneWithWhereWithoutPositionsInput, ProductUpdateWithoutPositionsInput>, ProductUncheckedUpdateWithoutPositionsInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumHistoryKindFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryKind | EnumHistoryKindFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryKindFilter<$PrismaModel> | $Enums.HistoryKind
  }

  export type NestedEnumHistoryStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryStatus | EnumHistoryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryStatusFilter<$PrismaModel> | $Enums.HistoryStatus
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumHistoryKindWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryKind | EnumHistoryKindFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryKind[] | ListEnumHistoryKindFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryKindWithAggregatesFilter<$PrismaModel> | $Enums.HistoryKind
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHistoryKindFilter<$PrismaModel>
    _max?: NestedEnumHistoryKindFilter<$PrismaModel>
  }

  export type NestedEnumHistoryStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HistoryStatus | EnumHistoryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.HistoryStatus[] | ListEnumHistoryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumHistoryStatusWithAggregatesFilter<$PrismaModel> | $Enums.HistoryStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumHistoryStatusFilter<$PrismaModel>
    _max?: NestedEnumHistoryStatusFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumInquiryTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryType | EnumInquiryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryTypeFilter<$PrismaModel> | $Enums.InquiryType
  }

  export type NestedEnumInquiryStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryStatus | EnumInquiryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryStatusFilter<$PrismaModel> | $Enums.InquiryStatus
  }

  export type NestedEnumInquiryTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryType | EnumInquiryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryType[] | ListEnumInquiryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryTypeWithAggregatesFilter<$PrismaModel> | $Enums.InquiryType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInquiryTypeFilter<$PrismaModel>
    _max?: NestedEnumInquiryTypeFilter<$PrismaModel>
  }

  export type NestedEnumInquiryStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InquiryStatus | EnumInquiryStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InquiryStatus[] | ListEnumInquiryStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInquiryStatusWithAggregatesFilter<$PrismaModel> | $Enums.InquiryStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInquiryStatusFilter<$PrismaModel>
    _max?: NestedEnumInquiryStatusFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type UserCreateWithoutBankAccountsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutBankAccountsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutBankAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutBankAccountsInput, UserUncheckedCreateWithoutBankAccountsInput>
  }

  export type UserUpsertWithoutBankAccountsInput = {
    update: XOR<UserUpdateWithoutBankAccountsInput, UserUncheckedUpdateWithoutBankAccountsInput>
    create: XOR<UserCreateWithoutBankAccountsInput, UserUncheckedCreateWithoutBankAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutBankAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutBankAccountsInput, UserUncheckedUpdateWithoutBankAccountsInput>
  }

  export type UserUpdateWithoutBankAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutBankAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutHistoriesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutHistoriesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutHistoriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutHistoriesInput, UserUncheckedCreateWithoutHistoriesInput>
  }

  export type ProductCreateWithoutHistoriesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyCreateNestedManyWithoutProductInput
    positions?: UserPositionCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutHistoriesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUncheckedCreateNestedManyWithoutProductInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutHistoriesInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutHistoriesInput, ProductUncheckedCreateWithoutHistoriesInput>
  }

  export type UserUpsertWithoutHistoriesInput = {
    update: XOR<UserUpdateWithoutHistoriesInput, UserUncheckedUpdateWithoutHistoriesInput>
    create: XOR<UserCreateWithoutHistoriesInput, UserUncheckedCreateWithoutHistoriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutHistoriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutHistoriesInput, UserUncheckedUpdateWithoutHistoriesInput>
  }

  export type UserUpdateWithoutHistoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutHistoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ProductUpsertWithoutHistoriesInput = {
    update: XOR<ProductUpdateWithoutHistoriesInput, ProductUncheckedUpdateWithoutHistoriesInput>
    create: XOR<ProductCreateWithoutHistoriesInput, ProductUncheckedCreateWithoutHistoriesInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutHistoriesInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutHistoriesInput, ProductUncheckedUpdateWithoutHistoriesInput>
  }

  export type ProductUpdateWithoutHistoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUpdateManyWithoutProductNestedInput
    positions?: UserPositionUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutHistoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUncheckedUpdateManyWithoutProductNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutProductNestedInput
  }

  export type InquiryAttachmentCreateWithoutInquiryInput = {
    id?: string
    fileName: string
    fileUrl: string
    fileSize?: number | null
    mimeType?: string | null
  }

  export type InquiryAttachmentUncheckedCreateWithoutInquiryInput = {
    id?: string
    fileName: string
    fileUrl: string
    fileSize?: number | null
    mimeType?: string | null
  }

  export type InquiryAttachmentCreateOrConnectWithoutInquiryInput = {
    where: InquiryAttachmentWhereUniqueInput
    create: XOR<InquiryAttachmentCreateWithoutInquiryInput, InquiryAttachmentUncheckedCreateWithoutInquiryInput>
  }

  export type InquiryAttachmentCreateManyInquiryInputEnvelope = {
    data: InquiryAttachmentCreateManyInquiryInput | InquiryAttachmentCreateManyInquiryInput[]
    skipDuplicates?: boolean
  }

  export type UserCreateWithoutInquiriesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutInquiriesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutInquiriesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutInquiriesInput, UserUncheckedCreateWithoutInquiriesInput>
  }

  export type InquiryAttachmentUpsertWithWhereUniqueWithoutInquiryInput = {
    where: InquiryAttachmentWhereUniqueInput
    update: XOR<InquiryAttachmentUpdateWithoutInquiryInput, InquiryAttachmentUncheckedUpdateWithoutInquiryInput>
    create: XOR<InquiryAttachmentCreateWithoutInquiryInput, InquiryAttachmentUncheckedCreateWithoutInquiryInput>
  }

  export type InquiryAttachmentUpdateWithWhereUniqueWithoutInquiryInput = {
    where: InquiryAttachmentWhereUniqueInput
    data: XOR<InquiryAttachmentUpdateWithoutInquiryInput, InquiryAttachmentUncheckedUpdateWithoutInquiryInput>
  }

  export type InquiryAttachmentUpdateManyWithWhereWithoutInquiryInput = {
    where: InquiryAttachmentScalarWhereInput
    data: XOR<InquiryAttachmentUpdateManyMutationInput, InquiryAttachmentUncheckedUpdateManyWithoutInquiryInput>
  }

  export type InquiryAttachmentScalarWhereInput = {
    AND?: InquiryAttachmentScalarWhereInput | InquiryAttachmentScalarWhereInput[]
    OR?: InquiryAttachmentScalarWhereInput[]
    NOT?: InquiryAttachmentScalarWhereInput | InquiryAttachmentScalarWhereInput[]
    id?: UuidFilter<"InquiryAttachment"> | string
    inquiryId?: UuidFilter<"InquiryAttachment"> | string
    fileName?: StringFilter<"InquiryAttachment"> | string
    fileUrl?: StringFilter<"InquiryAttachment"> | string
    fileSize?: IntNullableFilter<"InquiryAttachment"> | number | null
    mimeType?: StringNullableFilter<"InquiryAttachment"> | string | null
  }

  export type UserUpsertWithoutInquiriesInput = {
    update: XOR<UserUpdateWithoutInquiriesInput, UserUncheckedUpdateWithoutInquiriesInput>
    create: XOR<UserCreateWithoutInquiriesInput, UserUncheckedCreateWithoutInquiriesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutInquiriesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutInquiriesInput, UserUncheckedUpdateWithoutInquiriesInput>
  }

  export type UserUpdateWithoutInquiriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutInquiriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type InquiryCreateWithoutAttachmentsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
    user?: UserCreateNestedOneWithoutInquiriesInput
  }

  export type InquiryUncheckedCreateWithoutAttachmentsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId?: string | null
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
  }

  export type InquiryCreateOrConnectWithoutAttachmentsInput = {
    where: InquiryWhereUniqueInput
    create: XOR<InquiryCreateWithoutAttachmentsInput, InquiryUncheckedCreateWithoutAttachmentsInput>
  }

  export type InquiryUpsertWithoutAttachmentsInput = {
    update: XOR<InquiryUpdateWithoutAttachmentsInput, InquiryUncheckedUpdateWithoutAttachmentsInput>
    create: XOR<InquiryCreateWithoutAttachmentsInput, InquiryUncheckedCreateWithoutAttachmentsInput>
    where?: InquiryWhereInput
  }

  export type InquiryUpdateToOneWithWhereWithoutAttachmentsInput = {
    where?: InquiryWhereInput
    data: XOR<InquiryUpdateWithoutAttachmentsInput, InquiryUncheckedUpdateWithoutAttachmentsInput>
  }

  export type InquiryUpdateWithoutAttachmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    user?: UserUpdateOneWithoutInquiriesNestedInput
  }

  export type InquiryUncheckedUpdateWithoutAttachmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type UserCreateWithoutMarketingConsentsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutMarketingConsentsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutMarketingConsentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutMarketingConsentsInput, UserUncheckedCreateWithoutMarketingConsentsInput>
  }

  export type UserUpsertWithoutMarketingConsentsInput = {
    update: XOR<UserUpdateWithoutMarketingConsentsInput, UserUncheckedUpdateWithoutMarketingConsentsInput>
    create: XOR<UserCreateWithoutMarketingConsentsInput, UserUncheckedCreateWithoutMarketingConsentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutMarketingConsentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutMarketingConsentsInput, UserUncheckedUpdateWithoutMarketingConsentsInput>
  }

  export type UserUpdateWithoutMarketingConsentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutMarketingConsentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ProductMetricDailyCreateWithoutProductInput = {
    id?: string
    date: Date | string
    totalBalance: Decimal | DecimalJsLike | number | string
    roi: Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyUncheckedCreateWithoutProductInput = {
    id?: string
    date: Date | string
    totalBalance: Decimal | DecimalJsLike | number | string
    roi: Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyCreateOrConnectWithoutProductInput = {
    where: ProductMetricDailyWhereUniqueInput
    create: XOR<ProductMetricDailyCreateWithoutProductInput, ProductMetricDailyUncheckedCreateWithoutProductInput>
  }

  export type ProductMetricDailyCreateManyProductInputEnvelope = {
    data: ProductMetricDailyCreateManyProductInput | ProductMetricDailyCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type UserPositionCreateWithoutProductInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
    user: UserCreateNestedOneWithoutPositionsInput
  }

  export type UserPositionUncheckedCreateWithoutProductInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type UserPositionCreateOrConnectWithoutProductInput = {
    where: UserPositionWhereUniqueInput
    create: XOR<UserPositionCreateWithoutProductInput, UserPositionUncheckedCreateWithoutProductInput>
  }

  export type UserPositionCreateManyProductInputEnvelope = {
    data: UserPositionCreateManyProductInput | UserPositionCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type HistoryCreateWithoutProductInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
    user: UserCreateNestedOneWithoutHistoriesInput
  }

  export type HistoryUncheckedCreateWithoutProductInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type HistoryCreateOrConnectWithoutProductInput = {
    where: HistoryWhereUniqueInput
    create: XOR<HistoryCreateWithoutProductInput, HistoryUncheckedCreateWithoutProductInput>
  }

  export type HistoryCreateManyProductInputEnvelope = {
    data: HistoryCreateManyProductInput | HistoryCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type ProductMetricDailyUpsertWithWhereUniqueWithoutProductInput = {
    where: ProductMetricDailyWhereUniqueInput
    update: XOR<ProductMetricDailyUpdateWithoutProductInput, ProductMetricDailyUncheckedUpdateWithoutProductInput>
    create: XOR<ProductMetricDailyCreateWithoutProductInput, ProductMetricDailyUncheckedCreateWithoutProductInput>
  }

  export type ProductMetricDailyUpdateWithWhereUniqueWithoutProductInput = {
    where: ProductMetricDailyWhereUniqueInput
    data: XOR<ProductMetricDailyUpdateWithoutProductInput, ProductMetricDailyUncheckedUpdateWithoutProductInput>
  }

  export type ProductMetricDailyUpdateManyWithWhereWithoutProductInput = {
    where: ProductMetricDailyScalarWhereInput
    data: XOR<ProductMetricDailyUpdateManyMutationInput, ProductMetricDailyUncheckedUpdateManyWithoutProductInput>
  }

  export type ProductMetricDailyScalarWhereInput = {
    AND?: ProductMetricDailyScalarWhereInput | ProductMetricDailyScalarWhereInput[]
    OR?: ProductMetricDailyScalarWhereInput[]
    NOT?: ProductMetricDailyScalarWhereInput | ProductMetricDailyScalarWhereInput[]
    id?: UuidFilter<"ProductMetricDaily"> | string
    productId?: UuidFilter<"ProductMetricDaily"> | string
    date?: DateTimeFilter<"ProductMetricDaily"> | Date | string
    totalBalance?: DecimalFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
    roi?: DecimalFilter<"ProductMetricDaily"> | Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUpsertWithWhereUniqueWithoutProductInput = {
    where: UserPositionWhereUniqueInput
    update: XOR<UserPositionUpdateWithoutProductInput, UserPositionUncheckedUpdateWithoutProductInput>
    create: XOR<UserPositionCreateWithoutProductInput, UserPositionUncheckedCreateWithoutProductInput>
  }

  export type UserPositionUpdateWithWhereUniqueWithoutProductInput = {
    where: UserPositionWhereUniqueInput
    data: XOR<UserPositionUpdateWithoutProductInput, UserPositionUncheckedUpdateWithoutProductInput>
  }

  export type UserPositionUpdateManyWithWhereWithoutProductInput = {
    where: UserPositionScalarWhereInput
    data: XOR<UserPositionUpdateManyMutationInput, UserPositionUncheckedUpdateManyWithoutProductInput>
  }

  export type UserPositionScalarWhereInput = {
    AND?: UserPositionScalarWhereInput | UserPositionScalarWhereInput[]
    OR?: UserPositionScalarWhereInput[]
    NOT?: UserPositionScalarWhereInput | UserPositionScalarWhereInput[]
    id?: UuidFilter<"UserPosition"> | string
    createdAt?: DateTimeFilter<"UserPosition"> | Date | string
    updatedAt?: DateTimeFilter<"UserPosition"> | Date | string
    userId?: UuidFilter<"UserPosition"> | string
    productId?: UuidFilter<"UserPosition"> | string
    quantity?: DecimalFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
    amount?: DecimalFilter<"UserPosition"> | Decimal | DecimalJsLike | number | string
  }

  export type HistoryUpsertWithWhereUniqueWithoutProductInput = {
    where: HistoryWhereUniqueInput
    update: XOR<HistoryUpdateWithoutProductInput, HistoryUncheckedUpdateWithoutProductInput>
    create: XOR<HistoryCreateWithoutProductInput, HistoryUncheckedCreateWithoutProductInput>
  }

  export type HistoryUpdateWithWhereUniqueWithoutProductInput = {
    where: HistoryWhereUniqueInput
    data: XOR<HistoryUpdateWithoutProductInput, HistoryUncheckedUpdateWithoutProductInput>
  }

  export type HistoryUpdateManyWithWhereWithoutProductInput = {
    where: HistoryScalarWhereInput
    data: XOR<HistoryUpdateManyMutationInput, HistoryUncheckedUpdateManyWithoutProductInput>
  }

  export type HistoryScalarWhereInput = {
    AND?: HistoryScalarWhereInput | HistoryScalarWhereInput[]
    OR?: HistoryScalarWhereInput[]
    NOT?: HistoryScalarWhereInput | HistoryScalarWhereInput[]
    id?: UuidFilter<"History"> | string
    createdAt?: DateTimeFilter<"History"> | Date | string
    updatedAt?: DateTimeFilter<"History"> | Date | string
    userId?: UuidFilter<"History"> | string
    productId?: UuidNullableFilter<"History"> | string | null
    kind?: EnumHistoryKindFilter<"History"> | $Enums.HistoryKind
    status?: EnumHistoryStatusFilter<"History"> | $Enums.HistoryStatus
    amount?: DecimalFilter<"History"> | Decimal | DecimalJsLike | number | string
    quantity?: DecimalNullableFilter<"History"> | Decimal | DecimalJsLike | number | string | null
    externalRef?: StringNullableFilter<"History"> | string | null
    memo?: StringNullableFilter<"History"> | string | null
    requestedAt?: DateTimeFilter<"History"> | Date | string
    processedAt?: DateTimeNullableFilter<"History"> | Date | string | null
  }

  export type ProductCreateWithoutMetricsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    positions?: UserPositionCreateNestedManyWithoutProductInput
    histories?: HistoryCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutMetricsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    positions?: UserPositionUncheckedCreateNestedManyWithoutProductInput
    histories?: HistoryUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutMetricsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutMetricsInput, ProductUncheckedCreateWithoutMetricsInput>
  }

  export type ProductUpsertWithoutMetricsInput = {
    update: XOR<ProductUpdateWithoutMetricsInput, ProductUncheckedUpdateWithoutMetricsInput>
    create: XOR<ProductCreateWithoutMetricsInput, ProductUncheckedCreateWithoutMetricsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutMetricsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutMetricsInput, ProductUncheckedUpdateWithoutMetricsInput>
  }

  export type ProductUpdateWithoutMetricsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    positions?: UserPositionUpdateManyWithoutProductNestedInput
    histories?: HistoryUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutMetricsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    positions?: UserPositionUncheckedUpdateManyWithoutProductNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutProductNestedInput
  }

  export type UserCreateWithoutSupportInquiryInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSupportInquiryInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSupportInquiryInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSupportInquiryInput, UserUncheckedCreateWithoutSupportInquiryInput>
  }

  export type SupportFileCreateWithoutInquiryInput = {
    id?: string
    createdAt?: Date | string
    path: string
    name: string
    mime: string
    size: number
  }

  export type SupportFileUncheckedCreateWithoutInquiryInput = {
    id?: string
    createdAt?: Date | string
    path: string
    name: string
    mime: string
    size: number
  }

  export type SupportFileCreateOrConnectWithoutInquiryInput = {
    where: SupportFileWhereUniqueInput
    create: XOR<SupportFileCreateWithoutInquiryInput, SupportFileUncheckedCreateWithoutInquiryInput>
  }

  export type SupportFileCreateManyInquiryInputEnvelope = {
    data: SupportFileCreateManyInquiryInput | SupportFileCreateManyInquiryInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutSupportInquiryInput = {
    update: XOR<UserUpdateWithoutSupportInquiryInput, UserUncheckedUpdateWithoutSupportInquiryInput>
    create: XOR<UserCreateWithoutSupportInquiryInput, UserUncheckedCreateWithoutSupportInquiryInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSupportInquiryInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSupportInquiryInput, UserUncheckedUpdateWithoutSupportInquiryInput>
  }

  export type UserUpdateWithoutSupportInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSupportInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SupportFileUpsertWithWhereUniqueWithoutInquiryInput = {
    where: SupportFileWhereUniqueInput
    update: XOR<SupportFileUpdateWithoutInquiryInput, SupportFileUncheckedUpdateWithoutInquiryInput>
    create: XOR<SupportFileCreateWithoutInquiryInput, SupportFileUncheckedCreateWithoutInquiryInput>
  }

  export type SupportFileUpdateWithWhereUniqueWithoutInquiryInput = {
    where: SupportFileWhereUniqueInput
    data: XOR<SupportFileUpdateWithoutInquiryInput, SupportFileUncheckedUpdateWithoutInquiryInput>
  }

  export type SupportFileUpdateManyWithWhereWithoutInquiryInput = {
    where: SupportFileScalarWhereInput
    data: XOR<SupportFileUpdateManyMutationInput, SupportFileUncheckedUpdateManyWithoutInquiryInput>
  }

  export type SupportFileScalarWhereInput = {
    AND?: SupportFileScalarWhereInput | SupportFileScalarWhereInput[]
    OR?: SupportFileScalarWhereInput[]
    NOT?: SupportFileScalarWhereInput | SupportFileScalarWhereInput[]
    id?: UuidFilter<"SupportFile"> | string
    createdAt?: DateTimeFilter<"SupportFile"> | Date | string
    inquiryId?: UuidFilter<"SupportFile"> | string
    path?: StringFilter<"SupportFile"> | string
    name?: StringFilter<"SupportFile"> | string
    mime?: StringFilter<"SupportFile"> | string
    size?: IntFilter<"SupportFile"> | number
  }

  export type SupportInquiryCreateWithoutFilesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
    user: UserCreateNestedOneWithoutSupportInquiryInput
  }

  export type SupportInquiryUncheckedCreateWithoutFilesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
  }

  export type SupportInquiryCreateOrConnectWithoutFilesInput = {
    where: SupportInquiryWhereUniqueInput
    create: XOR<SupportInquiryCreateWithoutFilesInput, SupportInquiryUncheckedCreateWithoutFilesInput>
  }

  export type SupportInquiryUpsertWithoutFilesInput = {
    update: XOR<SupportInquiryUpdateWithoutFilesInput, SupportInquiryUncheckedUpdateWithoutFilesInput>
    create: XOR<SupportInquiryCreateWithoutFilesInput, SupportInquiryUncheckedCreateWithoutFilesInput>
    where?: SupportInquiryWhereInput
  }

  export type SupportInquiryUpdateToOneWithWhereWithoutFilesInput = {
    where?: SupportInquiryWhereInput
    data: XOR<SupportInquiryUpdateWithoutFilesInput, SupportInquiryUncheckedUpdateWithoutFilesInput>
  }

  export type SupportInquiryUpdateWithoutFilesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    user?: UserUpdateOneRequiredWithoutSupportInquiryNestedInput
  }

  export type SupportInquiryUncheckedUpdateWithoutFilesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type UserCreateWithoutRefereesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutRefereesInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutRefereesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRefereesInput, UserUncheckedCreateWithoutRefereesInput>
  }

  export type UserCreateWithoutReferrerInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    positions?: UserPositionCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutReferrerInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    positions?: UserPositionUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutReferrerInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutReferrerInput, UserUncheckedCreateWithoutReferrerInput>
  }

  export type UserCreateManyReferrerInputEnvelope = {
    data: UserCreateManyReferrerInput | UserCreateManyReferrerInput[]
    skipDuplicates?: boolean
  }

  export type BankAccountCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault?: boolean
    verifiedAt?: Date | string | null
  }

  export type BankAccountUncheckedCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault?: boolean
    verifiedAt?: Date | string | null
  }

  export type BankAccountCreateOrConnectWithoutUserInput = {
    where: BankAccountWhereUniqueInput
    create: XOR<BankAccountCreateWithoutUserInput, BankAccountUncheckedCreateWithoutUserInput>
  }

  export type BankAccountCreateManyUserInputEnvelope = {
    data: BankAccountCreateManyUserInput | BankAccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type UserPositionCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
    product: ProductCreateNestedOneWithoutPositionsInput
  }

  export type UserPositionUncheckedCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    productId: string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type UserPositionCreateOrConnectWithoutUserInput = {
    where: UserPositionWhereUniqueInput
    create: XOR<UserPositionCreateWithoutUserInput, UserPositionUncheckedCreateWithoutUserInput>
  }

  export type UserPositionCreateManyUserInputEnvelope = {
    data: UserPositionCreateManyUserInput | UserPositionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type HistoryCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
    product?: ProductCreateNestedOneWithoutHistoriesInput
  }

  export type HistoryUncheckedCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    productId?: string | null
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type HistoryCreateOrConnectWithoutUserInput = {
    where: HistoryWhereUniqueInput
    create: XOR<HistoryCreateWithoutUserInput, HistoryUncheckedCreateWithoutUserInput>
  }

  export type HistoryCreateManyUserInputEnvelope = {
    data: HistoryCreateManyUserInput | HistoryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type InquiryCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
    attachments?: InquiryAttachmentCreateNestedManyWithoutInquiryInput
  }

  export type InquiryUncheckedCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
    attachments?: InquiryAttachmentUncheckedCreateNestedManyWithoutInquiryInput
  }

  export type InquiryCreateOrConnectWithoutUserInput = {
    where: InquiryWhereUniqueInput
    create: XOR<InquiryCreateWithoutUserInput, InquiryUncheckedCreateWithoutUserInput>
  }

  export type InquiryCreateManyUserInputEnvelope = {
    data: InquiryCreateManyUserInput | InquiryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type MarketingConsentCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    policyVersion: string
    consented: boolean
    consentedAt?: Date | string
    ipAddress?: string | null
  }

  export type MarketingConsentUncheckedCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    policyVersion: string
    consented: boolean
    consentedAt?: Date | string
    ipAddress?: string | null
  }

  export type MarketingConsentCreateOrConnectWithoutUserInput = {
    where: MarketingConsentWhereUniqueInput
    create: XOR<MarketingConsentCreateWithoutUserInput, MarketingConsentUncheckedCreateWithoutUserInput>
  }

  export type MarketingConsentCreateManyUserInputEnvelope = {
    data: MarketingConsentCreateManyUserInput | MarketingConsentCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SupportInquiryCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
    files?: SupportFileCreateNestedManyWithoutInquiryInput
  }

  export type SupportInquiryUncheckedCreateWithoutUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
    files?: SupportFileUncheckedCreateNestedManyWithoutInquiryInput
  }

  export type SupportInquiryCreateOrConnectWithoutUserInput = {
    where: SupportInquiryWhereUniqueInput
    create: XOR<SupportInquiryCreateWithoutUserInput, SupportInquiryUncheckedCreateWithoutUserInput>
  }

  export type SupportInquiryCreateManyUserInputEnvelope = {
    data: SupportInquiryCreateManyUserInput | SupportInquiryCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutRefereesInput = {
    update: XOR<UserUpdateWithoutRefereesInput, UserUncheckedUpdateWithoutRefereesInput>
    create: XOR<UserCreateWithoutRefereesInput, UserUncheckedCreateWithoutRefereesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutRefereesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutRefereesInput, UserUncheckedUpdateWithoutRefereesInput>
  }

  export type UserUpdateWithoutRefereesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutRefereesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUpsertWithWhereUniqueWithoutReferrerInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutReferrerInput, UserUncheckedUpdateWithoutReferrerInput>
    create: XOR<UserCreateWithoutReferrerInput, UserUncheckedCreateWithoutReferrerInput>
  }

  export type UserUpdateWithWhereUniqueWithoutReferrerInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutReferrerInput, UserUncheckedUpdateWithoutReferrerInput>
  }

  export type UserUpdateManyWithWhereWithoutReferrerInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutReferrerInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: UuidFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    email?: StringFilter<"User"> | string
    role?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    phone?: StringFilter<"User"> | string
    marketingOptIn?: BoolFilter<"User"> | boolean
    emailVerifiedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    phoneVerifiedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    referralCode?: StringFilter<"User"> | string
    referrerId?: UuidNullableFilter<"User"> | string | null
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
  }

  export type BankAccountUpsertWithWhereUniqueWithoutUserInput = {
    where: BankAccountWhereUniqueInput
    update: XOR<BankAccountUpdateWithoutUserInput, BankAccountUncheckedUpdateWithoutUserInput>
    create: XOR<BankAccountCreateWithoutUserInput, BankAccountUncheckedCreateWithoutUserInput>
  }

  export type BankAccountUpdateWithWhereUniqueWithoutUserInput = {
    where: BankAccountWhereUniqueInput
    data: XOR<BankAccountUpdateWithoutUserInput, BankAccountUncheckedUpdateWithoutUserInput>
  }

  export type BankAccountUpdateManyWithWhereWithoutUserInput = {
    where: BankAccountScalarWhereInput
    data: XOR<BankAccountUpdateManyMutationInput, BankAccountUncheckedUpdateManyWithoutUserInput>
  }

  export type BankAccountScalarWhereInput = {
    AND?: BankAccountScalarWhereInput | BankAccountScalarWhereInput[]
    OR?: BankAccountScalarWhereInput[]
    NOT?: BankAccountScalarWhereInput | BankAccountScalarWhereInput[]
    id?: UuidFilter<"BankAccount"> | string
    createdAt?: DateTimeFilter<"BankAccount"> | Date | string
    updatedAt?: DateTimeFilter<"BankAccount"> | Date | string
    userId?: UuidFilter<"BankAccount"> | string
    bankName?: StringFilter<"BankAccount"> | string
    accountNumber?: StringFilter<"BankAccount"> | string
    holderName?: StringFilter<"BankAccount"> | string
    isDefault?: BoolFilter<"BankAccount"> | boolean
    verifiedAt?: DateTimeNullableFilter<"BankAccount"> | Date | string | null
  }

  export type UserPositionUpsertWithWhereUniqueWithoutUserInput = {
    where: UserPositionWhereUniqueInput
    update: XOR<UserPositionUpdateWithoutUserInput, UserPositionUncheckedUpdateWithoutUserInput>
    create: XOR<UserPositionCreateWithoutUserInput, UserPositionUncheckedCreateWithoutUserInput>
  }

  export type UserPositionUpdateWithWhereUniqueWithoutUserInput = {
    where: UserPositionWhereUniqueInput
    data: XOR<UserPositionUpdateWithoutUserInput, UserPositionUncheckedUpdateWithoutUserInput>
  }

  export type UserPositionUpdateManyWithWhereWithoutUserInput = {
    where: UserPositionScalarWhereInput
    data: XOR<UserPositionUpdateManyMutationInput, UserPositionUncheckedUpdateManyWithoutUserInput>
  }

  export type HistoryUpsertWithWhereUniqueWithoutUserInput = {
    where: HistoryWhereUniqueInput
    update: XOR<HistoryUpdateWithoutUserInput, HistoryUncheckedUpdateWithoutUserInput>
    create: XOR<HistoryCreateWithoutUserInput, HistoryUncheckedCreateWithoutUserInput>
  }

  export type HistoryUpdateWithWhereUniqueWithoutUserInput = {
    where: HistoryWhereUniqueInput
    data: XOR<HistoryUpdateWithoutUserInput, HistoryUncheckedUpdateWithoutUserInput>
  }

  export type HistoryUpdateManyWithWhereWithoutUserInput = {
    where: HistoryScalarWhereInput
    data: XOR<HistoryUpdateManyMutationInput, HistoryUncheckedUpdateManyWithoutUserInput>
  }

  export type InquiryUpsertWithWhereUniqueWithoutUserInput = {
    where: InquiryWhereUniqueInput
    update: XOR<InquiryUpdateWithoutUserInput, InquiryUncheckedUpdateWithoutUserInput>
    create: XOR<InquiryCreateWithoutUserInput, InquiryUncheckedCreateWithoutUserInput>
  }

  export type InquiryUpdateWithWhereUniqueWithoutUserInput = {
    where: InquiryWhereUniqueInput
    data: XOR<InquiryUpdateWithoutUserInput, InquiryUncheckedUpdateWithoutUserInput>
  }

  export type InquiryUpdateManyWithWhereWithoutUserInput = {
    where: InquiryScalarWhereInput
    data: XOR<InquiryUpdateManyMutationInput, InquiryUncheckedUpdateManyWithoutUserInput>
  }

  export type InquiryScalarWhereInput = {
    AND?: InquiryScalarWhereInput | InquiryScalarWhereInput[]
    OR?: InquiryScalarWhereInput[]
    NOT?: InquiryScalarWhereInput | InquiryScalarWhereInput[]
    id?: UuidFilter<"Inquiry"> | string
    createdAt?: DateTimeFilter<"Inquiry"> | Date | string
    updatedAt?: DateTimeFilter<"Inquiry"> | Date | string
    userId?: UuidNullableFilter<"Inquiry"> | string | null
    type?: EnumInquiryTypeFilter<"Inquiry"> | $Enums.InquiryType
    status?: EnumInquiryStatusFilter<"Inquiry"> | $Enums.InquiryStatus
    authorName?: StringFilter<"Inquiry"> | string
    phone?: StringFilter<"Inquiry"> | string
    title?: StringFilter<"Inquiry"> | string
    body?: StringFilter<"Inquiry"> | string
    assigneeId?: UuidNullableFilter<"Inquiry"> | string | null
  }

  export type MarketingConsentUpsertWithWhereUniqueWithoutUserInput = {
    where: MarketingConsentWhereUniqueInput
    update: XOR<MarketingConsentUpdateWithoutUserInput, MarketingConsentUncheckedUpdateWithoutUserInput>
    create: XOR<MarketingConsentCreateWithoutUserInput, MarketingConsentUncheckedCreateWithoutUserInput>
  }

  export type MarketingConsentUpdateWithWhereUniqueWithoutUserInput = {
    where: MarketingConsentWhereUniqueInput
    data: XOR<MarketingConsentUpdateWithoutUserInput, MarketingConsentUncheckedUpdateWithoutUserInput>
  }

  export type MarketingConsentUpdateManyWithWhereWithoutUserInput = {
    where: MarketingConsentScalarWhereInput
    data: XOR<MarketingConsentUpdateManyMutationInput, MarketingConsentUncheckedUpdateManyWithoutUserInput>
  }

  export type MarketingConsentScalarWhereInput = {
    AND?: MarketingConsentScalarWhereInput | MarketingConsentScalarWhereInput[]
    OR?: MarketingConsentScalarWhereInput[]
    NOT?: MarketingConsentScalarWhereInput | MarketingConsentScalarWhereInput[]
    id?: UuidFilter<"MarketingConsent"> | string
    createdAt?: DateTimeFilter<"MarketingConsent"> | Date | string
    userId?: UuidFilter<"MarketingConsent"> | string
    policyVersion?: StringFilter<"MarketingConsent"> | string
    consented?: BoolFilter<"MarketingConsent"> | boolean
    consentedAt?: DateTimeFilter<"MarketingConsent"> | Date | string
    ipAddress?: StringNullableFilter<"MarketingConsent"> | string | null
  }

  export type SupportInquiryUpsertWithWhereUniqueWithoutUserInput = {
    where: SupportInquiryWhereUniqueInput
    update: XOR<SupportInquiryUpdateWithoutUserInput, SupportInquiryUncheckedUpdateWithoutUserInput>
    create: XOR<SupportInquiryCreateWithoutUserInput, SupportInquiryUncheckedCreateWithoutUserInput>
  }

  export type SupportInquiryUpdateWithWhereUniqueWithoutUserInput = {
    where: SupportInquiryWhereUniqueInput
    data: XOR<SupportInquiryUpdateWithoutUserInput, SupportInquiryUncheckedUpdateWithoutUserInput>
  }

  export type SupportInquiryUpdateManyWithWhereWithoutUserInput = {
    where: SupportInquiryScalarWhereInput
    data: XOR<SupportInquiryUpdateManyMutationInput, SupportInquiryUncheckedUpdateManyWithoutUserInput>
  }

  export type SupportInquiryScalarWhereInput = {
    AND?: SupportInquiryScalarWhereInput | SupportInquiryScalarWhereInput[]
    OR?: SupportInquiryScalarWhereInput[]
    NOT?: SupportInquiryScalarWhereInput | SupportInquiryScalarWhereInput[]
    id?: UuidFilter<"SupportInquiry"> | string
    createdAt?: DateTimeFilter<"SupportInquiry"> | Date | string
    updatedAt?: DateTimeFilter<"SupportInquiry"> | Date | string
    userId?: UuidFilter<"SupportInquiry"> | string
    type?: EnumInquiryTypeFilter<"SupportInquiry"> | $Enums.InquiryType
    phone?: StringFilter<"SupportInquiry"> | string
    email?: StringFilter<"SupportInquiry"> | string
    writer?: StringFilter<"SupportInquiry"> | string
    title?: StringFilter<"SupportInquiry"> | string
    content?: StringFilter<"SupportInquiry"> | string
  }

  export type UserCreateWithoutPositionsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
    referrer?: UserCreateNestedOneWithoutRefereesInput
    referees?: UserCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountCreateNestedManyWithoutUserInput
    histories?: HistoryCreateNestedManyWithoutUserInput
    inquiries?: InquiryCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPositionsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    referrerId?: string | null
    deletedAt?: Date | string | null
    referees?: UserUncheckedCreateNestedManyWithoutReferrerInput
    bankAccounts?: BankAccountUncheckedCreateNestedManyWithoutUserInput
    histories?: HistoryUncheckedCreateNestedManyWithoutUserInput
    inquiries?: InquiryUncheckedCreateNestedManyWithoutUserInput
    marketingConsents?: MarketingConsentUncheckedCreateNestedManyWithoutUserInput
    SupportInquiry?: SupportInquiryUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPositionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPositionsInput, UserUncheckedCreateWithoutPositionsInput>
  }

  export type ProductCreateWithoutPositionsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyCreateNestedManyWithoutProductInput
    histories?: HistoryCreateNestedManyWithoutProductInput
  }

  export type ProductUncheckedCreateWithoutPositionsInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    name: string
    description: string
    isActive?: boolean
    displayOrder?: number
    totalBalance?: Decimal | DecimalJsLike | number | string | null
    roi?: Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUncheckedCreateNestedManyWithoutProductInput
    histories?: HistoryUncheckedCreateNestedManyWithoutProductInput
  }

  export type ProductCreateOrConnectWithoutPositionsInput = {
    where: ProductWhereUniqueInput
    create: XOR<ProductCreateWithoutPositionsInput, ProductUncheckedCreateWithoutPositionsInput>
  }

  export type UserUpsertWithoutPositionsInput = {
    update: XOR<UserUpdateWithoutPositionsInput, UserUncheckedUpdateWithoutPositionsInput>
    create: XOR<UserCreateWithoutPositionsInput, UserUncheckedCreateWithoutPositionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPositionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPositionsInput, UserUncheckedUpdateWithoutPositionsInput>
  }

  export type UserUpdateWithoutPositionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referrer?: UserUpdateOneWithoutRefereesNestedInput
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPositionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    referrerId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ProductUpsertWithoutPositionsInput = {
    update: XOR<ProductUpdateWithoutPositionsInput, ProductUncheckedUpdateWithoutPositionsInput>
    create: XOR<ProductCreateWithoutPositionsInput, ProductUncheckedCreateWithoutPositionsInput>
    where?: ProductWhereInput
  }

  export type ProductUpdateToOneWithWhereWithoutPositionsInput = {
    where?: ProductWhereInput
    data: XOR<ProductUpdateWithoutPositionsInput, ProductUncheckedUpdateWithoutPositionsInput>
  }

  export type ProductUpdateWithoutPositionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUpdateManyWithoutProductNestedInput
    histories?: HistoryUpdateManyWithoutProductNestedInput
  }

  export type ProductUncheckedUpdateWithoutPositionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    displayOrder?: IntFieldUpdateOperationsInput | number
    totalBalance?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    roi?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    metrics?: ProductMetricDailyUncheckedUpdateManyWithoutProductNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutProductNestedInput
  }

  export type InquiryAttachmentCreateManyInquiryInput = {
    id?: string
    fileName: string
    fileUrl: string
    fileSize?: number | null
    mimeType?: string | null
  }

  export type InquiryAttachmentUpdateWithoutInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquiryAttachmentUncheckedUpdateWithoutInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquiryAttachmentUncheckedUpdateManyWithoutInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    fileSize?: NullableIntFieldUpdateOperationsInput | number | null
    mimeType?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ProductMetricDailyCreateManyProductInput = {
    id?: string
    date: Date | string
    totalBalance: Decimal | DecimalJsLike | number | string
    roi: Decimal | DecimalJsLike | number | string
  }

  export type UserPositionCreateManyProductInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type HistoryCreateManyProductInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: string
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type ProductMetricDailyUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type ProductMetricDailyUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBalance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    roi?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    user?: UserUpdateOneRequiredWithoutPositionsNestedInput
  }

  export type UserPositionUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type HistoryUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutHistoriesNestedInput
  }

  export type HistoryUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type HistoryUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: StringFieldUpdateOperationsInput | string
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SupportFileCreateManyInquiryInput = {
    id?: string
    createdAt?: Date | string
    path: string
    name: string
    mime: string
    size: number
  }

  export type SupportFileUpdateWithoutInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
  }

  export type SupportFileUncheckedUpdateWithoutInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
  }

  export type SupportFileUncheckedUpdateManyWithoutInquiryInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    path?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    size?: IntFieldUpdateOperationsInput | number
  }

  export type UserCreateManyReferrerInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    email: string
    role?: string
    passwordHash: string
    name: string
    phone: string
    marketingOptIn?: boolean
    emailVerifiedAt?: Date | string | null
    phoneVerifiedAt?: Date | string | null
    referralCode: string
    deletedAt?: Date | string | null
  }

  export type BankAccountCreateManyUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    bankName: string
    accountNumber: string
    holderName: string
    isDefault?: boolean
    verifiedAt?: Date | string | null
  }

  export type UserPositionCreateManyUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    productId: string
    quantity: Decimal | DecimalJsLike | number | string
    amount: Decimal | DecimalJsLike | number | string
  }

  export type HistoryCreateManyUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    productId?: string | null
    kind: $Enums.HistoryKind
    status?: $Enums.HistoryStatus
    amount: Decimal | DecimalJsLike | number | string
    quantity?: Decimal | DecimalJsLike | number | string | null
    externalRef?: string | null
    memo?: string | null
    requestedAt?: Date | string
    processedAt?: Date | string | null
  }

  export type InquiryCreateManyUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    status?: $Enums.InquiryStatus
    authorName: string
    phone: string
    title: string
    body: string
    assigneeId?: string | null
  }

  export type MarketingConsentCreateManyUserInput = {
    id?: string
    createdAt?: Date | string
    policyVersion: string
    consented: boolean
    consentedAt?: Date | string
    ipAddress?: string | null
  }

  export type SupportInquiryCreateManyUserInput = {
    id?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    type: $Enums.InquiryType
    phone: string
    email: string
    writer: string
    title: string
    content: string
  }

  export type UserUpdateWithoutReferrerInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUpdateManyWithoutUserNestedInput
    positions?: UserPositionUpdateManyWithoutUserNestedInput
    histories?: HistoryUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutReferrerInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referees?: UserUncheckedUpdateManyWithoutReferrerNestedInput
    bankAccounts?: BankAccountUncheckedUpdateManyWithoutUserNestedInput
    positions?: UserPositionUncheckedUpdateManyWithoutUserNestedInput
    histories?: HistoryUncheckedUpdateManyWithoutUserNestedInput
    inquiries?: InquiryUncheckedUpdateManyWithoutUserNestedInput
    marketingConsents?: MarketingConsentUncheckedUpdateManyWithoutUserNestedInput
    SupportInquiry?: SupportInquiryUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutReferrerInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    email?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    marketingOptIn?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    referralCode?: StringFieldUpdateOperationsInput | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BankAccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BankAccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type BankAccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bankName?: StringFieldUpdateOperationsInput | string
    accountNumber?: StringFieldUpdateOperationsInput | string
    holderName?: StringFieldUpdateOperationsInput | string
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserPositionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    product?: ProductUpdateOneRequiredWithoutPositionsNestedInput
  }

  export type UserPositionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type UserPositionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type HistoryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    product?: ProductUpdateOneWithoutHistoriesNestedInput
  }

  export type HistoryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    productId?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type HistoryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    productId?: NullableStringFieldUpdateOperationsInput | string | null
    kind?: EnumHistoryKindFieldUpdateOperationsInput | $Enums.HistoryKind
    status?: EnumHistoryStatusFieldUpdateOperationsInput | $Enums.HistoryStatus
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quantity?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    externalRef?: NullableStringFieldUpdateOperationsInput | string | null
    memo?: NullableStringFieldUpdateOperationsInput | string | null
    requestedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type InquiryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    attachments?: InquiryAttachmentUpdateManyWithoutInquiryNestedInput
  }

  export type InquiryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
    attachments?: InquiryAttachmentUncheckedUpdateManyWithoutInquiryNestedInput
  }

  export type InquiryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    status?: EnumInquiryStatusFieldUpdateOperationsInput | $Enums.InquiryStatus
    authorName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    assigneeId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MarketingConsentUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MarketingConsentUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MarketingConsentUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    policyVersion?: StringFieldUpdateOperationsInput | string
    consented?: BoolFieldUpdateOperationsInput | boolean
    consentedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SupportInquiryUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    files?: SupportFileUpdateManyWithoutInquiryNestedInput
  }

  export type SupportInquiryUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    files?: SupportFileUncheckedUpdateManyWithoutInquiryNestedInput
  }

  export type SupportInquiryUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    type?: EnumInquiryTypeFieldUpdateOperationsInput | $Enums.InquiryType
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    writer?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}