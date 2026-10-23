
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Project
 * 
 */
export type Project = $Result.DefaultSelection<Prisma.$ProjectPayload>
/**
 * Model FurnitureType
 * 
 */
export type FurnitureType = $Result.DefaultSelection<Prisma.$FurnitureTypePayload>
/**
 * Model Design
 * 
 */
export type Design = $Result.DefaultSelection<Prisma.$DesignPayload>
/**
 * Model EditHistory
 * 
 */
export type EditHistory = $Result.DefaultSelection<Prisma.$EditHistoryPayload>
/**
 * Model MaterialBreakdown
 * 
 */
export type MaterialBreakdown = $Result.DefaultSelection<Prisma.$MaterialBreakdownPayload>
/**
 * Model CostEstimate
 * 
 */
export type CostEstimate = $Result.DefaultSelection<Prisma.$CostEstimatePayload>
/**
 * Model CreditTransaction
 * 
 */
export type CreditTransaction = $Result.DefaultSelection<Prisma.$CreditTransactionPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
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
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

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
   * `prisma.project`: Exposes CRUD operations for the **Project** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Projects
    * const projects = await prisma.project.findMany()
    * ```
    */
  get project(): Prisma.ProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.furnitureType`: Exposes CRUD operations for the **FurnitureType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FurnitureTypes
    * const furnitureTypes = await prisma.furnitureType.findMany()
    * ```
    */
  get furnitureType(): Prisma.FurnitureTypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.design`: Exposes CRUD operations for the **Design** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Designs
    * const designs = await prisma.design.findMany()
    * ```
    */
  get design(): Prisma.DesignDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.editHistory`: Exposes CRUD operations for the **EditHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EditHistories
    * const editHistories = await prisma.editHistory.findMany()
    * ```
    */
  get editHistory(): Prisma.EditHistoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.materialBreakdown`: Exposes CRUD operations for the **MaterialBreakdown** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MaterialBreakdowns
    * const materialBreakdowns = await prisma.materialBreakdown.findMany()
    * ```
    */
  get materialBreakdown(): Prisma.MaterialBreakdownDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.costEstimate`: Exposes CRUD operations for the **CostEstimate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CostEstimates
    * const costEstimates = await prisma.costEstimate.findMany()
    * ```
    */
  get costEstimate(): Prisma.CostEstimateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.creditTransaction`: Exposes CRUD operations for the **CreditTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CreditTransactions
    * const creditTransactions = await prisma.creditTransaction.findMany()
    * ```
    */
  get creditTransaction(): Prisma.CreditTransactionDelegate<ExtArgs, ClientOptions>;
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
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.9.1
   * Query Engine version: e922089b7d7502aff4249d5da3420f6fa55fc6ad
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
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
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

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
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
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
    User: 'User',
    Project: 'Project',
    FurnitureType: 'FurnitureType',
    Design: 'Design',
    EditHistory: 'EditHistory',
    MaterialBreakdown: 'MaterialBreakdown',
    CostEstimate: 'CostEstimate',
    CreditTransaction: 'CreditTransaction'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "project" | "furnitureType" | "design" | "editHistory" | "materialBreakdown" | "costEstimate" | "creditTransaction"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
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
      Project: {
        payload: Prisma.$ProjectPayload<ExtArgs>
        fields: Prisma.ProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findFirst: {
            args: Prisma.ProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          findMany: {
            args: Prisma.ProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          create: {
            args: Prisma.ProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          createMany: {
            args: Prisma.ProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          delete: {
            args: Prisma.ProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          update: {
            args: Prisma.ProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          deleteMany: {
            args: Prisma.ProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProjectUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>[]
          }
          upsert: {
            args: Prisma.ProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProjectPayload>
          }
          aggregate: {
            args: Prisma.ProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProject>
          }
          groupBy: {
            args: Prisma.ProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProjectCountArgs<ExtArgs>
            result: $Utils.Optional<ProjectCountAggregateOutputType> | number
          }
        }
      }
      FurnitureType: {
        payload: Prisma.$FurnitureTypePayload<ExtArgs>
        fields: Prisma.FurnitureTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FurnitureTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FurnitureTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>
          }
          findFirst: {
            args: Prisma.FurnitureTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FurnitureTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>
          }
          findMany: {
            args: Prisma.FurnitureTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>[]
          }
          create: {
            args: Prisma.FurnitureTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>
          }
          createMany: {
            args: Prisma.FurnitureTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FurnitureTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>[]
          }
          delete: {
            args: Prisma.FurnitureTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>
          }
          update: {
            args: Prisma.FurnitureTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>
          }
          deleteMany: {
            args: Prisma.FurnitureTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FurnitureTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FurnitureTypeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>[]
          }
          upsert: {
            args: Prisma.FurnitureTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FurnitureTypePayload>
          }
          aggregate: {
            args: Prisma.FurnitureTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFurnitureType>
          }
          groupBy: {
            args: Prisma.FurnitureTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<FurnitureTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.FurnitureTypeCountArgs<ExtArgs>
            result: $Utils.Optional<FurnitureTypeCountAggregateOutputType> | number
          }
        }
      }
      Design: {
        payload: Prisma.$DesignPayload<ExtArgs>
        fields: Prisma.DesignFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DesignFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DesignFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>
          }
          findFirst: {
            args: Prisma.DesignFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DesignFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>
          }
          findMany: {
            args: Prisma.DesignFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>[]
          }
          create: {
            args: Prisma.DesignCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>
          }
          createMany: {
            args: Prisma.DesignCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DesignCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>[]
          }
          delete: {
            args: Prisma.DesignDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>
          }
          update: {
            args: Prisma.DesignUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>
          }
          deleteMany: {
            args: Prisma.DesignDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DesignUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DesignUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>[]
          }
          upsert: {
            args: Prisma.DesignUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignPayload>
          }
          aggregate: {
            args: Prisma.DesignAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDesign>
          }
          groupBy: {
            args: Prisma.DesignGroupByArgs<ExtArgs>
            result: $Utils.Optional<DesignGroupByOutputType>[]
          }
          count: {
            args: Prisma.DesignCountArgs<ExtArgs>
            result: $Utils.Optional<DesignCountAggregateOutputType> | number
          }
        }
      }
      EditHistory: {
        payload: Prisma.$EditHistoryPayload<ExtArgs>
        fields: Prisma.EditHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EditHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EditHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>
          }
          findFirst: {
            args: Prisma.EditHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EditHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>
          }
          findMany: {
            args: Prisma.EditHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>[]
          }
          create: {
            args: Prisma.EditHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>
          }
          createMany: {
            args: Prisma.EditHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EditHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>[]
          }
          delete: {
            args: Prisma.EditHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>
          }
          update: {
            args: Prisma.EditHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>
          }
          deleteMany: {
            args: Prisma.EditHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EditHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EditHistoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>[]
          }
          upsert: {
            args: Prisma.EditHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EditHistoryPayload>
          }
          aggregate: {
            args: Prisma.EditHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEditHistory>
          }
          groupBy: {
            args: Prisma.EditHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<EditHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.EditHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<EditHistoryCountAggregateOutputType> | number
          }
        }
      }
      MaterialBreakdown: {
        payload: Prisma.$MaterialBreakdownPayload<ExtArgs>
        fields: Prisma.MaterialBreakdownFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MaterialBreakdownFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MaterialBreakdownFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>
          }
          findFirst: {
            args: Prisma.MaterialBreakdownFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MaterialBreakdownFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>
          }
          findMany: {
            args: Prisma.MaterialBreakdownFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>[]
          }
          create: {
            args: Prisma.MaterialBreakdownCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>
          }
          createMany: {
            args: Prisma.MaterialBreakdownCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MaterialBreakdownCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>[]
          }
          delete: {
            args: Prisma.MaterialBreakdownDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>
          }
          update: {
            args: Prisma.MaterialBreakdownUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>
          }
          deleteMany: {
            args: Prisma.MaterialBreakdownDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MaterialBreakdownUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MaterialBreakdownUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>[]
          }
          upsert: {
            args: Prisma.MaterialBreakdownUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialBreakdownPayload>
          }
          aggregate: {
            args: Prisma.MaterialBreakdownAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMaterialBreakdown>
          }
          groupBy: {
            args: Prisma.MaterialBreakdownGroupByArgs<ExtArgs>
            result: $Utils.Optional<MaterialBreakdownGroupByOutputType>[]
          }
          count: {
            args: Prisma.MaterialBreakdownCountArgs<ExtArgs>
            result: $Utils.Optional<MaterialBreakdownCountAggregateOutputType> | number
          }
        }
      }
      CostEstimate: {
        payload: Prisma.$CostEstimatePayload<ExtArgs>
        fields: Prisma.CostEstimateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CostEstimateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CostEstimateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>
          }
          findFirst: {
            args: Prisma.CostEstimateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CostEstimateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>
          }
          findMany: {
            args: Prisma.CostEstimateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>[]
          }
          create: {
            args: Prisma.CostEstimateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>
          }
          createMany: {
            args: Prisma.CostEstimateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CostEstimateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>[]
          }
          delete: {
            args: Prisma.CostEstimateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>
          }
          update: {
            args: Prisma.CostEstimateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>
          }
          deleteMany: {
            args: Prisma.CostEstimateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CostEstimateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CostEstimateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>[]
          }
          upsert: {
            args: Prisma.CostEstimateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostEstimatePayload>
          }
          aggregate: {
            args: Prisma.CostEstimateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCostEstimate>
          }
          groupBy: {
            args: Prisma.CostEstimateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CostEstimateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CostEstimateCountArgs<ExtArgs>
            result: $Utils.Optional<CostEstimateCountAggregateOutputType> | number
          }
        }
      }
      CreditTransaction: {
        payload: Prisma.$CreditTransactionPayload<ExtArgs>
        fields: Prisma.CreditTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CreditTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CreditTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>
          }
          findFirst: {
            args: Prisma.CreditTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CreditTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>
          }
          findMany: {
            args: Prisma.CreditTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>[]
          }
          create: {
            args: Prisma.CreditTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>
          }
          createMany: {
            args: Prisma.CreditTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CreditTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>[]
          }
          delete: {
            args: Prisma.CreditTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>
          }
          update: {
            args: Prisma.CreditTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>
          }
          deleteMany: {
            args: Prisma.CreditTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CreditTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CreditTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>[]
          }
          upsert: {
            args: Prisma.CreditTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CreditTransactionPayload>
          }
          aggregate: {
            args: Prisma.CreditTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCreditTransaction>
          }
          groupBy: {
            args: Prisma.CreditTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<CreditTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.CreditTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<CreditTransactionCountAggregateOutputType> | number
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
     * Read more in our [docs](https://pris.ly/d/logging).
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
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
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
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    project?: ProjectOmit
    furnitureType?: FurnitureTypeOmit
    design?: DesignOmit
    editHistory?: EditHistoryOmit
    materialBreakdown?: MaterialBreakdownOmit
    costEstimate?: CostEstimateOmit
    creditTransaction?: CreditTransactionOmit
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
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    projects: number
    creditTransactions: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projects?: boolean | UserCountOutputTypeCountProjectsArgs
    creditTransactions?: boolean | UserCountOutputTypeCountCreditTransactionsArgs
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
  export type UserCountOutputTypeCountProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCreditTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CreditTransactionWhereInput
  }


  /**
   * Count Type ProjectCountOutputType
   */

  export type ProjectCountOutputType = {
    designs: number
    costEstimates: number
  }

  export type ProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    designs?: boolean | ProjectCountOutputTypeCountDesignsArgs
    costEstimates?: boolean | ProjectCountOutputTypeCountCostEstimatesArgs
  }

  // Custom InputTypes
  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProjectCountOutputType
     */
    select?: ProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountDesignsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignWhereInput
  }

  /**
   * ProjectCountOutputType without action
   */
  export type ProjectCountOutputTypeCountCostEstimatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostEstimateWhereInput
  }


  /**
   * Count Type DesignCountOutputType
   */

  export type DesignCountOutputType = {
    editHistory: number
    materialBreakdown: number
  }

  export type DesignCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    editHistory?: boolean | DesignCountOutputTypeCountEditHistoryArgs
    materialBreakdown?: boolean | DesignCountOutputTypeCountMaterialBreakdownArgs
  }

  // Custom InputTypes
  /**
   * DesignCountOutputType without action
   */
  export type DesignCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignCountOutputType
     */
    select?: DesignCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DesignCountOutputType without action
   */
  export type DesignCountOutputTypeCountEditHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EditHistoryWhereInput
  }

  /**
   * DesignCountOutputType without action
   */
  export type DesignCountOutputTypeCountMaterialBreakdownArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaterialBreakdownWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    creditBalance: number | null
    labourRate: number | null
    deliveryWithinPrice: number | null
    deliveryOutsidePrice: number | null
    overheadPercent: number | null
    profitMarginPercent: number | null
  }

  export type UserSumAggregateOutputType = {
    creditBalance: number | null
    labourRate: number | null
    deliveryWithinPrice: number | null
    deliveryOutsidePrice: number | null
    overheadPercent: number | null
    profitMarginPercent: number | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    fullName: string | null
    businessName: string | null
    createdAt: Date | null
    creditBalance: number | null
    isAdmin: boolean | null
    hub: string | null
    city: string | null
    hasSetHub: boolean | null
    labourRate: number | null
    deliveryWithinPrice: number | null
    deliveryOutsidePrice: number | null
    overheadPercent: number | null
    profitMarginPercent: number | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    fullName: string | null
    businessName: string | null
    createdAt: Date | null
    creditBalance: number | null
    isAdmin: boolean | null
    hub: string | null
    city: string | null
    hasSetHub: boolean | null
    labourRate: number | null
    deliveryWithinPrice: number | null
    deliveryOutsidePrice: number | null
    overheadPercent: number | null
    profitMarginPercent: number | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    fullName: number
    businessName: number
    createdAt: number
    creditBalance: number
    isAdmin: number
    hub: number
    city: number
    hasSetHub: number
    labourRate: number
    deliveryWithinPrice: number
    deliveryOutsidePrice: number
    overheadPercent: number
    profitMarginPercent: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    creditBalance?: true
    labourRate?: true
    deliveryWithinPrice?: true
    deliveryOutsidePrice?: true
    overheadPercent?: true
    profitMarginPercent?: true
  }

  export type UserSumAggregateInputType = {
    creditBalance?: true
    labourRate?: true
    deliveryWithinPrice?: true
    deliveryOutsidePrice?: true
    overheadPercent?: true
    profitMarginPercent?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    fullName?: true
    businessName?: true
    createdAt?: true
    creditBalance?: true
    isAdmin?: true
    hub?: true
    city?: true
    hasSetHub?: true
    labourRate?: true
    deliveryWithinPrice?: true
    deliveryOutsidePrice?: true
    overheadPercent?: true
    profitMarginPercent?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    fullName?: true
    businessName?: true
    createdAt?: true
    creditBalance?: true
    isAdmin?: true
    hub?: true
    city?: true
    hasSetHub?: true
    labourRate?: true
    deliveryWithinPrice?: true
    deliveryOutsidePrice?: true
    overheadPercent?: true
    profitMarginPercent?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    fullName?: true
    businessName?: true
    createdAt?: true
    creditBalance?: true
    isAdmin?: true
    hub?: true
    city?: true
    hasSetHub?: true
    labourRate?: true
    deliveryWithinPrice?: true
    deliveryOutsidePrice?: true
    overheadPercent?: true
    profitMarginPercent?: true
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
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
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
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string
    fullName: string | null
    businessName: string | null
    createdAt: Date
    creditBalance: number
    isAdmin: boolean
    hub: string | null
    city: string | null
    hasSetHub: boolean
    labourRate: number | null
    deliveryWithinPrice: number | null
    deliveryOutsidePrice: number | null
    overheadPercent: number | null
    profitMarginPercent: number | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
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
    email?: boolean
    password?: boolean
    fullName?: boolean
    businessName?: boolean
    createdAt?: boolean
    creditBalance?: boolean
    isAdmin?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    labourRate?: boolean
    deliveryWithinPrice?: boolean
    deliveryOutsidePrice?: boolean
    overheadPercent?: boolean
    profitMarginPercent?: boolean
    projects?: boolean | User$projectsArgs<ExtArgs>
    creditTransactions?: boolean | User$creditTransactionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    fullName?: boolean
    businessName?: boolean
    createdAt?: boolean
    creditBalance?: boolean
    isAdmin?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    labourRate?: boolean
    deliveryWithinPrice?: boolean
    deliveryOutsidePrice?: boolean
    overheadPercent?: boolean
    profitMarginPercent?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    fullName?: boolean
    businessName?: boolean
    createdAt?: boolean
    creditBalance?: boolean
    isAdmin?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    labourRate?: boolean
    deliveryWithinPrice?: boolean
    deliveryOutsidePrice?: boolean
    overheadPercent?: boolean
    profitMarginPercent?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    fullName?: boolean
    businessName?: boolean
    createdAt?: boolean
    creditBalance?: boolean
    isAdmin?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    labourRate?: boolean
    deliveryWithinPrice?: boolean
    deliveryOutsidePrice?: boolean
    overheadPercent?: boolean
    profitMarginPercent?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "fullName" | "businessName" | "createdAt" | "creditBalance" | "isAdmin" | "hub" | "city" | "hasSetHub" | "labourRate" | "deliveryWithinPrice" | "deliveryOutsidePrice" | "overheadPercent" | "profitMarginPercent", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    projects?: boolean | User$projectsArgs<ExtArgs>
    creditTransactions?: boolean | User$creditTransactionsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      projects: Prisma.$ProjectPayload<ExtArgs>[]
      creditTransactions: Prisma.$CreditTransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      fullName: string | null
      businessName: string | null
      createdAt: Date
      creditBalance: number
      isAdmin: boolean
      hub: string | null
      city: string | null
      hasSetHub: boolean
      labourRate: number | null
      deliveryWithinPrice: number | null
      deliveryOutsidePrice: number | null
      overheadPercent: number | null
      profitMarginPercent: number | null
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
    projects<T extends User$projectsArgs<ExtArgs> = {}>(args?: Subset<T, User$projectsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    creditTransactions<T extends User$creditTransactionsArgs<ExtArgs> = {}>(args?: Subset<T, User$creditTransactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly fullName: FieldRef<"User", 'String'>
    readonly businessName: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly creditBalance: FieldRef<"User", 'Int'>
    readonly isAdmin: FieldRef<"User", 'Boolean'>
    readonly hub: FieldRef<"User", 'String'>
    readonly city: FieldRef<"User", 'String'>
    readonly hasSetHub: FieldRef<"User", 'Boolean'>
    readonly labourRate: FieldRef<"User", 'Float'>
    readonly deliveryWithinPrice: FieldRef<"User", 'Float'>
    readonly deliveryOutsidePrice: FieldRef<"User", 'Float'>
    readonly overheadPercent: FieldRef<"User", 'Float'>
    readonly profitMarginPercent: FieldRef<"User", 'Float'>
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
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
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
   * User.projects
   */
  export type User$projectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    cursor?: ProjectWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * User.creditTransactions
   */
  export type User$creditTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    where?: CreditTransactionWhereInput
    orderBy?: CreditTransactionOrderByWithRelationInput | CreditTransactionOrderByWithRelationInput[]
    cursor?: CreditTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CreditTransactionScalarFieldEnum | CreditTransactionScalarFieldEnum[]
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
   * Model Project
   */

  export type AggregateProject = {
    _count: ProjectCountAggregateOutputType | null
    _avg: ProjectAvgAggregateOutputType | null
    _sum: ProjectSumAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  export type ProjectAvgAggregateOutputType = {
    projectNumber: number | null
    roomWidth: number | null
    roomHeight: number | null
    roomDepth: number | null
  }

  export type ProjectSumAggregateOutputType = {
    projectNumber: number | null
    roomWidth: number | null
    roomHeight: number | null
    roomDepth: number | null
  }

  export type ProjectMinAggregateOutputType = {
    id: string | null
    ownerId: string | null
    clientName: string | null
    projectName: string | null
    projectNumber: number | null
    furnitureType: string | null
    material: string | null
    roomWidth: number | null
    roomHeight: number | null
    roomDepth: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectMaxAggregateOutputType = {
    id: string | null
    ownerId: string | null
    clientName: string | null
    projectName: string | null
    projectNumber: number | null
    furnitureType: string | null
    material: string | null
    roomWidth: number | null
    roomHeight: number | null
    roomDepth: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProjectCountAggregateOutputType = {
    id: number
    ownerId: number
    clientName: number
    projectName: number
    projectNumber: number
    furnitureType: number
    material: number
    roomWidth: number
    roomHeight: number
    roomDepth: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProjectAvgAggregateInputType = {
    projectNumber?: true
    roomWidth?: true
    roomHeight?: true
    roomDepth?: true
  }

  export type ProjectSumAggregateInputType = {
    projectNumber?: true
    roomWidth?: true
    roomHeight?: true
    roomDepth?: true
  }

  export type ProjectMinAggregateInputType = {
    id?: true
    ownerId?: true
    clientName?: true
    projectName?: true
    projectNumber?: true
    furnitureType?: true
    material?: true
    roomWidth?: true
    roomHeight?: true
    roomDepth?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectMaxAggregateInputType = {
    id?: true
    ownerId?: true
    clientName?: true
    projectName?: true
    projectNumber?: true
    furnitureType?: true
    material?: true
    roomWidth?: true
    roomHeight?: true
    roomDepth?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProjectCountAggregateInputType = {
    id?: true
    ownerId?: true
    clientName?: true
    projectName?: true
    projectNumber?: true
    furnitureType?: true
    material?: true
    roomWidth?: true
    roomHeight?: true
    roomDepth?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Project to aggregate.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Projects
    **/
    _count?: true | ProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProjectAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProjectSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProjectMaxAggregateInputType
  }

  export type GetProjectAggregateType<T extends ProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProject[P]>
      : GetScalarType<T[P], AggregateProject[P]>
  }




  export type ProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProjectWhereInput
    orderBy?: ProjectOrderByWithAggregationInput | ProjectOrderByWithAggregationInput[]
    by: ProjectScalarFieldEnum[] | ProjectScalarFieldEnum
    having?: ProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProjectCountAggregateInputType | true
    _avg?: ProjectAvgAggregateInputType
    _sum?: ProjectSumAggregateInputType
    _min?: ProjectMinAggregateInputType
    _max?: ProjectMaxAggregateInputType
  }

  export type ProjectGroupByOutputType = {
    id: string
    ownerId: string
    clientName: string | null
    projectName: string | null
    projectNumber: number
    furnitureType: string | null
    material: string | null
    roomWidth: number | null
    roomHeight: number | null
    roomDepth: number | null
    status: string
    createdAt: Date
    updatedAt: Date
    _count: ProjectCountAggregateOutputType | null
    _avg: ProjectAvgAggregateOutputType | null
    _sum: ProjectSumAggregateOutputType | null
    _min: ProjectMinAggregateOutputType | null
    _max: ProjectMaxAggregateOutputType | null
  }

  type GetProjectGroupByPayload<T extends ProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProjectGroupByOutputType[P]>
            : GetScalarType<T[P], ProjectGroupByOutputType[P]>
        }
      >
    >


  export type ProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    clientName?: boolean
    projectName?: boolean
    projectNumber?: boolean
    furnitureType?: boolean
    material?: boolean
    roomWidth?: boolean
    roomHeight?: boolean
    roomDepth?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | UserDefaultArgs<ExtArgs>
    designs?: boolean | Project$designsArgs<ExtArgs>
    costEstimates?: boolean | Project$costEstimatesArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    clientName?: boolean
    projectName?: boolean
    projectNumber?: boolean
    furnitureType?: boolean
    material?: boolean
    roomWidth?: boolean
    roomHeight?: boolean
    roomDepth?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ownerId?: boolean
    clientName?: boolean
    projectName?: boolean
    projectNumber?: boolean
    furnitureType?: boolean
    material?: boolean
    roomWidth?: boolean
    roomHeight?: boolean
    roomDepth?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["project"]>

  export type ProjectSelectScalar = {
    id?: boolean
    ownerId?: boolean
    clientName?: boolean
    projectName?: boolean
    projectNumber?: boolean
    furnitureType?: boolean
    material?: boolean
    roomWidth?: boolean
    roomHeight?: boolean
    roomDepth?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ownerId" | "clientName" | "projectName" | "projectNumber" | "furnitureType" | "material" | "roomWidth" | "roomHeight" | "roomDepth" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["project"]>
  export type ProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | UserDefaultArgs<ExtArgs>
    designs?: boolean | Project$designsArgs<ExtArgs>
    costEstimates?: boolean | Project$costEstimatesArgs<ExtArgs>
    _count?: boolean | ProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProjectIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Project"
    objects: {
      owner: Prisma.$UserPayload<ExtArgs>
      designs: Prisma.$DesignPayload<ExtArgs>[]
      costEstimates: Prisma.$CostEstimatePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ownerId: string
      clientName: string | null
      projectName: string | null
      projectNumber: number
      furnitureType: string | null
      material: string | null
      roomWidth: number | null
      roomHeight: number | null
      roomDepth: number | null
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["project"]>
    composites: {}
  }

  type ProjectGetPayload<S extends boolean | null | undefined | ProjectDefaultArgs> = $Result.GetResult<Prisma.$ProjectPayload, S>

  type ProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProjectCountAggregateInputType | true
    }

  export interface ProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Project'], meta: { name: 'Project' } }
    /**
     * Find zero or one Project that matches the filter.
     * @param {ProjectFindUniqueArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProjectFindUniqueArgs>(args: SelectSubset<T, ProjectFindUniqueArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Project that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProjectFindUniqueOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, ProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Project that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProjectFindFirstArgs>(args?: SelectSubset<T, ProjectFindFirstArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Project that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindFirstOrThrowArgs} args - Arguments to find a Project
     * @example
     * // Get one Project
     * const project = await prisma.project.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, ProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Projects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Projects
     * const projects = await prisma.project.findMany()
     * 
     * // Get first 10 Projects
     * const projects = await prisma.project.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const projectWithIdOnly = await prisma.project.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProjectFindManyArgs>(args?: SelectSubset<T, ProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Project.
     * @param {ProjectCreateArgs} args - Arguments to create a Project.
     * @example
     * // Create one Project
     * const Project = await prisma.project.create({
     *   data: {
     *     // ... data to create a Project
     *   }
     * })
     * 
     */
    create<T extends ProjectCreateArgs>(args: SelectSubset<T, ProjectCreateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Projects.
     * @param {ProjectCreateManyArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProjectCreateManyArgs>(args?: SelectSubset<T, ProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Projects and returns the data saved in the database.
     * @param {ProjectCreateManyAndReturnArgs} args - Arguments to create many Projects.
     * @example
     * // Create many Projects
     * const project = await prisma.project.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Projects and only return the `id`
     * const projectWithIdOnly = await prisma.project.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, ProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Project.
     * @param {ProjectDeleteArgs} args - Arguments to delete one Project.
     * @example
     * // Delete one Project
     * const Project = await prisma.project.delete({
     *   where: {
     *     // ... filter to delete one Project
     *   }
     * })
     * 
     */
    delete<T extends ProjectDeleteArgs>(args: SelectSubset<T, ProjectDeleteArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Project.
     * @param {ProjectUpdateArgs} args - Arguments to update one Project.
     * @example
     * // Update one Project
     * const project = await prisma.project.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProjectUpdateArgs>(args: SelectSubset<T, ProjectUpdateArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Projects.
     * @param {ProjectDeleteManyArgs} args - Arguments to filter Projects to delete.
     * @example
     * // Delete a few Projects
     * const { count } = await prisma.project.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProjectDeleteManyArgs>(args?: SelectSubset<T, ProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Projects
     * const project = await prisma.project.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProjectUpdateManyArgs>(args: SelectSubset<T, ProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Projects and returns the data updated in the database.
     * @param {ProjectUpdateManyAndReturnArgs} args - Arguments to update many Projects.
     * @example
     * // Update many Projects
     * const project = await prisma.project.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Projects and only return the `id`
     * const projectWithIdOnly = await prisma.project.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProjectUpdateManyAndReturnArgs>(args: SelectSubset<T, ProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Project.
     * @param {ProjectUpsertArgs} args - Arguments to update or create a Project.
     * @example
     * // Update or create a Project
     * const project = await prisma.project.upsert({
     *   create: {
     *     // ... data to create a Project
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Project we want to update
     *   }
     * })
     */
    upsert<T extends ProjectUpsertArgs>(args: SelectSubset<T, ProjectUpsertArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Projects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectCountArgs} args - Arguments to filter Projects to count.
     * @example
     * // Count the number of Projects
     * const count = await prisma.project.count({
     *   where: {
     *     // ... the filter for the Projects we want to count
     *   }
     * })
    **/
    count<T extends ProjectCountArgs>(
      args?: Subset<T, ProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProjectAggregateArgs>(args: Subset<T, ProjectAggregateArgs>): Prisma.PrismaPromise<GetProjectAggregateType<T>>

    /**
     * Group by Project.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProjectGroupByArgs} args - Group by arguments.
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
      T extends ProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProjectGroupByArgs['orderBy'] }
        : { orderBy?: ProjectGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Project model
   */
  readonly fields: ProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Project.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    owner<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    designs<T extends Project$designsArgs<ExtArgs> = {}>(args?: Subset<T, Project$designsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    costEstimates<T extends Project$costEstimatesArgs<ExtArgs> = {}>(args?: Subset<T, Project$costEstimatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Project model
   */
  interface ProjectFieldRefs {
    readonly id: FieldRef<"Project", 'String'>
    readonly ownerId: FieldRef<"Project", 'String'>
    readonly clientName: FieldRef<"Project", 'String'>
    readonly projectName: FieldRef<"Project", 'String'>
    readonly projectNumber: FieldRef<"Project", 'Int'>
    readonly furnitureType: FieldRef<"Project", 'String'>
    readonly material: FieldRef<"Project", 'String'>
    readonly roomWidth: FieldRef<"Project", 'Float'>
    readonly roomHeight: FieldRef<"Project", 'Float'>
    readonly roomDepth: FieldRef<"Project", 'Float'>
    readonly status: FieldRef<"Project", 'String'>
    readonly createdAt: FieldRef<"Project", 'DateTime'>
    readonly updatedAt: FieldRef<"Project", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Project findUnique
   */
  export type ProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findUniqueOrThrow
   */
  export type ProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project findFirst
   */
  export type ProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findFirstOrThrow
   */
  export type ProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Project to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project findMany
   */
  export type ProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter, which Projects to fetch.
     */
    where?: ProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Projects to fetch.
     */
    orderBy?: ProjectOrderByWithRelationInput | ProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Projects.
     */
    cursor?: ProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Projects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Projects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Projects.
     */
    distinct?: ProjectScalarFieldEnum | ProjectScalarFieldEnum[]
  }

  /**
   * Project create
   */
  export type ProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a Project.
     */
    data: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
  }

  /**
   * Project createMany
   */
  export type ProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Project createManyAndReturn
   */
  export type ProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * The data used to create many Projects.
     */
    data: ProjectCreateManyInput | ProjectCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Project update
   */
  export type ProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a Project.
     */
    data: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
    /**
     * Choose, which Project to update.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project updateMany
   */
  export type ProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Projects.
     */
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyInput>
    /**
     * Filter which Projects to update
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to update.
     */
    limit?: number
  }

  /**
   * Project updateManyAndReturn
   */
  export type ProjectUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * The data used to update Projects.
     */
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyInput>
    /**
     * Filter which Projects to update
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Project upsert
   */
  export type ProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the Project to update in case it exists.
     */
    where: ProjectWhereUniqueInput
    /**
     * In case the Project found by the `where` argument doesn't exist, create a new Project with this data.
     */
    create: XOR<ProjectCreateInput, ProjectUncheckedCreateInput>
    /**
     * In case the Project was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProjectUpdateInput, ProjectUncheckedUpdateInput>
  }

  /**
   * Project delete
   */
  export type ProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
    /**
     * Filter which Project to delete.
     */
    where: ProjectWhereUniqueInput
  }

  /**
   * Project deleteMany
   */
  export type ProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Projects to delete
     */
    where?: ProjectWhereInput
    /**
     * Limit how many Projects to delete.
     */
    limit?: number
  }

  /**
   * Project.designs
   */
  export type Project$designsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    where?: DesignWhereInput
    orderBy?: DesignOrderByWithRelationInput | DesignOrderByWithRelationInput[]
    cursor?: DesignWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DesignScalarFieldEnum | DesignScalarFieldEnum[]
  }

  /**
   * Project.costEstimates
   */
  export type Project$costEstimatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    where?: CostEstimateWhereInput
    orderBy?: CostEstimateOrderByWithRelationInput | CostEstimateOrderByWithRelationInput[]
    cursor?: CostEstimateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CostEstimateScalarFieldEnum | CostEstimateScalarFieldEnum[]
  }

  /**
   * Project without action
   */
  export type ProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Project
     */
    select?: ProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Project
     */
    omit?: ProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProjectInclude<ExtArgs> | null
  }


  /**
   * Model FurnitureType
   */

  export type AggregateFurnitureType = {
    _count: FurnitureTypeCountAggregateOutputType | null
    _avg: FurnitureTypeAvgAggregateOutputType | null
    _sum: FurnitureTypeSumAggregateOutputType | null
    _min: FurnitureTypeMinAggregateOutputType | null
    _max: FurnitureTypeMaxAggregateOutputType | null
  }

  export type FurnitureTypeAvgAggregateOutputType = {
    minWidth: number | null
    maxWidth: number | null
    minHeight: number | null
    maxHeight: number | null
    minDepth: number | null
    maxDepth: number | null
  }

  export type FurnitureTypeSumAggregateOutputType = {
    minWidth: number | null
    maxWidth: number | null
    minHeight: number | null
    maxHeight: number | null
    minDepth: number | null
    maxDepth: number | null
  }

  export type FurnitureTypeMinAggregateOutputType = {
    id: string | null
    name: string | null
    category: string | null
    minWidth: number | null
    maxWidth: number | null
    minHeight: number | null
    maxHeight: number | null
    minDepth: number | null
    maxDepth: number | null
  }

  export type FurnitureTypeMaxAggregateOutputType = {
    id: string | null
    name: string | null
    category: string | null
    minWidth: number | null
    maxWidth: number | null
    minHeight: number | null
    maxHeight: number | null
    minDepth: number | null
    maxDepth: number | null
  }

  export type FurnitureTypeCountAggregateOutputType = {
    id: number
    name: number
    category: number
    validMaterials: number
    minWidth: number
    maxWidth: number
    minHeight: number
    maxHeight: number
    minDepth: number
    maxDepth: number
    _all: number
  }


  export type FurnitureTypeAvgAggregateInputType = {
    minWidth?: true
    maxWidth?: true
    minHeight?: true
    maxHeight?: true
    minDepth?: true
    maxDepth?: true
  }

  export type FurnitureTypeSumAggregateInputType = {
    minWidth?: true
    maxWidth?: true
    minHeight?: true
    maxHeight?: true
    minDepth?: true
    maxDepth?: true
  }

  export type FurnitureTypeMinAggregateInputType = {
    id?: true
    name?: true
    category?: true
    minWidth?: true
    maxWidth?: true
    minHeight?: true
    maxHeight?: true
    minDepth?: true
    maxDepth?: true
  }

  export type FurnitureTypeMaxAggregateInputType = {
    id?: true
    name?: true
    category?: true
    minWidth?: true
    maxWidth?: true
    minHeight?: true
    maxHeight?: true
    minDepth?: true
    maxDepth?: true
  }

  export type FurnitureTypeCountAggregateInputType = {
    id?: true
    name?: true
    category?: true
    validMaterials?: true
    minWidth?: true
    maxWidth?: true
    minHeight?: true
    maxHeight?: true
    minDepth?: true
    maxDepth?: true
    _all?: true
  }

  export type FurnitureTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FurnitureType to aggregate.
     */
    where?: FurnitureTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FurnitureTypes to fetch.
     */
    orderBy?: FurnitureTypeOrderByWithRelationInput | FurnitureTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FurnitureTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FurnitureTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FurnitureTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FurnitureTypes
    **/
    _count?: true | FurnitureTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FurnitureTypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FurnitureTypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FurnitureTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FurnitureTypeMaxAggregateInputType
  }

  export type GetFurnitureTypeAggregateType<T extends FurnitureTypeAggregateArgs> = {
        [P in keyof T & keyof AggregateFurnitureType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFurnitureType[P]>
      : GetScalarType<T[P], AggregateFurnitureType[P]>
  }




  export type FurnitureTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FurnitureTypeWhereInput
    orderBy?: FurnitureTypeOrderByWithAggregationInput | FurnitureTypeOrderByWithAggregationInput[]
    by: FurnitureTypeScalarFieldEnum[] | FurnitureTypeScalarFieldEnum
    having?: FurnitureTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FurnitureTypeCountAggregateInputType | true
    _avg?: FurnitureTypeAvgAggregateInputType
    _sum?: FurnitureTypeSumAggregateInputType
    _min?: FurnitureTypeMinAggregateInputType
    _max?: FurnitureTypeMaxAggregateInputType
  }

  export type FurnitureTypeGroupByOutputType = {
    id: string
    name: string
    category: string
    validMaterials: string[]
    minWidth: number | null
    maxWidth: number | null
    minHeight: number | null
    maxHeight: number | null
    minDepth: number | null
    maxDepth: number | null
    _count: FurnitureTypeCountAggregateOutputType | null
    _avg: FurnitureTypeAvgAggregateOutputType | null
    _sum: FurnitureTypeSumAggregateOutputType | null
    _min: FurnitureTypeMinAggregateOutputType | null
    _max: FurnitureTypeMaxAggregateOutputType | null
  }

  type GetFurnitureTypeGroupByPayload<T extends FurnitureTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FurnitureTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FurnitureTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FurnitureTypeGroupByOutputType[P]>
            : GetScalarType<T[P], FurnitureTypeGroupByOutputType[P]>
        }
      >
    >


  export type FurnitureTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    validMaterials?: boolean
    minWidth?: boolean
    maxWidth?: boolean
    minHeight?: boolean
    maxHeight?: boolean
    minDepth?: boolean
    maxDepth?: boolean
  }, ExtArgs["result"]["furnitureType"]>

  export type FurnitureTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    validMaterials?: boolean
    minWidth?: boolean
    maxWidth?: boolean
    minHeight?: boolean
    maxHeight?: boolean
    minDepth?: boolean
    maxDepth?: boolean
  }, ExtArgs["result"]["furnitureType"]>

  export type FurnitureTypeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    validMaterials?: boolean
    minWidth?: boolean
    maxWidth?: boolean
    minHeight?: boolean
    maxHeight?: boolean
    minDepth?: boolean
    maxDepth?: boolean
  }, ExtArgs["result"]["furnitureType"]>

  export type FurnitureTypeSelectScalar = {
    id?: boolean
    name?: boolean
    category?: boolean
    validMaterials?: boolean
    minWidth?: boolean
    maxWidth?: boolean
    minHeight?: boolean
    maxHeight?: boolean
    minDepth?: boolean
    maxDepth?: boolean
  }

  export type FurnitureTypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "category" | "validMaterials" | "minWidth" | "maxWidth" | "minHeight" | "maxHeight" | "minDepth" | "maxDepth", ExtArgs["result"]["furnitureType"]>

  export type $FurnitureTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FurnitureType"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      category: string
      validMaterials: string[]
      minWidth: number | null
      maxWidth: number | null
      minHeight: number | null
      maxHeight: number | null
      minDepth: number | null
      maxDepth: number | null
    }, ExtArgs["result"]["furnitureType"]>
    composites: {}
  }

  type FurnitureTypeGetPayload<S extends boolean | null | undefined | FurnitureTypeDefaultArgs> = $Result.GetResult<Prisma.$FurnitureTypePayload, S>

  type FurnitureTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FurnitureTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FurnitureTypeCountAggregateInputType | true
    }

  export interface FurnitureTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FurnitureType'], meta: { name: 'FurnitureType' } }
    /**
     * Find zero or one FurnitureType that matches the filter.
     * @param {FurnitureTypeFindUniqueArgs} args - Arguments to find a FurnitureType
     * @example
     * // Get one FurnitureType
     * const furnitureType = await prisma.furnitureType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FurnitureTypeFindUniqueArgs>(args: SelectSubset<T, FurnitureTypeFindUniqueArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FurnitureType that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FurnitureTypeFindUniqueOrThrowArgs} args - Arguments to find a FurnitureType
     * @example
     * // Get one FurnitureType
     * const furnitureType = await prisma.furnitureType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FurnitureTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, FurnitureTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FurnitureType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeFindFirstArgs} args - Arguments to find a FurnitureType
     * @example
     * // Get one FurnitureType
     * const furnitureType = await prisma.furnitureType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FurnitureTypeFindFirstArgs>(args?: SelectSubset<T, FurnitureTypeFindFirstArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FurnitureType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeFindFirstOrThrowArgs} args - Arguments to find a FurnitureType
     * @example
     * // Get one FurnitureType
     * const furnitureType = await prisma.furnitureType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FurnitureTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, FurnitureTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FurnitureTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FurnitureTypes
     * const furnitureTypes = await prisma.furnitureType.findMany()
     * 
     * // Get first 10 FurnitureTypes
     * const furnitureTypes = await prisma.furnitureType.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const furnitureTypeWithIdOnly = await prisma.furnitureType.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FurnitureTypeFindManyArgs>(args?: SelectSubset<T, FurnitureTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FurnitureType.
     * @param {FurnitureTypeCreateArgs} args - Arguments to create a FurnitureType.
     * @example
     * // Create one FurnitureType
     * const FurnitureType = await prisma.furnitureType.create({
     *   data: {
     *     // ... data to create a FurnitureType
     *   }
     * })
     * 
     */
    create<T extends FurnitureTypeCreateArgs>(args: SelectSubset<T, FurnitureTypeCreateArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FurnitureTypes.
     * @param {FurnitureTypeCreateManyArgs} args - Arguments to create many FurnitureTypes.
     * @example
     * // Create many FurnitureTypes
     * const furnitureType = await prisma.furnitureType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FurnitureTypeCreateManyArgs>(args?: SelectSubset<T, FurnitureTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FurnitureTypes and returns the data saved in the database.
     * @param {FurnitureTypeCreateManyAndReturnArgs} args - Arguments to create many FurnitureTypes.
     * @example
     * // Create many FurnitureTypes
     * const furnitureType = await prisma.furnitureType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FurnitureTypes and only return the `id`
     * const furnitureTypeWithIdOnly = await prisma.furnitureType.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FurnitureTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, FurnitureTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FurnitureType.
     * @param {FurnitureTypeDeleteArgs} args - Arguments to delete one FurnitureType.
     * @example
     * // Delete one FurnitureType
     * const FurnitureType = await prisma.furnitureType.delete({
     *   where: {
     *     // ... filter to delete one FurnitureType
     *   }
     * })
     * 
     */
    delete<T extends FurnitureTypeDeleteArgs>(args: SelectSubset<T, FurnitureTypeDeleteArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FurnitureType.
     * @param {FurnitureTypeUpdateArgs} args - Arguments to update one FurnitureType.
     * @example
     * // Update one FurnitureType
     * const furnitureType = await prisma.furnitureType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FurnitureTypeUpdateArgs>(args: SelectSubset<T, FurnitureTypeUpdateArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FurnitureTypes.
     * @param {FurnitureTypeDeleteManyArgs} args - Arguments to filter FurnitureTypes to delete.
     * @example
     * // Delete a few FurnitureTypes
     * const { count } = await prisma.furnitureType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FurnitureTypeDeleteManyArgs>(args?: SelectSubset<T, FurnitureTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FurnitureTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FurnitureTypes
     * const furnitureType = await prisma.furnitureType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FurnitureTypeUpdateManyArgs>(args: SelectSubset<T, FurnitureTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FurnitureTypes and returns the data updated in the database.
     * @param {FurnitureTypeUpdateManyAndReturnArgs} args - Arguments to update many FurnitureTypes.
     * @example
     * // Update many FurnitureTypes
     * const furnitureType = await prisma.furnitureType.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FurnitureTypes and only return the `id`
     * const furnitureTypeWithIdOnly = await prisma.furnitureType.updateManyAndReturn({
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
    updateManyAndReturn<T extends FurnitureTypeUpdateManyAndReturnArgs>(args: SelectSubset<T, FurnitureTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FurnitureType.
     * @param {FurnitureTypeUpsertArgs} args - Arguments to update or create a FurnitureType.
     * @example
     * // Update or create a FurnitureType
     * const furnitureType = await prisma.furnitureType.upsert({
     *   create: {
     *     // ... data to create a FurnitureType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FurnitureType we want to update
     *   }
     * })
     */
    upsert<T extends FurnitureTypeUpsertArgs>(args: SelectSubset<T, FurnitureTypeUpsertArgs<ExtArgs>>): Prisma__FurnitureTypeClient<$Result.GetResult<Prisma.$FurnitureTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FurnitureTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeCountArgs} args - Arguments to filter FurnitureTypes to count.
     * @example
     * // Count the number of FurnitureTypes
     * const count = await prisma.furnitureType.count({
     *   where: {
     *     // ... the filter for the FurnitureTypes we want to count
     *   }
     * })
    **/
    count<T extends FurnitureTypeCountArgs>(
      args?: Subset<T, FurnitureTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FurnitureTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FurnitureType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FurnitureTypeAggregateArgs>(args: Subset<T, FurnitureTypeAggregateArgs>): Prisma.PrismaPromise<GetFurnitureTypeAggregateType<T>>

    /**
     * Group by FurnitureType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FurnitureTypeGroupByArgs} args - Group by arguments.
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
      T extends FurnitureTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FurnitureTypeGroupByArgs['orderBy'] }
        : { orderBy?: FurnitureTypeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FurnitureTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFurnitureTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FurnitureType model
   */
  readonly fields: FurnitureTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FurnitureType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FurnitureTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the FurnitureType model
   */
  interface FurnitureTypeFieldRefs {
    readonly id: FieldRef<"FurnitureType", 'String'>
    readonly name: FieldRef<"FurnitureType", 'String'>
    readonly category: FieldRef<"FurnitureType", 'String'>
    readonly validMaterials: FieldRef<"FurnitureType", 'String[]'>
    readonly minWidth: FieldRef<"FurnitureType", 'Float'>
    readonly maxWidth: FieldRef<"FurnitureType", 'Float'>
    readonly minHeight: FieldRef<"FurnitureType", 'Float'>
    readonly maxHeight: FieldRef<"FurnitureType", 'Float'>
    readonly minDepth: FieldRef<"FurnitureType", 'Float'>
    readonly maxDepth: FieldRef<"FurnitureType", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * FurnitureType findUnique
   */
  export type FurnitureTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * Filter, which FurnitureType to fetch.
     */
    where: FurnitureTypeWhereUniqueInput
  }

  /**
   * FurnitureType findUniqueOrThrow
   */
  export type FurnitureTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * Filter, which FurnitureType to fetch.
     */
    where: FurnitureTypeWhereUniqueInput
  }

  /**
   * FurnitureType findFirst
   */
  export type FurnitureTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * Filter, which FurnitureType to fetch.
     */
    where?: FurnitureTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FurnitureTypes to fetch.
     */
    orderBy?: FurnitureTypeOrderByWithRelationInput | FurnitureTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FurnitureTypes.
     */
    cursor?: FurnitureTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FurnitureTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FurnitureTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FurnitureTypes.
     */
    distinct?: FurnitureTypeScalarFieldEnum | FurnitureTypeScalarFieldEnum[]
  }

  /**
   * FurnitureType findFirstOrThrow
   */
  export type FurnitureTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * Filter, which FurnitureType to fetch.
     */
    where?: FurnitureTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FurnitureTypes to fetch.
     */
    orderBy?: FurnitureTypeOrderByWithRelationInput | FurnitureTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FurnitureTypes.
     */
    cursor?: FurnitureTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FurnitureTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FurnitureTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FurnitureTypes.
     */
    distinct?: FurnitureTypeScalarFieldEnum | FurnitureTypeScalarFieldEnum[]
  }

  /**
   * FurnitureType findMany
   */
  export type FurnitureTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * Filter, which FurnitureTypes to fetch.
     */
    where?: FurnitureTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FurnitureTypes to fetch.
     */
    orderBy?: FurnitureTypeOrderByWithRelationInput | FurnitureTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FurnitureTypes.
     */
    cursor?: FurnitureTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FurnitureTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FurnitureTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FurnitureTypes.
     */
    distinct?: FurnitureTypeScalarFieldEnum | FurnitureTypeScalarFieldEnum[]
  }

  /**
   * FurnitureType create
   */
  export type FurnitureTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * The data needed to create a FurnitureType.
     */
    data: XOR<FurnitureTypeCreateInput, FurnitureTypeUncheckedCreateInput>
  }

  /**
   * FurnitureType createMany
   */
  export type FurnitureTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FurnitureTypes.
     */
    data: FurnitureTypeCreateManyInput | FurnitureTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FurnitureType createManyAndReturn
   */
  export type FurnitureTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * The data used to create many FurnitureTypes.
     */
    data: FurnitureTypeCreateManyInput | FurnitureTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FurnitureType update
   */
  export type FurnitureTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * The data needed to update a FurnitureType.
     */
    data: XOR<FurnitureTypeUpdateInput, FurnitureTypeUncheckedUpdateInput>
    /**
     * Choose, which FurnitureType to update.
     */
    where: FurnitureTypeWhereUniqueInput
  }

  /**
   * FurnitureType updateMany
   */
  export type FurnitureTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FurnitureTypes.
     */
    data: XOR<FurnitureTypeUpdateManyMutationInput, FurnitureTypeUncheckedUpdateManyInput>
    /**
     * Filter which FurnitureTypes to update
     */
    where?: FurnitureTypeWhereInput
    /**
     * Limit how many FurnitureTypes to update.
     */
    limit?: number
  }

  /**
   * FurnitureType updateManyAndReturn
   */
  export type FurnitureTypeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * The data used to update FurnitureTypes.
     */
    data: XOR<FurnitureTypeUpdateManyMutationInput, FurnitureTypeUncheckedUpdateManyInput>
    /**
     * Filter which FurnitureTypes to update
     */
    where?: FurnitureTypeWhereInput
    /**
     * Limit how many FurnitureTypes to update.
     */
    limit?: number
  }

  /**
   * FurnitureType upsert
   */
  export type FurnitureTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * The filter to search for the FurnitureType to update in case it exists.
     */
    where: FurnitureTypeWhereUniqueInput
    /**
     * In case the FurnitureType found by the `where` argument doesn't exist, create a new FurnitureType with this data.
     */
    create: XOR<FurnitureTypeCreateInput, FurnitureTypeUncheckedCreateInput>
    /**
     * In case the FurnitureType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FurnitureTypeUpdateInput, FurnitureTypeUncheckedUpdateInput>
  }

  /**
   * FurnitureType delete
   */
  export type FurnitureTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
    /**
     * Filter which FurnitureType to delete.
     */
    where: FurnitureTypeWhereUniqueInput
  }

  /**
   * FurnitureType deleteMany
   */
  export type FurnitureTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FurnitureTypes to delete
     */
    where?: FurnitureTypeWhereInput
    /**
     * Limit how many FurnitureTypes to delete.
     */
    limit?: number
  }

  /**
   * FurnitureType without action
   */
  export type FurnitureTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FurnitureType
     */
    select?: FurnitureTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FurnitureType
     */
    omit?: FurnitureTypeOmit<ExtArgs> | null
  }


  /**
   * Model Design
   */

  export type AggregateDesign = {
    _count: DesignCountAggregateOutputType | null
    _min: DesignMinAggregateOutputType | null
    _max: DesignMaxAggregateOutputType | null
  }

  export type DesignMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    imageUrl: string | null
    furnitureType: string | null
    isConfirmed: boolean | null
    createdAt: Date | null
    view3dUnlocked: boolean | null
    hub: string | null
    city: string | null
    hasSetHub: boolean | null
  }

  export type DesignMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    imageUrl: string | null
    furnitureType: string | null
    isConfirmed: boolean | null
    createdAt: Date | null
    view3dUnlocked: boolean | null
    hub: string | null
    city: string | null
    hasSetHub: boolean | null
  }

  export type DesignCountAggregateOutputType = {
    id: number
    projectId: number
    componentJson: number
    imageUrl: number
    furnitureType: number
    isConfirmed: number
    createdAt: number
    view3dUnlocked: number
    hub: number
    city: number
    hasSetHub: number
    _all: number
  }


  export type DesignMinAggregateInputType = {
    id?: true
    projectId?: true
    imageUrl?: true
    furnitureType?: true
    isConfirmed?: true
    createdAt?: true
    view3dUnlocked?: true
    hub?: true
    city?: true
    hasSetHub?: true
  }

  export type DesignMaxAggregateInputType = {
    id?: true
    projectId?: true
    imageUrl?: true
    furnitureType?: true
    isConfirmed?: true
    createdAt?: true
    view3dUnlocked?: true
    hub?: true
    city?: true
    hasSetHub?: true
  }

  export type DesignCountAggregateInputType = {
    id?: true
    projectId?: true
    componentJson?: true
    imageUrl?: true
    furnitureType?: true
    isConfirmed?: true
    createdAt?: true
    view3dUnlocked?: true
    hub?: true
    city?: true
    hasSetHub?: true
    _all?: true
  }

  export type DesignAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Design to aggregate.
     */
    where?: DesignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Designs to fetch.
     */
    orderBy?: DesignOrderByWithRelationInput | DesignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DesignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Designs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Designs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Designs
    **/
    _count?: true | DesignCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DesignMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DesignMaxAggregateInputType
  }

  export type GetDesignAggregateType<T extends DesignAggregateArgs> = {
        [P in keyof T & keyof AggregateDesign]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDesign[P]>
      : GetScalarType<T[P], AggregateDesign[P]>
  }




  export type DesignGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignWhereInput
    orderBy?: DesignOrderByWithAggregationInput | DesignOrderByWithAggregationInput[]
    by: DesignScalarFieldEnum[] | DesignScalarFieldEnum
    having?: DesignScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DesignCountAggregateInputType | true
    _min?: DesignMinAggregateInputType
    _max?: DesignMaxAggregateInputType
  }

  export type DesignGroupByOutputType = {
    id: string
    projectId: string
    componentJson: JsonValue
    imageUrl: string | null
    furnitureType: string | null
    isConfirmed: boolean
    createdAt: Date
    view3dUnlocked: boolean
    hub: string | null
    city: string | null
    hasSetHub: boolean
    _count: DesignCountAggregateOutputType | null
    _min: DesignMinAggregateOutputType | null
    _max: DesignMaxAggregateOutputType | null
  }

  type GetDesignGroupByPayload<T extends DesignGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DesignGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DesignGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DesignGroupByOutputType[P]>
            : GetScalarType<T[P], DesignGroupByOutputType[P]>
        }
      >
    >


  export type DesignSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    componentJson?: boolean
    imageUrl?: boolean
    furnitureType?: boolean
    isConfirmed?: boolean
    createdAt?: boolean
    view3dUnlocked?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
    editHistory?: boolean | Design$editHistoryArgs<ExtArgs>
    materialBreakdown?: boolean | Design$materialBreakdownArgs<ExtArgs>
    _count?: boolean | DesignCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["design"]>

  export type DesignSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    componentJson?: boolean
    imageUrl?: boolean
    furnitureType?: boolean
    isConfirmed?: boolean
    createdAt?: boolean
    view3dUnlocked?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["design"]>

  export type DesignSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    componentJson?: boolean
    imageUrl?: boolean
    furnitureType?: boolean
    isConfirmed?: boolean
    createdAt?: boolean
    view3dUnlocked?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["design"]>

  export type DesignSelectScalar = {
    id?: boolean
    projectId?: boolean
    componentJson?: boolean
    imageUrl?: boolean
    furnitureType?: boolean
    isConfirmed?: boolean
    createdAt?: boolean
    view3dUnlocked?: boolean
    hub?: boolean
    city?: boolean
    hasSetHub?: boolean
  }

  export type DesignOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "componentJson" | "imageUrl" | "furnitureType" | "isConfirmed" | "createdAt" | "view3dUnlocked" | "hub" | "city" | "hasSetHub", ExtArgs["result"]["design"]>
  export type DesignInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
    editHistory?: boolean | Design$editHistoryArgs<ExtArgs>
    materialBreakdown?: boolean | Design$materialBreakdownArgs<ExtArgs>
    _count?: boolean | DesignCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DesignIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type DesignIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $DesignPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Design"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
      editHistory: Prisma.$EditHistoryPayload<ExtArgs>[]
      materialBreakdown: Prisma.$MaterialBreakdownPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      componentJson: Prisma.JsonValue
      imageUrl: string | null
      furnitureType: string | null
      isConfirmed: boolean
      createdAt: Date
      view3dUnlocked: boolean
      hub: string | null
      city: string | null
      hasSetHub: boolean
    }, ExtArgs["result"]["design"]>
    composites: {}
  }

  type DesignGetPayload<S extends boolean | null | undefined | DesignDefaultArgs> = $Result.GetResult<Prisma.$DesignPayload, S>

  type DesignCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DesignFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DesignCountAggregateInputType | true
    }

  export interface DesignDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Design'], meta: { name: 'Design' } }
    /**
     * Find zero or one Design that matches the filter.
     * @param {DesignFindUniqueArgs} args - Arguments to find a Design
     * @example
     * // Get one Design
     * const design = await prisma.design.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DesignFindUniqueArgs>(args: SelectSubset<T, DesignFindUniqueArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Design that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DesignFindUniqueOrThrowArgs} args - Arguments to find a Design
     * @example
     * // Get one Design
     * const design = await prisma.design.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DesignFindUniqueOrThrowArgs>(args: SelectSubset<T, DesignFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Design that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignFindFirstArgs} args - Arguments to find a Design
     * @example
     * // Get one Design
     * const design = await prisma.design.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DesignFindFirstArgs>(args?: SelectSubset<T, DesignFindFirstArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Design that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignFindFirstOrThrowArgs} args - Arguments to find a Design
     * @example
     * // Get one Design
     * const design = await prisma.design.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DesignFindFirstOrThrowArgs>(args?: SelectSubset<T, DesignFindFirstOrThrowArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Designs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Designs
     * const designs = await prisma.design.findMany()
     * 
     * // Get first 10 Designs
     * const designs = await prisma.design.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const designWithIdOnly = await prisma.design.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DesignFindManyArgs>(args?: SelectSubset<T, DesignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Design.
     * @param {DesignCreateArgs} args - Arguments to create a Design.
     * @example
     * // Create one Design
     * const Design = await prisma.design.create({
     *   data: {
     *     // ... data to create a Design
     *   }
     * })
     * 
     */
    create<T extends DesignCreateArgs>(args: SelectSubset<T, DesignCreateArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Designs.
     * @param {DesignCreateManyArgs} args - Arguments to create many Designs.
     * @example
     * // Create many Designs
     * const design = await prisma.design.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DesignCreateManyArgs>(args?: SelectSubset<T, DesignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Designs and returns the data saved in the database.
     * @param {DesignCreateManyAndReturnArgs} args - Arguments to create many Designs.
     * @example
     * // Create many Designs
     * const design = await prisma.design.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Designs and only return the `id`
     * const designWithIdOnly = await prisma.design.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DesignCreateManyAndReturnArgs>(args?: SelectSubset<T, DesignCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Design.
     * @param {DesignDeleteArgs} args - Arguments to delete one Design.
     * @example
     * // Delete one Design
     * const Design = await prisma.design.delete({
     *   where: {
     *     // ... filter to delete one Design
     *   }
     * })
     * 
     */
    delete<T extends DesignDeleteArgs>(args: SelectSubset<T, DesignDeleteArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Design.
     * @param {DesignUpdateArgs} args - Arguments to update one Design.
     * @example
     * // Update one Design
     * const design = await prisma.design.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DesignUpdateArgs>(args: SelectSubset<T, DesignUpdateArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Designs.
     * @param {DesignDeleteManyArgs} args - Arguments to filter Designs to delete.
     * @example
     * // Delete a few Designs
     * const { count } = await prisma.design.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DesignDeleteManyArgs>(args?: SelectSubset<T, DesignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Designs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Designs
     * const design = await prisma.design.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DesignUpdateManyArgs>(args: SelectSubset<T, DesignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Designs and returns the data updated in the database.
     * @param {DesignUpdateManyAndReturnArgs} args - Arguments to update many Designs.
     * @example
     * // Update many Designs
     * const design = await prisma.design.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Designs and only return the `id`
     * const designWithIdOnly = await prisma.design.updateManyAndReturn({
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
    updateManyAndReturn<T extends DesignUpdateManyAndReturnArgs>(args: SelectSubset<T, DesignUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Design.
     * @param {DesignUpsertArgs} args - Arguments to update or create a Design.
     * @example
     * // Update or create a Design
     * const design = await prisma.design.upsert({
     *   create: {
     *     // ... data to create a Design
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Design we want to update
     *   }
     * })
     */
    upsert<T extends DesignUpsertArgs>(args: SelectSubset<T, DesignUpsertArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Designs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignCountArgs} args - Arguments to filter Designs to count.
     * @example
     * // Count the number of Designs
     * const count = await prisma.design.count({
     *   where: {
     *     // ... the filter for the Designs we want to count
     *   }
     * })
    **/
    count<T extends DesignCountArgs>(
      args?: Subset<T, DesignCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DesignCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Design.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DesignAggregateArgs>(args: Subset<T, DesignAggregateArgs>): Prisma.PrismaPromise<GetDesignAggregateType<T>>

    /**
     * Group by Design.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignGroupByArgs} args - Group by arguments.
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
      T extends DesignGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DesignGroupByArgs['orderBy'] }
        : { orderBy?: DesignGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DesignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDesignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Design model
   */
  readonly fields: DesignFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Design.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DesignClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    editHistory<T extends Design$editHistoryArgs<ExtArgs> = {}>(args?: Subset<T, Design$editHistoryArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    materialBreakdown<T extends Design$materialBreakdownArgs<ExtArgs> = {}>(args?: Subset<T, Design$materialBreakdownArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Design model
   */
  interface DesignFieldRefs {
    readonly id: FieldRef<"Design", 'String'>
    readonly projectId: FieldRef<"Design", 'String'>
    readonly componentJson: FieldRef<"Design", 'Json'>
    readonly imageUrl: FieldRef<"Design", 'String'>
    readonly furnitureType: FieldRef<"Design", 'String'>
    readonly isConfirmed: FieldRef<"Design", 'Boolean'>
    readonly createdAt: FieldRef<"Design", 'DateTime'>
    readonly view3dUnlocked: FieldRef<"Design", 'Boolean'>
    readonly hub: FieldRef<"Design", 'String'>
    readonly city: FieldRef<"Design", 'String'>
    readonly hasSetHub: FieldRef<"Design", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Design findUnique
   */
  export type DesignFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * Filter, which Design to fetch.
     */
    where: DesignWhereUniqueInput
  }

  /**
   * Design findUniqueOrThrow
   */
  export type DesignFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * Filter, which Design to fetch.
     */
    where: DesignWhereUniqueInput
  }

  /**
   * Design findFirst
   */
  export type DesignFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * Filter, which Design to fetch.
     */
    where?: DesignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Designs to fetch.
     */
    orderBy?: DesignOrderByWithRelationInput | DesignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Designs.
     */
    cursor?: DesignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Designs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Designs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Designs.
     */
    distinct?: DesignScalarFieldEnum | DesignScalarFieldEnum[]
  }

  /**
   * Design findFirstOrThrow
   */
  export type DesignFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * Filter, which Design to fetch.
     */
    where?: DesignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Designs to fetch.
     */
    orderBy?: DesignOrderByWithRelationInput | DesignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Designs.
     */
    cursor?: DesignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Designs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Designs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Designs.
     */
    distinct?: DesignScalarFieldEnum | DesignScalarFieldEnum[]
  }

  /**
   * Design findMany
   */
  export type DesignFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * Filter, which Designs to fetch.
     */
    where?: DesignWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Designs to fetch.
     */
    orderBy?: DesignOrderByWithRelationInput | DesignOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Designs.
     */
    cursor?: DesignWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Designs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Designs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Designs.
     */
    distinct?: DesignScalarFieldEnum | DesignScalarFieldEnum[]
  }

  /**
   * Design create
   */
  export type DesignCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * The data needed to create a Design.
     */
    data: XOR<DesignCreateInput, DesignUncheckedCreateInput>
  }

  /**
   * Design createMany
   */
  export type DesignCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Designs.
     */
    data: DesignCreateManyInput | DesignCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Design createManyAndReturn
   */
  export type DesignCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * The data used to create many Designs.
     */
    data: DesignCreateManyInput | DesignCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Design update
   */
  export type DesignUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * The data needed to update a Design.
     */
    data: XOR<DesignUpdateInput, DesignUncheckedUpdateInput>
    /**
     * Choose, which Design to update.
     */
    where: DesignWhereUniqueInput
  }

  /**
   * Design updateMany
   */
  export type DesignUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Designs.
     */
    data: XOR<DesignUpdateManyMutationInput, DesignUncheckedUpdateManyInput>
    /**
     * Filter which Designs to update
     */
    where?: DesignWhereInput
    /**
     * Limit how many Designs to update.
     */
    limit?: number
  }

  /**
   * Design updateManyAndReturn
   */
  export type DesignUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * The data used to update Designs.
     */
    data: XOR<DesignUpdateManyMutationInput, DesignUncheckedUpdateManyInput>
    /**
     * Filter which Designs to update
     */
    where?: DesignWhereInput
    /**
     * Limit how many Designs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Design upsert
   */
  export type DesignUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * The filter to search for the Design to update in case it exists.
     */
    where: DesignWhereUniqueInput
    /**
     * In case the Design found by the `where` argument doesn't exist, create a new Design with this data.
     */
    create: XOR<DesignCreateInput, DesignUncheckedCreateInput>
    /**
     * In case the Design was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DesignUpdateInput, DesignUncheckedUpdateInput>
  }

  /**
   * Design delete
   */
  export type DesignDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
    /**
     * Filter which Design to delete.
     */
    where: DesignWhereUniqueInput
  }

  /**
   * Design deleteMany
   */
  export type DesignDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Designs to delete
     */
    where?: DesignWhereInput
    /**
     * Limit how many Designs to delete.
     */
    limit?: number
  }

  /**
   * Design.editHistory
   */
  export type Design$editHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    where?: EditHistoryWhereInput
    orderBy?: EditHistoryOrderByWithRelationInput | EditHistoryOrderByWithRelationInput[]
    cursor?: EditHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EditHistoryScalarFieldEnum | EditHistoryScalarFieldEnum[]
  }

  /**
   * Design.materialBreakdown
   */
  export type Design$materialBreakdownArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    where?: MaterialBreakdownWhereInput
    orderBy?: MaterialBreakdownOrderByWithRelationInput | MaterialBreakdownOrderByWithRelationInput[]
    cursor?: MaterialBreakdownWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MaterialBreakdownScalarFieldEnum | MaterialBreakdownScalarFieldEnum[]
  }

  /**
   * Design without action
   */
  export type DesignDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Design
     */
    select?: DesignSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Design
     */
    omit?: DesignOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignInclude<ExtArgs> | null
  }


  /**
   * Model EditHistory
   */

  export type AggregateEditHistory = {
    _count: EditHistoryCountAggregateOutputType | null
    _min: EditHistoryMinAggregateOutputType | null
    _max: EditHistoryMaxAggregateOutputType | null
  }

  export type EditHistoryMinAggregateOutputType = {
    id: string | null
    designId: string | null
    previousImageUrl: string | null
    instruction: string | null
    createdAt: Date | null
  }

  export type EditHistoryMaxAggregateOutputType = {
    id: string | null
    designId: string | null
    previousImageUrl: string | null
    instruction: string | null
    createdAt: Date | null
  }

  export type EditHistoryCountAggregateOutputType = {
    id: number
    designId: number
    previousComponentJson: number
    previousImageUrl: number
    instruction: number
    createdAt: number
    _all: number
  }


  export type EditHistoryMinAggregateInputType = {
    id?: true
    designId?: true
    previousImageUrl?: true
    instruction?: true
    createdAt?: true
  }

  export type EditHistoryMaxAggregateInputType = {
    id?: true
    designId?: true
    previousImageUrl?: true
    instruction?: true
    createdAt?: true
  }

  export type EditHistoryCountAggregateInputType = {
    id?: true
    designId?: true
    previousComponentJson?: true
    previousImageUrl?: true
    instruction?: true
    createdAt?: true
    _all?: true
  }

  export type EditHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EditHistory to aggregate.
     */
    where?: EditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EditHistories to fetch.
     */
    orderBy?: EditHistoryOrderByWithRelationInput | EditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EditHistories
    **/
    _count?: true | EditHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EditHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EditHistoryMaxAggregateInputType
  }

  export type GetEditHistoryAggregateType<T extends EditHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateEditHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEditHistory[P]>
      : GetScalarType<T[P], AggregateEditHistory[P]>
  }




  export type EditHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EditHistoryWhereInput
    orderBy?: EditHistoryOrderByWithAggregationInput | EditHistoryOrderByWithAggregationInput[]
    by: EditHistoryScalarFieldEnum[] | EditHistoryScalarFieldEnum
    having?: EditHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EditHistoryCountAggregateInputType | true
    _min?: EditHistoryMinAggregateInputType
    _max?: EditHistoryMaxAggregateInputType
  }

  export type EditHistoryGroupByOutputType = {
    id: string
    designId: string
    previousComponentJson: JsonValue
    previousImageUrl: string | null
    instruction: string
    createdAt: Date
    _count: EditHistoryCountAggregateOutputType | null
    _min: EditHistoryMinAggregateOutputType | null
    _max: EditHistoryMaxAggregateOutputType | null
  }

  type GetEditHistoryGroupByPayload<T extends EditHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EditHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EditHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EditHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], EditHistoryGroupByOutputType[P]>
        }
      >
    >


  export type EditHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    designId?: boolean
    previousComponentJson?: boolean
    previousImageUrl?: boolean
    instruction?: boolean
    createdAt?: boolean
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["editHistory"]>

  export type EditHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    designId?: boolean
    previousComponentJson?: boolean
    previousImageUrl?: boolean
    instruction?: boolean
    createdAt?: boolean
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["editHistory"]>

  export type EditHistorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    designId?: boolean
    previousComponentJson?: boolean
    previousImageUrl?: boolean
    instruction?: boolean
    createdAt?: boolean
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["editHistory"]>

  export type EditHistorySelectScalar = {
    id?: boolean
    designId?: boolean
    previousComponentJson?: boolean
    previousImageUrl?: boolean
    instruction?: boolean
    createdAt?: boolean
  }

  export type EditHistoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "designId" | "previousComponentJson" | "previousImageUrl" | "instruction" | "createdAt", ExtArgs["result"]["editHistory"]>
  export type EditHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }
  export type EditHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }
  export type EditHistoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }

  export type $EditHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EditHistory"
    objects: {
      design: Prisma.$DesignPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      designId: string
      previousComponentJson: Prisma.JsonValue
      previousImageUrl: string | null
      instruction: string
      createdAt: Date
    }, ExtArgs["result"]["editHistory"]>
    composites: {}
  }

  type EditHistoryGetPayload<S extends boolean | null | undefined | EditHistoryDefaultArgs> = $Result.GetResult<Prisma.$EditHistoryPayload, S>

  type EditHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EditHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EditHistoryCountAggregateInputType | true
    }

  export interface EditHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EditHistory'], meta: { name: 'EditHistory' } }
    /**
     * Find zero or one EditHistory that matches the filter.
     * @param {EditHistoryFindUniqueArgs} args - Arguments to find a EditHistory
     * @example
     * // Get one EditHistory
     * const editHistory = await prisma.editHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EditHistoryFindUniqueArgs>(args: SelectSubset<T, EditHistoryFindUniqueArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EditHistory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EditHistoryFindUniqueOrThrowArgs} args - Arguments to find a EditHistory
     * @example
     * // Get one EditHistory
     * const editHistory = await prisma.editHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EditHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, EditHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EditHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryFindFirstArgs} args - Arguments to find a EditHistory
     * @example
     * // Get one EditHistory
     * const editHistory = await prisma.editHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EditHistoryFindFirstArgs>(args?: SelectSubset<T, EditHistoryFindFirstArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EditHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryFindFirstOrThrowArgs} args - Arguments to find a EditHistory
     * @example
     * // Get one EditHistory
     * const editHistory = await prisma.editHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EditHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, EditHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EditHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EditHistories
     * const editHistories = await prisma.editHistory.findMany()
     * 
     * // Get first 10 EditHistories
     * const editHistories = await prisma.editHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const editHistoryWithIdOnly = await prisma.editHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EditHistoryFindManyArgs>(args?: SelectSubset<T, EditHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EditHistory.
     * @param {EditHistoryCreateArgs} args - Arguments to create a EditHistory.
     * @example
     * // Create one EditHistory
     * const EditHistory = await prisma.editHistory.create({
     *   data: {
     *     // ... data to create a EditHistory
     *   }
     * })
     * 
     */
    create<T extends EditHistoryCreateArgs>(args: SelectSubset<T, EditHistoryCreateArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EditHistories.
     * @param {EditHistoryCreateManyArgs} args - Arguments to create many EditHistories.
     * @example
     * // Create many EditHistories
     * const editHistory = await prisma.editHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EditHistoryCreateManyArgs>(args?: SelectSubset<T, EditHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EditHistories and returns the data saved in the database.
     * @param {EditHistoryCreateManyAndReturnArgs} args - Arguments to create many EditHistories.
     * @example
     * // Create many EditHistories
     * const editHistory = await prisma.editHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EditHistories and only return the `id`
     * const editHistoryWithIdOnly = await prisma.editHistory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EditHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, EditHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EditHistory.
     * @param {EditHistoryDeleteArgs} args - Arguments to delete one EditHistory.
     * @example
     * // Delete one EditHistory
     * const EditHistory = await prisma.editHistory.delete({
     *   where: {
     *     // ... filter to delete one EditHistory
     *   }
     * })
     * 
     */
    delete<T extends EditHistoryDeleteArgs>(args: SelectSubset<T, EditHistoryDeleteArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EditHistory.
     * @param {EditHistoryUpdateArgs} args - Arguments to update one EditHistory.
     * @example
     * // Update one EditHistory
     * const editHistory = await prisma.editHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EditHistoryUpdateArgs>(args: SelectSubset<T, EditHistoryUpdateArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EditHistories.
     * @param {EditHistoryDeleteManyArgs} args - Arguments to filter EditHistories to delete.
     * @example
     * // Delete a few EditHistories
     * const { count } = await prisma.editHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EditHistoryDeleteManyArgs>(args?: SelectSubset<T, EditHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EditHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EditHistories
     * const editHistory = await prisma.editHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EditHistoryUpdateManyArgs>(args: SelectSubset<T, EditHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EditHistories and returns the data updated in the database.
     * @param {EditHistoryUpdateManyAndReturnArgs} args - Arguments to update many EditHistories.
     * @example
     * // Update many EditHistories
     * const editHistory = await prisma.editHistory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EditHistories and only return the `id`
     * const editHistoryWithIdOnly = await prisma.editHistory.updateManyAndReturn({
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
    updateManyAndReturn<T extends EditHistoryUpdateManyAndReturnArgs>(args: SelectSubset<T, EditHistoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EditHistory.
     * @param {EditHistoryUpsertArgs} args - Arguments to update or create a EditHistory.
     * @example
     * // Update or create a EditHistory
     * const editHistory = await prisma.editHistory.upsert({
     *   create: {
     *     // ... data to create a EditHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EditHistory we want to update
     *   }
     * })
     */
    upsert<T extends EditHistoryUpsertArgs>(args: SelectSubset<T, EditHistoryUpsertArgs<ExtArgs>>): Prisma__EditHistoryClient<$Result.GetResult<Prisma.$EditHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EditHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryCountArgs} args - Arguments to filter EditHistories to count.
     * @example
     * // Count the number of EditHistories
     * const count = await prisma.editHistory.count({
     *   where: {
     *     // ... the filter for the EditHistories we want to count
     *   }
     * })
    **/
    count<T extends EditHistoryCountArgs>(
      args?: Subset<T, EditHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EditHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EditHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EditHistoryAggregateArgs>(args: Subset<T, EditHistoryAggregateArgs>): Prisma.PrismaPromise<GetEditHistoryAggregateType<T>>

    /**
     * Group by EditHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EditHistoryGroupByArgs} args - Group by arguments.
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
      T extends EditHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EditHistoryGroupByArgs['orderBy'] }
        : { orderBy?: EditHistoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, EditHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEditHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EditHistory model
   */
  readonly fields: EditHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EditHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EditHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    design<T extends DesignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DesignDefaultArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the EditHistory model
   */
  interface EditHistoryFieldRefs {
    readonly id: FieldRef<"EditHistory", 'String'>
    readonly designId: FieldRef<"EditHistory", 'String'>
    readonly previousComponentJson: FieldRef<"EditHistory", 'Json'>
    readonly previousImageUrl: FieldRef<"EditHistory", 'String'>
    readonly instruction: FieldRef<"EditHistory", 'String'>
    readonly createdAt: FieldRef<"EditHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * EditHistory findUnique
   */
  export type EditHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which EditHistory to fetch.
     */
    where: EditHistoryWhereUniqueInput
  }

  /**
   * EditHistory findUniqueOrThrow
   */
  export type EditHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which EditHistory to fetch.
     */
    where: EditHistoryWhereUniqueInput
  }

  /**
   * EditHistory findFirst
   */
  export type EditHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which EditHistory to fetch.
     */
    where?: EditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EditHistories to fetch.
     */
    orderBy?: EditHistoryOrderByWithRelationInput | EditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EditHistories.
     */
    cursor?: EditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EditHistories.
     */
    distinct?: EditHistoryScalarFieldEnum | EditHistoryScalarFieldEnum[]
  }

  /**
   * EditHistory findFirstOrThrow
   */
  export type EditHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which EditHistory to fetch.
     */
    where?: EditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EditHistories to fetch.
     */
    orderBy?: EditHistoryOrderByWithRelationInput | EditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EditHistories.
     */
    cursor?: EditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EditHistories.
     */
    distinct?: EditHistoryScalarFieldEnum | EditHistoryScalarFieldEnum[]
  }

  /**
   * EditHistory findMany
   */
  export type EditHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * Filter, which EditHistories to fetch.
     */
    where?: EditHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EditHistories to fetch.
     */
    orderBy?: EditHistoryOrderByWithRelationInput | EditHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EditHistories.
     */
    cursor?: EditHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EditHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EditHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EditHistories.
     */
    distinct?: EditHistoryScalarFieldEnum | EditHistoryScalarFieldEnum[]
  }

  /**
   * EditHistory create
   */
  export type EditHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a EditHistory.
     */
    data: XOR<EditHistoryCreateInput, EditHistoryUncheckedCreateInput>
  }

  /**
   * EditHistory createMany
   */
  export type EditHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EditHistories.
     */
    data: EditHistoryCreateManyInput | EditHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EditHistory createManyAndReturn
   */
  export type EditHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * The data used to create many EditHistories.
     */
    data: EditHistoryCreateManyInput | EditHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * EditHistory update
   */
  export type EditHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a EditHistory.
     */
    data: XOR<EditHistoryUpdateInput, EditHistoryUncheckedUpdateInput>
    /**
     * Choose, which EditHistory to update.
     */
    where: EditHistoryWhereUniqueInput
  }

  /**
   * EditHistory updateMany
   */
  export type EditHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EditHistories.
     */
    data: XOR<EditHistoryUpdateManyMutationInput, EditHistoryUncheckedUpdateManyInput>
    /**
     * Filter which EditHistories to update
     */
    where?: EditHistoryWhereInput
    /**
     * Limit how many EditHistories to update.
     */
    limit?: number
  }

  /**
   * EditHistory updateManyAndReturn
   */
  export type EditHistoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * The data used to update EditHistories.
     */
    data: XOR<EditHistoryUpdateManyMutationInput, EditHistoryUncheckedUpdateManyInput>
    /**
     * Filter which EditHistories to update
     */
    where?: EditHistoryWhereInput
    /**
     * Limit how many EditHistories to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * EditHistory upsert
   */
  export type EditHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the EditHistory to update in case it exists.
     */
    where: EditHistoryWhereUniqueInput
    /**
     * In case the EditHistory found by the `where` argument doesn't exist, create a new EditHistory with this data.
     */
    create: XOR<EditHistoryCreateInput, EditHistoryUncheckedCreateInput>
    /**
     * In case the EditHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EditHistoryUpdateInput, EditHistoryUncheckedUpdateInput>
  }

  /**
   * EditHistory delete
   */
  export type EditHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
    /**
     * Filter which EditHistory to delete.
     */
    where: EditHistoryWhereUniqueInput
  }

  /**
   * EditHistory deleteMany
   */
  export type EditHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EditHistories to delete
     */
    where?: EditHistoryWhereInput
    /**
     * Limit how many EditHistories to delete.
     */
    limit?: number
  }

  /**
   * EditHistory without action
   */
  export type EditHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EditHistory
     */
    select?: EditHistorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the EditHistory
     */
    omit?: EditHistoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EditHistoryInclude<ExtArgs> | null
  }


  /**
   * Model MaterialBreakdown
   */

  export type AggregateMaterialBreakdown = {
    _count: MaterialBreakdownCountAggregateOutputType | null
    _min: MaterialBreakdownMinAggregateOutputType | null
    _max: MaterialBreakdownMaxAggregateOutputType | null
  }

  export type MaterialBreakdownMinAggregateOutputType = {
    id: string | null
    designId: string | null
    createdAt: Date | null
  }

  export type MaterialBreakdownMaxAggregateOutputType = {
    id: string | null
    designId: string | null
    createdAt: Date | null
  }

  export type MaterialBreakdownCountAggregateOutputType = {
    id: number
    designId: number
    breakdown: number
    createdAt: number
    _all: number
  }


  export type MaterialBreakdownMinAggregateInputType = {
    id?: true
    designId?: true
    createdAt?: true
  }

  export type MaterialBreakdownMaxAggregateInputType = {
    id?: true
    designId?: true
    createdAt?: true
  }

  export type MaterialBreakdownCountAggregateInputType = {
    id?: true
    designId?: true
    breakdown?: true
    createdAt?: true
    _all?: true
  }

  export type MaterialBreakdownAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaterialBreakdown to aggregate.
     */
    where?: MaterialBreakdownWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialBreakdowns to fetch.
     */
    orderBy?: MaterialBreakdownOrderByWithRelationInput | MaterialBreakdownOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MaterialBreakdownWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialBreakdowns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialBreakdowns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MaterialBreakdowns
    **/
    _count?: true | MaterialBreakdownCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MaterialBreakdownMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MaterialBreakdownMaxAggregateInputType
  }

  export type GetMaterialBreakdownAggregateType<T extends MaterialBreakdownAggregateArgs> = {
        [P in keyof T & keyof AggregateMaterialBreakdown]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMaterialBreakdown[P]>
      : GetScalarType<T[P], AggregateMaterialBreakdown[P]>
  }




  export type MaterialBreakdownGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaterialBreakdownWhereInput
    orderBy?: MaterialBreakdownOrderByWithAggregationInput | MaterialBreakdownOrderByWithAggregationInput[]
    by: MaterialBreakdownScalarFieldEnum[] | MaterialBreakdownScalarFieldEnum
    having?: MaterialBreakdownScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MaterialBreakdownCountAggregateInputType | true
    _min?: MaterialBreakdownMinAggregateInputType
    _max?: MaterialBreakdownMaxAggregateInputType
  }

  export type MaterialBreakdownGroupByOutputType = {
    id: string
    designId: string
    breakdown: JsonValue
    createdAt: Date
    _count: MaterialBreakdownCountAggregateOutputType | null
    _min: MaterialBreakdownMinAggregateOutputType | null
    _max: MaterialBreakdownMaxAggregateOutputType | null
  }

  type GetMaterialBreakdownGroupByPayload<T extends MaterialBreakdownGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MaterialBreakdownGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MaterialBreakdownGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MaterialBreakdownGroupByOutputType[P]>
            : GetScalarType<T[P], MaterialBreakdownGroupByOutputType[P]>
        }
      >
    >


  export type MaterialBreakdownSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    designId?: boolean
    breakdown?: boolean
    createdAt?: boolean
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialBreakdown"]>

  export type MaterialBreakdownSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    designId?: boolean
    breakdown?: boolean
    createdAt?: boolean
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialBreakdown"]>

  export type MaterialBreakdownSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    designId?: boolean
    breakdown?: boolean
    createdAt?: boolean
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialBreakdown"]>

  export type MaterialBreakdownSelectScalar = {
    id?: boolean
    designId?: boolean
    breakdown?: boolean
    createdAt?: boolean
  }

  export type MaterialBreakdownOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "designId" | "breakdown" | "createdAt", ExtArgs["result"]["materialBreakdown"]>
  export type MaterialBreakdownInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }
  export type MaterialBreakdownIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }
  export type MaterialBreakdownIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    design?: boolean | DesignDefaultArgs<ExtArgs>
  }

  export type $MaterialBreakdownPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MaterialBreakdown"
    objects: {
      design: Prisma.$DesignPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      designId: string
      breakdown: Prisma.JsonValue
      createdAt: Date
    }, ExtArgs["result"]["materialBreakdown"]>
    composites: {}
  }

  type MaterialBreakdownGetPayload<S extends boolean | null | undefined | MaterialBreakdownDefaultArgs> = $Result.GetResult<Prisma.$MaterialBreakdownPayload, S>

  type MaterialBreakdownCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MaterialBreakdownFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MaterialBreakdownCountAggregateInputType | true
    }

  export interface MaterialBreakdownDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MaterialBreakdown'], meta: { name: 'MaterialBreakdown' } }
    /**
     * Find zero or one MaterialBreakdown that matches the filter.
     * @param {MaterialBreakdownFindUniqueArgs} args - Arguments to find a MaterialBreakdown
     * @example
     * // Get one MaterialBreakdown
     * const materialBreakdown = await prisma.materialBreakdown.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MaterialBreakdownFindUniqueArgs>(args: SelectSubset<T, MaterialBreakdownFindUniqueArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MaterialBreakdown that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MaterialBreakdownFindUniqueOrThrowArgs} args - Arguments to find a MaterialBreakdown
     * @example
     * // Get one MaterialBreakdown
     * const materialBreakdown = await prisma.materialBreakdown.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MaterialBreakdownFindUniqueOrThrowArgs>(args: SelectSubset<T, MaterialBreakdownFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaterialBreakdown that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownFindFirstArgs} args - Arguments to find a MaterialBreakdown
     * @example
     * // Get one MaterialBreakdown
     * const materialBreakdown = await prisma.materialBreakdown.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MaterialBreakdownFindFirstArgs>(args?: SelectSubset<T, MaterialBreakdownFindFirstArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaterialBreakdown that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownFindFirstOrThrowArgs} args - Arguments to find a MaterialBreakdown
     * @example
     * // Get one MaterialBreakdown
     * const materialBreakdown = await prisma.materialBreakdown.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MaterialBreakdownFindFirstOrThrowArgs>(args?: SelectSubset<T, MaterialBreakdownFindFirstOrThrowArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MaterialBreakdowns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MaterialBreakdowns
     * const materialBreakdowns = await prisma.materialBreakdown.findMany()
     * 
     * // Get first 10 MaterialBreakdowns
     * const materialBreakdowns = await prisma.materialBreakdown.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const materialBreakdownWithIdOnly = await prisma.materialBreakdown.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MaterialBreakdownFindManyArgs>(args?: SelectSubset<T, MaterialBreakdownFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MaterialBreakdown.
     * @param {MaterialBreakdownCreateArgs} args - Arguments to create a MaterialBreakdown.
     * @example
     * // Create one MaterialBreakdown
     * const MaterialBreakdown = await prisma.materialBreakdown.create({
     *   data: {
     *     // ... data to create a MaterialBreakdown
     *   }
     * })
     * 
     */
    create<T extends MaterialBreakdownCreateArgs>(args: SelectSubset<T, MaterialBreakdownCreateArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MaterialBreakdowns.
     * @param {MaterialBreakdownCreateManyArgs} args - Arguments to create many MaterialBreakdowns.
     * @example
     * // Create many MaterialBreakdowns
     * const materialBreakdown = await prisma.materialBreakdown.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MaterialBreakdownCreateManyArgs>(args?: SelectSubset<T, MaterialBreakdownCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MaterialBreakdowns and returns the data saved in the database.
     * @param {MaterialBreakdownCreateManyAndReturnArgs} args - Arguments to create many MaterialBreakdowns.
     * @example
     * // Create many MaterialBreakdowns
     * const materialBreakdown = await prisma.materialBreakdown.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MaterialBreakdowns and only return the `id`
     * const materialBreakdownWithIdOnly = await prisma.materialBreakdown.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MaterialBreakdownCreateManyAndReturnArgs>(args?: SelectSubset<T, MaterialBreakdownCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MaterialBreakdown.
     * @param {MaterialBreakdownDeleteArgs} args - Arguments to delete one MaterialBreakdown.
     * @example
     * // Delete one MaterialBreakdown
     * const MaterialBreakdown = await prisma.materialBreakdown.delete({
     *   where: {
     *     // ... filter to delete one MaterialBreakdown
     *   }
     * })
     * 
     */
    delete<T extends MaterialBreakdownDeleteArgs>(args: SelectSubset<T, MaterialBreakdownDeleteArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MaterialBreakdown.
     * @param {MaterialBreakdownUpdateArgs} args - Arguments to update one MaterialBreakdown.
     * @example
     * // Update one MaterialBreakdown
     * const materialBreakdown = await prisma.materialBreakdown.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MaterialBreakdownUpdateArgs>(args: SelectSubset<T, MaterialBreakdownUpdateArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MaterialBreakdowns.
     * @param {MaterialBreakdownDeleteManyArgs} args - Arguments to filter MaterialBreakdowns to delete.
     * @example
     * // Delete a few MaterialBreakdowns
     * const { count } = await prisma.materialBreakdown.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MaterialBreakdownDeleteManyArgs>(args?: SelectSubset<T, MaterialBreakdownDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaterialBreakdowns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MaterialBreakdowns
     * const materialBreakdown = await prisma.materialBreakdown.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MaterialBreakdownUpdateManyArgs>(args: SelectSubset<T, MaterialBreakdownUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaterialBreakdowns and returns the data updated in the database.
     * @param {MaterialBreakdownUpdateManyAndReturnArgs} args - Arguments to update many MaterialBreakdowns.
     * @example
     * // Update many MaterialBreakdowns
     * const materialBreakdown = await prisma.materialBreakdown.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MaterialBreakdowns and only return the `id`
     * const materialBreakdownWithIdOnly = await prisma.materialBreakdown.updateManyAndReturn({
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
    updateManyAndReturn<T extends MaterialBreakdownUpdateManyAndReturnArgs>(args: SelectSubset<T, MaterialBreakdownUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MaterialBreakdown.
     * @param {MaterialBreakdownUpsertArgs} args - Arguments to update or create a MaterialBreakdown.
     * @example
     * // Update or create a MaterialBreakdown
     * const materialBreakdown = await prisma.materialBreakdown.upsert({
     *   create: {
     *     // ... data to create a MaterialBreakdown
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MaterialBreakdown we want to update
     *   }
     * })
     */
    upsert<T extends MaterialBreakdownUpsertArgs>(args: SelectSubset<T, MaterialBreakdownUpsertArgs<ExtArgs>>): Prisma__MaterialBreakdownClient<$Result.GetResult<Prisma.$MaterialBreakdownPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MaterialBreakdowns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownCountArgs} args - Arguments to filter MaterialBreakdowns to count.
     * @example
     * // Count the number of MaterialBreakdowns
     * const count = await prisma.materialBreakdown.count({
     *   where: {
     *     // ... the filter for the MaterialBreakdowns we want to count
     *   }
     * })
    **/
    count<T extends MaterialBreakdownCountArgs>(
      args?: Subset<T, MaterialBreakdownCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MaterialBreakdownCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MaterialBreakdown.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MaterialBreakdownAggregateArgs>(args: Subset<T, MaterialBreakdownAggregateArgs>): Prisma.PrismaPromise<GetMaterialBreakdownAggregateType<T>>

    /**
     * Group by MaterialBreakdown.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialBreakdownGroupByArgs} args - Group by arguments.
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
      T extends MaterialBreakdownGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MaterialBreakdownGroupByArgs['orderBy'] }
        : { orderBy?: MaterialBreakdownGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MaterialBreakdownGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaterialBreakdownGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MaterialBreakdown model
   */
  readonly fields: MaterialBreakdownFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MaterialBreakdown.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MaterialBreakdownClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    design<T extends DesignDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DesignDefaultArgs<ExtArgs>>): Prisma__DesignClient<$Result.GetResult<Prisma.$DesignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the MaterialBreakdown model
   */
  interface MaterialBreakdownFieldRefs {
    readonly id: FieldRef<"MaterialBreakdown", 'String'>
    readonly designId: FieldRef<"MaterialBreakdown", 'String'>
    readonly breakdown: FieldRef<"MaterialBreakdown", 'Json'>
    readonly createdAt: FieldRef<"MaterialBreakdown", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MaterialBreakdown findUnique
   */
  export type MaterialBreakdownFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * Filter, which MaterialBreakdown to fetch.
     */
    where: MaterialBreakdownWhereUniqueInput
  }

  /**
   * MaterialBreakdown findUniqueOrThrow
   */
  export type MaterialBreakdownFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * Filter, which MaterialBreakdown to fetch.
     */
    where: MaterialBreakdownWhereUniqueInput
  }

  /**
   * MaterialBreakdown findFirst
   */
  export type MaterialBreakdownFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * Filter, which MaterialBreakdown to fetch.
     */
    where?: MaterialBreakdownWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialBreakdowns to fetch.
     */
    orderBy?: MaterialBreakdownOrderByWithRelationInput | MaterialBreakdownOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaterialBreakdowns.
     */
    cursor?: MaterialBreakdownWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialBreakdowns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialBreakdowns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialBreakdowns.
     */
    distinct?: MaterialBreakdownScalarFieldEnum | MaterialBreakdownScalarFieldEnum[]
  }

  /**
   * MaterialBreakdown findFirstOrThrow
   */
  export type MaterialBreakdownFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * Filter, which MaterialBreakdown to fetch.
     */
    where?: MaterialBreakdownWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialBreakdowns to fetch.
     */
    orderBy?: MaterialBreakdownOrderByWithRelationInput | MaterialBreakdownOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaterialBreakdowns.
     */
    cursor?: MaterialBreakdownWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialBreakdowns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialBreakdowns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialBreakdowns.
     */
    distinct?: MaterialBreakdownScalarFieldEnum | MaterialBreakdownScalarFieldEnum[]
  }

  /**
   * MaterialBreakdown findMany
   */
  export type MaterialBreakdownFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * Filter, which MaterialBreakdowns to fetch.
     */
    where?: MaterialBreakdownWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialBreakdowns to fetch.
     */
    orderBy?: MaterialBreakdownOrderByWithRelationInput | MaterialBreakdownOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MaterialBreakdowns.
     */
    cursor?: MaterialBreakdownWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialBreakdowns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialBreakdowns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialBreakdowns.
     */
    distinct?: MaterialBreakdownScalarFieldEnum | MaterialBreakdownScalarFieldEnum[]
  }

  /**
   * MaterialBreakdown create
   */
  export type MaterialBreakdownCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * The data needed to create a MaterialBreakdown.
     */
    data: XOR<MaterialBreakdownCreateInput, MaterialBreakdownUncheckedCreateInput>
  }

  /**
   * MaterialBreakdown createMany
   */
  export type MaterialBreakdownCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MaterialBreakdowns.
     */
    data: MaterialBreakdownCreateManyInput | MaterialBreakdownCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MaterialBreakdown createManyAndReturn
   */
  export type MaterialBreakdownCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * The data used to create many MaterialBreakdowns.
     */
    data: MaterialBreakdownCreateManyInput | MaterialBreakdownCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaterialBreakdown update
   */
  export type MaterialBreakdownUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * The data needed to update a MaterialBreakdown.
     */
    data: XOR<MaterialBreakdownUpdateInput, MaterialBreakdownUncheckedUpdateInput>
    /**
     * Choose, which MaterialBreakdown to update.
     */
    where: MaterialBreakdownWhereUniqueInput
  }

  /**
   * MaterialBreakdown updateMany
   */
  export type MaterialBreakdownUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MaterialBreakdowns.
     */
    data: XOR<MaterialBreakdownUpdateManyMutationInput, MaterialBreakdownUncheckedUpdateManyInput>
    /**
     * Filter which MaterialBreakdowns to update
     */
    where?: MaterialBreakdownWhereInput
    /**
     * Limit how many MaterialBreakdowns to update.
     */
    limit?: number
  }

  /**
   * MaterialBreakdown updateManyAndReturn
   */
  export type MaterialBreakdownUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * The data used to update MaterialBreakdowns.
     */
    data: XOR<MaterialBreakdownUpdateManyMutationInput, MaterialBreakdownUncheckedUpdateManyInput>
    /**
     * Filter which MaterialBreakdowns to update
     */
    where?: MaterialBreakdownWhereInput
    /**
     * Limit how many MaterialBreakdowns to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaterialBreakdown upsert
   */
  export type MaterialBreakdownUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * The filter to search for the MaterialBreakdown to update in case it exists.
     */
    where: MaterialBreakdownWhereUniqueInput
    /**
     * In case the MaterialBreakdown found by the `where` argument doesn't exist, create a new MaterialBreakdown with this data.
     */
    create: XOR<MaterialBreakdownCreateInput, MaterialBreakdownUncheckedCreateInput>
    /**
     * In case the MaterialBreakdown was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MaterialBreakdownUpdateInput, MaterialBreakdownUncheckedUpdateInput>
  }

  /**
   * MaterialBreakdown delete
   */
  export type MaterialBreakdownDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
    /**
     * Filter which MaterialBreakdown to delete.
     */
    where: MaterialBreakdownWhereUniqueInput
  }

  /**
   * MaterialBreakdown deleteMany
   */
  export type MaterialBreakdownDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaterialBreakdowns to delete
     */
    where?: MaterialBreakdownWhereInput
    /**
     * Limit how many MaterialBreakdowns to delete.
     */
    limit?: number
  }

  /**
   * MaterialBreakdown without action
   */
  export type MaterialBreakdownDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialBreakdown
     */
    select?: MaterialBreakdownSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialBreakdown
     */
    omit?: MaterialBreakdownOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialBreakdownInclude<ExtArgs> | null
  }


  /**
   * Model CostEstimate
   */

  export type AggregateCostEstimate = {
    _count: CostEstimateCountAggregateOutputType | null
    _avg: CostEstimateAvgAggregateOutputType | null
    _sum: CostEstimateSumAggregateOutputType | null
    _min: CostEstimateMinAggregateOutputType | null
    _max: CostEstimateMaxAggregateOutputType | null
  }

  export type CostEstimateAvgAggregateOutputType = {
    materialCost: number | null
    labourCost: number | null
    deliveryCost: number | null
    overhead: number | null
    subtotal: number | null
    profitMarginPercent: number | null
    profitAmount: number | null
    grandTotal: number | null
  }

  export type CostEstimateSumAggregateOutputType = {
    materialCost: number | null
    labourCost: number | null
    deliveryCost: number | null
    overhead: number | null
    subtotal: number | null
    profitMarginPercent: number | null
    profitAmount: number | null
    grandTotal: number | null
  }

  export type CostEstimateMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    materialCost: number | null
    labourCost: number | null
    deliveryCost: number | null
    overhead: number | null
    subtotal: number | null
    profitMarginPercent: number | null
    profitAmount: number | null
    grandTotal: number | null
    createdAt: Date | null
  }

  export type CostEstimateMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    materialCost: number | null
    labourCost: number | null
    deliveryCost: number | null
    overhead: number | null
    subtotal: number | null
    profitMarginPercent: number | null
    profitAmount: number | null
    grandTotal: number | null
    createdAt: Date | null
  }

  export type CostEstimateCountAggregateOutputType = {
    id: number
    projectId: number
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt: number
    _all: number
  }


  export type CostEstimateAvgAggregateInputType = {
    materialCost?: true
    labourCost?: true
    deliveryCost?: true
    overhead?: true
    subtotal?: true
    profitMarginPercent?: true
    profitAmount?: true
    grandTotal?: true
  }

  export type CostEstimateSumAggregateInputType = {
    materialCost?: true
    labourCost?: true
    deliveryCost?: true
    overhead?: true
    subtotal?: true
    profitMarginPercent?: true
    profitAmount?: true
    grandTotal?: true
  }

  export type CostEstimateMinAggregateInputType = {
    id?: true
    projectId?: true
    materialCost?: true
    labourCost?: true
    deliveryCost?: true
    overhead?: true
    subtotal?: true
    profitMarginPercent?: true
    profitAmount?: true
    grandTotal?: true
    createdAt?: true
  }

  export type CostEstimateMaxAggregateInputType = {
    id?: true
    projectId?: true
    materialCost?: true
    labourCost?: true
    deliveryCost?: true
    overhead?: true
    subtotal?: true
    profitMarginPercent?: true
    profitAmount?: true
    grandTotal?: true
    createdAt?: true
  }

  export type CostEstimateCountAggregateInputType = {
    id?: true
    projectId?: true
    materialCost?: true
    labourCost?: true
    deliveryCost?: true
    overhead?: true
    subtotal?: true
    profitMarginPercent?: true
    profitAmount?: true
    grandTotal?: true
    createdAt?: true
    _all?: true
  }

  export type CostEstimateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CostEstimate to aggregate.
     */
    where?: CostEstimateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostEstimates to fetch.
     */
    orderBy?: CostEstimateOrderByWithRelationInput | CostEstimateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CostEstimateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostEstimates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostEstimates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CostEstimates
    **/
    _count?: true | CostEstimateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CostEstimateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CostEstimateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CostEstimateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CostEstimateMaxAggregateInputType
  }

  export type GetCostEstimateAggregateType<T extends CostEstimateAggregateArgs> = {
        [P in keyof T & keyof AggregateCostEstimate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCostEstimate[P]>
      : GetScalarType<T[P], AggregateCostEstimate[P]>
  }




  export type CostEstimateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostEstimateWhereInput
    orderBy?: CostEstimateOrderByWithAggregationInput | CostEstimateOrderByWithAggregationInput[]
    by: CostEstimateScalarFieldEnum[] | CostEstimateScalarFieldEnum
    having?: CostEstimateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CostEstimateCountAggregateInputType | true
    _avg?: CostEstimateAvgAggregateInputType
    _sum?: CostEstimateSumAggregateInputType
    _min?: CostEstimateMinAggregateInputType
    _max?: CostEstimateMaxAggregateInputType
  }

  export type CostEstimateGroupByOutputType = {
    id: string
    projectId: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt: Date
    _count: CostEstimateCountAggregateOutputType | null
    _avg: CostEstimateAvgAggregateOutputType | null
    _sum: CostEstimateSumAggregateOutputType | null
    _min: CostEstimateMinAggregateOutputType | null
    _max: CostEstimateMaxAggregateOutputType | null
  }

  type GetCostEstimateGroupByPayload<T extends CostEstimateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CostEstimateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CostEstimateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CostEstimateGroupByOutputType[P]>
            : GetScalarType<T[P], CostEstimateGroupByOutputType[P]>
        }
      >
    >


  export type CostEstimateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    materialCost?: boolean
    labourCost?: boolean
    deliveryCost?: boolean
    overhead?: boolean
    subtotal?: boolean
    profitMarginPercent?: boolean
    profitAmount?: boolean
    grandTotal?: boolean
    createdAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costEstimate"]>

  export type CostEstimateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    materialCost?: boolean
    labourCost?: boolean
    deliveryCost?: boolean
    overhead?: boolean
    subtotal?: boolean
    profitMarginPercent?: boolean
    profitAmount?: boolean
    grandTotal?: boolean
    createdAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costEstimate"]>

  export type CostEstimateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    materialCost?: boolean
    labourCost?: boolean
    deliveryCost?: boolean
    overhead?: boolean
    subtotal?: boolean
    profitMarginPercent?: boolean
    profitAmount?: boolean
    grandTotal?: boolean
    createdAt?: boolean
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costEstimate"]>

  export type CostEstimateSelectScalar = {
    id?: boolean
    projectId?: boolean
    materialCost?: boolean
    labourCost?: boolean
    deliveryCost?: boolean
    overhead?: boolean
    subtotal?: boolean
    profitMarginPercent?: boolean
    profitAmount?: boolean
    grandTotal?: boolean
    createdAt?: boolean
  }

  export type CostEstimateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "materialCost" | "labourCost" | "deliveryCost" | "overhead" | "subtotal" | "profitMarginPercent" | "profitAmount" | "grandTotal" | "createdAt", ExtArgs["result"]["costEstimate"]>
  export type CostEstimateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type CostEstimateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }
  export type CostEstimateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | ProjectDefaultArgs<ExtArgs>
  }

  export type $CostEstimatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CostEstimate"
    objects: {
      project: Prisma.$ProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      materialCost: number
      labourCost: number
      deliveryCost: number
      overhead: number
      subtotal: number
      profitMarginPercent: number
      profitAmount: number
      grandTotal: number
      createdAt: Date
    }, ExtArgs["result"]["costEstimate"]>
    composites: {}
  }

  type CostEstimateGetPayload<S extends boolean | null | undefined | CostEstimateDefaultArgs> = $Result.GetResult<Prisma.$CostEstimatePayload, S>

  type CostEstimateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CostEstimateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CostEstimateCountAggregateInputType | true
    }

  export interface CostEstimateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CostEstimate'], meta: { name: 'CostEstimate' } }
    /**
     * Find zero or one CostEstimate that matches the filter.
     * @param {CostEstimateFindUniqueArgs} args - Arguments to find a CostEstimate
     * @example
     * // Get one CostEstimate
     * const costEstimate = await prisma.costEstimate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CostEstimateFindUniqueArgs>(args: SelectSubset<T, CostEstimateFindUniqueArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CostEstimate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CostEstimateFindUniqueOrThrowArgs} args - Arguments to find a CostEstimate
     * @example
     * // Get one CostEstimate
     * const costEstimate = await prisma.costEstimate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CostEstimateFindUniqueOrThrowArgs>(args: SelectSubset<T, CostEstimateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CostEstimate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateFindFirstArgs} args - Arguments to find a CostEstimate
     * @example
     * // Get one CostEstimate
     * const costEstimate = await prisma.costEstimate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CostEstimateFindFirstArgs>(args?: SelectSubset<T, CostEstimateFindFirstArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CostEstimate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateFindFirstOrThrowArgs} args - Arguments to find a CostEstimate
     * @example
     * // Get one CostEstimate
     * const costEstimate = await prisma.costEstimate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CostEstimateFindFirstOrThrowArgs>(args?: SelectSubset<T, CostEstimateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CostEstimates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CostEstimates
     * const costEstimates = await prisma.costEstimate.findMany()
     * 
     * // Get first 10 CostEstimates
     * const costEstimates = await prisma.costEstimate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const costEstimateWithIdOnly = await prisma.costEstimate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CostEstimateFindManyArgs>(args?: SelectSubset<T, CostEstimateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CostEstimate.
     * @param {CostEstimateCreateArgs} args - Arguments to create a CostEstimate.
     * @example
     * // Create one CostEstimate
     * const CostEstimate = await prisma.costEstimate.create({
     *   data: {
     *     // ... data to create a CostEstimate
     *   }
     * })
     * 
     */
    create<T extends CostEstimateCreateArgs>(args: SelectSubset<T, CostEstimateCreateArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CostEstimates.
     * @param {CostEstimateCreateManyArgs} args - Arguments to create many CostEstimates.
     * @example
     * // Create many CostEstimates
     * const costEstimate = await prisma.costEstimate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CostEstimateCreateManyArgs>(args?: SelectSubset<T, CostEstimateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CostEstimates and returns the data saved in the database.
     * @param {CostEstimateCreateManyAndReturnArgs} args - Arguments to create many CostEstimates.
     * @example
     * // Create many CostEstimates
     * const costEstimate = await prisma.costEstimate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CostEstimates and only return the `id`
     * const costEstimateWithIdOnly = await prisma.costEstimate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CostEstimateCreateManyAndReturnArgs>(args?: SelectSubset<T, CostEstimateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CostEstimate.
     * @param {CostEstimateDeleteArgs} args - Arguments to delete one CostEstimate.
     * @example
     * // Delete one CostEstimate
     * const CostEstimate = await prisma.costEstimate.delete({
     *   where: {
     *     // ... filter to delete one CostEstimate
     *   }
     * })
     * 
     */
    delete<T extends CostEstimateDeleteArgs>(args: SelectSubset<T, CostEstimateDeleteArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CostEstimate.
     * @param {CostEstimateUpdateArgs} args - Arguments to update one CostEstimate.
     * @example
     * // Update one CostEstimate
     * const costEstimate = await prisma.costEstimate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CostEstimateUpdateArgs>(args: SelectSubset<T, CostEstimateUpdateArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CostEstimates.
     * @param {CostEstimateDeleteManyArgs} args - Arguments to filter CostEstimates to delete.
     * @example
     * // Delete a few CostEstimates
     * const { count } = await prisma.costEstimate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CostEstimateDeleteManyArgs>(args?: SelectSubset<T, CostEstimateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CostEstimates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CostEstimates
     * const costEstimate = await prisma.costEstimate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CostEstimateUpdateManyArgs>(args: SelectSubset<T, CostEstimateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CostEstimates and returns the data updated in the database.
     * @param {CostEstimateUpdateManyAndReturnArgs} args - Arguments to update many CostEstimates.
     * @example
     * // Update many CostEstimates
     * const costEstimate = await prisma.costEstimate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CostEstimates and only return the `id`
     * const costEstimateWithIdOnly = await prisma.costEstimate.updateManyAndReturn({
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
    updateManyAndReturn<T extends CostEstimateUpdateManyAndReturnArgs>(args: SelectSubset<T, CostEstimateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CostEstimate.
     * @param {CostEstimateUpsertArgs} args - Arguments to update or create a CostEstimate.
     * @example
     * // Update or create a CostEstimate
     * const costEstimate = await prisma.costEstimate.upsert({
     *   create: {
     *     // ... data to create a CostEstimate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CostEstimate we want to update
     *   }
     * })
     */
    upsert<T extends CostEstimateUpsertArgs>(args: SelectSubset<T, CostEstimateUpsertArgs<ExtArgs>>): Prisma__CostEstimateClient<$Result.GetResult<Prisma.$CostEstimatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CostEstimates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateCountArgs} args - Arguments to filter CostEstimates to count.
     * @example
     * // Count the number of CostEstimates
     * const count = await prisma.costEstimate.count({
     *   where: {
     *     // ... the filter for the CostEstimates we want to count
     *   }
     * })
    **/
    count<T extends CostEstimateCountArgs>(
      args?: Subset<T, CostEstimateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CostEstimateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CostEstimate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CostEstimateAggregateArgs>(args: Subset<T, CostEstimateAggregateArgs>): Prisma.PrismaPromise<GetCostEstimateAggregateType<T>>

    /**
     * Group by CostEstimate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostEstimateGroupByArgs} args - Group by arguments.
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
      T extends CostEstimateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CostEstimateGroupByArgs['orderBy'] }
        : { orderBy?: CostEstimateGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CostEstimateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCostEstimateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CostEstimate model
   */
  readonly fields: CostEstimateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CostEstimate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CostEstimateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends ProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProjectDefaultArgs<ExtArgs>>): Prisma__ProjectClient<$Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the CostEstimate model
   */
  interface CostEstimateFieldRefs {
    readonly id: FieldRef<"CostEstimate", 'String'>
    readonly projectId: FieldRef<"CostEstimate", 'String'>
    readonly materialCost: FieldRef<"CostEstimate", 'Float'>
    readonly labourCost: FieldRef<"CostEstimate", 'Float'>
    readonly deliveryCost: FieldRef<"CostEstimate", 'Float'>
    readonly overhead: FieldRef<"CostEstimate", 'Float'>
    readonly subtotal: FieldRef<"CostEstimate", 'Float'>
    readonly profitMarginPercent: FieldRef<"CostEstimate", 'Float'>
    readonly profitAmount: FieldRef<"CostEstimate", 'Float'>
    readonly grandTotal: FieldRef<"CostEstimate", 'Float'>
    readonly createdAt: FieldRef<"CostEstimate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CostEstimate findUnique
   */
  export type CostEstimateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * Filter, which CostEstimate to fetch.
     */
    where: CostEstimateWhereUniqueInput
  }

  /**
   * CostEstimate findUniqueOrThrow
   */
  export type CostEstimateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * Filter, which CostEstimate to fetch.
     */
    where: CostEstimateWhereUniqueInput
  }

  /**
   * CostEstimate findFirst
   */
  export type CostEstimateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * Filter, which CostEstimate to fetch.
     */
    where?: CostEstimateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostEstimates to fetch.
     */
    orderBy?: CostEstimateOrderByWithRelationInput | CostEstimateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CostEstimates.
     */
    cursor?: CostEstimateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostEstimates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostEstimates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostEstimates.
     */
    distinct?: CostEstimateScalarFieldEnum | CostEstimateScalarFieldEnum[]
  }

  /**
   * CostEstimate findFirstOrThrow
   */
  export type CostEstimateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * Filter, which CostEstimate to fetch.
     */
    where?: CostEstimateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostEstimates to fetch.
     */
    orderBy?: CostEstimateOrderByWithRelationInput | CostEstimateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CostEstimates.
     */
    cursor?: CostEstimateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostEstimates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostEstimates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostEstimates.
     */
    distinct?: CostEstimateScalarFieldEnum | CostEstimateScalarFieldEnum[]
  }

  /**
   * CostEstimate findMany
   */
  export type CostEstimateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * Filter, which CostEstimates to fetch.
     */
    where?: CostEstimateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostEstimates to fetch.
     */
    orderBy?: CostEstimateOrderByWithRelationInput | CostEstimateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CostEstimates.
     */
    cursor?: CostEstimateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostEstimates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostEstimates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostEstimates.
     */
    distinct?: CostEstimateScalarFieldEnum | CostEstimateScalarFieldEnum[]
  }

  /**
   * CostEstimate create
   */
  export type CostEstimateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * The data needed to create a CostEstimate.
     */
    data: XOR<CostEstimateCreateInput, CostEstimateUncheckedCreateInput>
  }

  /**
   * CostEstimate createMany
   */
  export type CostEstimateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CostEstimates.
     */
    data: CostEstimateCreateManyInput | CostEstimateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CostEstimate createManyAndReturn
   */
  export type CostEstimateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * The data used to create many CostEstimates.
     */
    data: CostEstimateCreateManyInput | CostEstimateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CostEstimate update
   */
  export type CostEstimateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * The data needed to update a CostEstimate.
     */
    data: XOR<CostEstimateUpdateInput, CostEstimateUncheckedUpdateInput>
    /**
     * Choose, which CostEstimate to update.
     */
    where: CostEstimateWhereUniqueInput
  }

  /**
   * CostEstimate updateMany
   */
  export type CostEstimateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CostEstimates.
     */
    data: XOR<CostEstimateUpdateManyMutationInput, CostEstimateUncheckedUpdateManyInput>
    /**
     * Filter which CostEstimates to update
     */
    where?: CostEstimateWhereInput
    /**
     * Limit how many CostEstimates to update.
     */
    limit?: number
  }

  /**
   * CostEstimate updateManyAndReturn
   */
  export type CostEstimateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * The data used to update CostEstimates.
     */
    data: XOR<CostEstimateUpdateManyMutationInput, CostEstimateUncheckedUpdateManyInput>
    /**
     * Filter which CostEstimates to update
     */
    where?: CostEstimateWhereInput
    /**
     * Limit how many CostEstimates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CostEstimate upsert
   */
  export type CostEstimateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * The filter to search for the CostEstimate to update in case it exists.
     */
    where: CostEstimateWhereUniqueInput
    /**
     * In case the CostEstimate found by the `where` argument doesn't exist, create a new CostEstimate with this data.
     */
    create: XOR<CostEstimateCreateInput, CostEstimateUncheckedCreateInput>
    /**
     * In case the CostEstimate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CostEstimateUpdateInput, CostEstimateUncheckedUpdateInput>
  }

  /**
   * CostEstimate delete
   */
  export type CostEstimateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
    /**
     * Filter which CostEstimate to delete.
     */
    where: CostEstimateWhereUniqueInput
  }

  /**
   * CostEstimate deleteMany
   */
  export type CostEstimateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CostEstimates to delete
     */
    where?: CostEstimateWhereInput
    /**
     * Limit how many CostEstimates to delete.
     */
    limit?: number
  }

  /**
   * CostEstimate without action
   */
  export type CostEstimateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostEstimate
     */
    select?: CostEstimateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostEstimate
     */
    omit?: CostEstimateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostEstimateInclude<ExtArgs> | null
  }


  /**
   * Model CreditTransaction
   */

  export type AggregateCreditTransaction = {
    _count: CreditTransactionCountAggregateOutputType | null
    _avg: CreditTransactionAvgAggregateOutputType | null
    _sum: CreditTransactionSumAggregateOutputType | null
    _min: CreditTransactionMinAggregateOutputType | null
    _max: CreditTransactionMaxAggregateOutputType | null
  }

  export type CreditTransactionAvgAggregateOutputType = {
    amount: number | null
  }

  export type CreditTransactionSumAggregateOutputType = {
    amount: number | null
  }

  export type CreditTransactionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    amount: number | null
    reason: string | null
    status: string | null
    note: string | null
    createdAt: Date | null
  }

  export type CreditTransactionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    amount: number | null
    reason: string | null
    status: string | null
    note: string | null
    createdAt: Date | null
  }

  export type CreditTransactionCountAggregateOutputType = {
    id: number
    userId: number
    amount: number
    reason: number
    status: number
    note: number
    createdAt: number
    _all: number
  }


  export type CreditTransactionAvgAggregateInputType = {
    amount?: true
  }

  export type CreditTransactionSumAggregateInputType = {
    amount?: true
  }

  export type CreditTransactionMinAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
    reason?: true
    status?: true
    note?: true
    createdAt?: true
  }

  export type CreditTransactionMaxAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
    reason?: true
    status?: true
    note?: true
    createdAt?: true
  }

  export type CreditTransactionCountAggregateInputType = {
    id?: true
    userId?: true
    amount?: true
    reason?: true
    status?: true
    note?: true
    createdAt?: true
    _all?: true
  }

  export type CreditTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CreditTransaction to aggregate.
     */
    where?: CreditTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CreditTransactions to fetch.
     */
    orderBy?: CreditTransactionOrderByWithRelationInput | CreditTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CreditTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CreditTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CreditTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CreditTransactions
    **/
    _count?: true | CreditTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CreditTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CreditTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CreditTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CreditTransactionMaxAggregateInputType
  }

  export type GetCreditTransactionAggregateType<T extends CreditTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregateCreditTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCreditTransaction[P]>
      : GetScalarType<T[P], AggregateCreditTransaction[P]>
  }




  export type CreditTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CreditTransactionWhereInput
    orderBy?: CreditTransactionOrderByWithAggregationInput | CreditTransactionOrderByWithAggregationInput[]
    by: CreditTransactionScalarFieldEnum[] | CreditTransactionScalarFieldEnum
    having?: CreditTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CreditTransactionCountAggregateInputType | true
    _avg?: CreditTransactionAvgAggregateInputType
    _sum?: CreditTransactionSumAggregateInputType
    _min?: CreditTransactionMinAggregateInputType
    _max?: CreditTransactionMaxAggregateInputType
  }

  export type CreditTransactionGroupByOutputType = {
    id: string
    userId: string
    amount: number
    reason: string
    status: string
    note: string | null
    createdAt: Date
    _count: CreditTransactionCountAggregateOutputType | null
    _avg: CreditTransactionAvgAggregateOutputType | null
    _sum: CreditTransactionSumAggregateOutputType | null
    _min: CreditTransactionMinAggregateOutputType | null
    _max: CreditTransactionMaxAggregateOutputType | null
  }

  type GetCreditTransactionGroupByPayload<T extends CreditTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CreditTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CreditTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CreditTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], CreditTransactionGroupByOutputType[P]>
        }
      >
    >


  export type CreditTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["creditTransaction"]>

  export type CreditTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["creditTransaction"]>

  export type CreditTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["creditTransaction"]>

  export type CreditTransactionSelectScalar = {
    id?: boolean
    userId?: boolean
    amount?: boolean
    reason?: boolean
    status?: boolean
    note?: boolean
    createdAt?: boolean
  }

  export type CreditTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "amount" | "reason" | "status" | "note" | "createdAt", ExtArgs["result"]["creditTransaction"]>
  export type CreditTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type CreditTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type CreditTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $CreditTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CreditTransaction"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      amount: number
      reason: string
      status: string
      note: string | null
      createdAt: Date
    }, ExtArgs["result"]["creditTransaction"]>
    composites: {}
  }

  type CreditTransactionGetPayload<S extends boolean | null | undefined | CreditTransactionDefaultArgs> = $Result.GetResult<Prisma.$CreditTransactionPayload, S>

  type CreditTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CreditTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CreditTransactionCountAggregateInputType | true
    }

  export interface CreditTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CreditTransaction'], meta: { name: 'CreditTransaction' } }
    /**
     * Find zero or one CreditTransaction that matches the filter.
     * @param {CreditTransactionFindUniqueArgs} args - Arguments to find a CreditTransaction
     * @example
     * // Get one CreditTransaction
     * const creditTransaction = await prisma.creditTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CreditTransactionFindUniqueArgs>(args: SelectSubset<T, CreditTransactionFindUniqueArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CreditTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CreditTransactionFindUniqueOrThrowArgs} args - Arguments to find a CreditTransaction
     * @example
     * // Get one CreditTransaction
     * const creditTransaction = await prisma.creditTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CreditTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, CreditTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CreditTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionFindFirstArgs} args - Arguments to find a CreditTransaction
     * @example
     * // Get one CreditTransaction
     * const creditTransaction = await prisma.creditTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CreditTransactionFindFirstArgs>(args?: SelectSubset<T, CreditTransactionFindFirstArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CreditTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionFindFirstOrThrowArgs} args - Arguments to find a CreditTransaction
     * @example
     * // Get one CreditTransaction
     * const creditTransaction = await prisma.creditTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CreditTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, CreditTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CreditTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CreditTransactions
     * const creditTransactions = await prisma.creditTransaction.findMany()
     * 
     * // Get first 10 CreditTransactions
     * const creditTransactions = await prisma.creditTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const creditTransactionWithIdOnly = await prisma.creditTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CreditTransactionFindManyArgs>(args?: SelectSubset<T, CreditTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CreditTransaction.
     * @param {CreditTransactionCreateArgs} args - Arguments to create a CreditTransaction.
     * @example
     * // Create one CreditTransaction
     * const CreditTransaction = await prisma.creditTransaction.create({
     *   data: {
     *     // ... data to create a CreditTransaction
     *   }
     * })
     * 
     */
    create<T extends CreditTransactionCreateArgs>(args: SelectSubset<T, CreditTransactionCreateArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CreditTransactions.
     * @param {CreditTransactionCreateManyArgs} args - Arguments to create many CreditTransactions.
     * @example
     * // Create many CreditTransactions
     * const creditTransaction = await prisma.creditTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CreditTransactionCreateManyArgs>(args?: SelectSubset<T, CreditTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CreditTransactions and returns the data saved in the database.
     * @param {CreditTransactionCreateManyAndReturnArgs} args - Arguments to create many CreditTransactions.
     * @example
     * // Create many CreditTransactions
     * const creditTransaction = await prisma.creditTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CreditTransactions and only return the `id`
     * const creditTransactionWithIdOnly = await prisma.creditTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CreditTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, CreditTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CreditTransaction.
     * @param {CreditTransactionDeleteArgs} args - Arguments to delete one CreditTransaction.
     * @example
     * // Delete one CreditTransaction
     * const CreditTransaction = await prisma.creditTransaction.delete({
     *   where: {
     *     // ... filter to delete one CreditTransaction
     *   }
     * })
     * 
     */
    delete<T extends CreditTransactionDeleteArgs>(args: SelectSubset<T, CreditTransactionDeleteArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CreditTransaction.
     * @param {CreditTransactionUpdateArgs} args - Arguments to update one CreditTransaction.
     * @example
     * // Update one CreditTransaction
     * const creditTransaction = await prisma.creditTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CreditTransactionUpdateArgs>(args: SelectSubset<T, CreditTransactionUpdateArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CreditTransactions.
     * @param {CreditTransactionDeleteManyArgs} args - Arguments to filter CreditTransactions to delete.
     * @example
     * // Delete a few CreditTransactions
     * const { count } = await prisma.creditTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CreditTransactionDeleteManyArgs>(args?: SelectSubset<T, CreditTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CreditTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CreditTransactions
     * const creditTransaction = await prisma.creditTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CreditTransactionUpdateManyArgs>(args: SelectSubset<T, CreditTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CreditTransactions and returns the data updated in the database.
     * @param {CreditTransactionUpdateManyAndReturnArgs} args - Arguments to update many CreditTransactions.
     * @example
     * // Update many CreditTransactions
     * const creditTransaction = await prisma.creditTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CreditTransactions and only return the `id`
     * const creditTransactionWithIdOnly = await prisma.creditTransaction.updateManyAndReturn({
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
    updateManyAndReturn<T extends CreditTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, CreditTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CreditTransaction.
     * @param {CreditTransactionUpsertArgs} args - Arguments to update or create a CreditTransaction.
     * @example
     * // Update or create a CreditTransaction
     * const creditTransaction = await prisma.creditTransaction.upsert({
     *   create: {
     *     // ... data to create a CreditTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CreditTransaction we want to update
     *   }
     * })
     */
    upsert<T extends CreditTransactionUpsertArgs>(args: SelectSubset<T, CreditTransactionUpsertArgs<ExtArgs>>): Prisma__CreditTransactionClient<$Result.GetResult<Prisma.$CreditTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CreditTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionCountArgs} args - Arguments to filter CreditTransactions to count.
     * @example
     * // Count the number of CreditTransactions
     * const count = await prisma.creditTransaction.count({
     *   where: {
     *     // ... the filter for the CreditTransactions we want to count
     *   }
     * })
    **/
    count<T extends CreditTransactionCountArgs>(
      args?: Subset<T, CreditTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CreditTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CreditTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CreditTransactionAggregateArgs>(args: Subset<T, CreditTransactionAggregateArgs>): Prisma.PrismaPromise<GetCreditTransactionAggregateType<T>>

    /**
     * Group by CreditTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CreditTransactionGroupByArgs} args - Group by arguments.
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
      T extends CreditTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CreditTransactionGroupByArgs['orderBy'] }
        : { orderBy?: CreditTransactionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CreditTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCreditTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CreditTransaction model
   */
  readonly fields: CreditTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CreditTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CreditTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the CreditTransaction model
   */
  interface CreditTransactionFieldRefs {
    readonly id: FieldRef<"CreditTransaction", 'String'>
    readonly userId: FieldRef<"CreditTransaction", 'String'>
    readonly amount: FieldRef<"CreditTransaction", 'Int'>
    readonly reason: FieldRef<"CreditTransaction", 'String'>
    readonly status: FieldRef<"CreditTransaction", 'String'>
    readonly note: FieldRef<"CreditTransaction", 'String'>
    readonly createdAt: FieldRef<"CreditTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CreditTransaction findUnique
   */
  export type CreditTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CreditTransaction to fetch.
     */
    where: CreditTransactionWhereUniqueInput
  }

  /**
   * CreditTransaction findUniqueOrThrow
   */
  export type CreditTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CreditTransaction to fetch.
     */
    where: CreditTransactionWhereUniqueInput
  }

  /**
   * CreditTransaction findFirst
   */
  export type CreditTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CreditTransaction to fetch.
     */
    where?: CreditTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CreditTransactions to fetch.
     */
    orderBy?: CreditTransactionOrderByWithRelationInput | CreditTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CreditTransactions.
     */
    cursor?: CreditTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CreditTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CreditTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CreditTransactions.
     */
    distinct?: CreditTransactionScalarFieldEnum | CreditTransactionScalarFieldEnum[]
  }

  /**
   * CreditTransaction findFirstOrThrow
   */
  export type CreditTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CreditTransaction to fetch.
     */
    where?: CreditTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CreditTransactions to fetch.
     */
    orderBy?: CreditTransactionOrderByWithRelationInput | CreditTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CreditTransactions.
     */
    cursor?: CreditTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CreditTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CreditTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CreditTransactions.
     */
    distinct?: CreditTransactionScalarFieldEnum | CreditTransactionScalarFieldEnum[]
  }

  /**
   * CreditTransaction findMany
   */
  export type CreditTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * Filter, which CreditTransactions to fetch.
     */
    where?: CreditTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CreditTransactions to fetch.
     */
    orderBy?: CreditTransactionOrderByWithRelationInput | CreditTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CreditTransactions.
     */
    cursor?: CreditTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CreditTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CreditTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CreditTransactions.
     */
    distinct?: CreditTransactionScalarFieldEnum | CreditTransactionScalarFieldEnum[]
  }

  /**
   * CreditTransaction create
   */
  export type CreditTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a CreditTransaction.
     */
    data: XOR<CreditTransactionCreateInput, CreditTransactionUncheckedCreateInput>
  }

  /**
   * CreditTransaction createMany
   */
  export type CreditTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CreditTransactions.
     */
    data: CreditTransactionCreateManyInput | CreditTransactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CreditTransaction createManyAndReturn
   */
  export type CreditTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many CreditTransactions.
     */
    data: CreditTransactionCreateManyInput | CreditTransactionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CreditTransaction update
   */
  export type CreditTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a CreditTransaction.
     */
    data: XOR<CreditTransactionUpdateInput, CreditTransactionUncheckedUpdateInput>
    /**
     * Choose, which CreditTransaction to update.
     */
    where: CreditTransactionWhereUniqueInput
  }

  /**
   * CreditTransaction updateMany
   */
  export type CreditTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CreditTransactions.
     */
    data: XOR<CreditTransactionUpdateManyMutationInput, CreditTransactionUncheckedUpdateManyInput>
    /**
     * Filter which CreditTransactions to update
     */
    where?: CreditTransactionWhereInput
    /**
     * Limit how many CreditTransactions to update.
     */
    limit?: number
  }

  /**
   * CreditTransaction updateManyAndReturn
   */
  export type CreditTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * The data used to update CreditTransactions.
     */
    data: XOR<CreditTransactionUpdateManyMutationInput, CreditTransactionUncheckedUpdateManyInput>
    /**
     * Filter which CreditTransactions to update
     */
    where?: CreditTransactionWhereInput
    /**
     * Limit how many CreditTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CreditTransaction upsert
   */
  export type CreditTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the CreditTransaction to update in case it exists.
     */
    where: CreditTransactionWhereUniqueInput
    /**
     * In case the CreditTransaction found by the `where` argument doesn't exist, create a new CreditTransaction with this data.
     */
    create: XOR<CreditTransactionCreateInput, CreditTransactionUncheckedCreateInput>
    /**
     * In case the CreditTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CreditTransactionUpdateInput, CreditTransactionUncheckedUpdateInput>
  }

  /**
   * CreditTransaction delete
   */
  export type CreditTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
    /**
     * Filter which CreditTransaction to delete.
     */
    where: CreditTransactionWhereUniqueInput
  }

  /**
   * CreditTransaction deleteMany
   */
  export type CreditTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CreditTransactions to delete
     */
    where?: CreditTransactionWhereInput
    /**
     * Limit how many CreditTransactions to delete.
     */
    limit?: number
  }

  /**
   * CreditTransaction without action
   */
  export type CreditTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CreditTransaction
     */
    select?: CreditTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CreditTransaction
     */
    omit?: CreditTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CreditTransactionInclude<ExtArgs> | null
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


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    fullName: 'fullName',
    businessName: 'businessName',
    createdAt: 'createdAt',
    creditBalance: 'creditBalance',
    isAdmin: 'isAdmin',
    hub: 'hub',
    city: 'city',
    hasSetHub: 'hasSetHub',
    labourRate: 'labourRate',
    deliveryWithinPrice: 'deliveryWithinPrice',
    deliveryOutsidePrice: 'deliveryOutsidePrice',
    overheadPercent: 'overheadPercent',
    profitMarginPercent: 'profitMarginPercent'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ProjectScalarFieldEnum: {
    id: 'id',
    ownerId: 'ownerId',
    clientName: 'clientName',
    projectName: 'projectName',
    projectNumber: 'projectNumber',
    furnitureType: 'furnitureType',
    material: 'material',
    roomWidth: 'roomWidth',
    roomHeight: 'roomHeight',
    roomDepth: 'roomDepth',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum]


  export const FurnitureTypeScalarFieldEnum: {
    id: 'id',
    name: 'name',
    category: 'category',
    validMaterials: 'validMaterials',
    minWidth: 'minWidth',
    maxWidth: 'maxWidth',
    minHeight: 'minHeight',
    maxHeight: 'maxHeight',
    minDepth: 'minDepth',
    maxDepth: 'maxDepth'
  };

  export type FurnitureTypeScalarFieldEnum = (typeof FurnitureTypeScalarFieldEnum)[keyof typeof FurnitureTypeScalarFieldEnum]


  export const DesignScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    componentJson: 'componentJson',
    imageUrl: 'imageUrl',
    furnitureType: 'furnitureType',
    isConfirmed: 'isConfirmed',
    createdAt: 'createdAt',
    view3dUnlocked: 'view3dUnlocked',
    hub: 'hub',
    city: 'city',
    hasSetHub: 'hasSetHub'
  };

  export type DesignScalarFieldEnum = (typeof DesignScalarFieldEnum)[keyof typeof DesignScalarFieldEnum]


  export const EditHistoryScalarFieldEnum: {
    id: 'id',
    designId: 'designId',
    previousComponentJson: 'previousComponentJson',
    previousImageUrl: 'previousImageUrl',
    instruction: 'instruction',
    createdAt: 'createdAt'
  };

  export type EditHistoryScalarFieldEnum = (typeof EditHistoryScalarFieldEnum)[keyof typeof EditHistoryScalarFieldEnum]


  export const MaterialBreakdownScalarFieldEnum: {
    id: 'id',
    designId: 'designId',
    breakdown: 'breakdown',
    createdAt: 'createdAt'
  };

  export type MaterialBreakdownScalarFieldEnum = (typeof MaterialBreakdownScalarFieldEnum)[keyof typeof MaterialBreakdownScalarFieldEnum]


  export const CostEstimateScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    materialCost: 'materialCost',
    labourCost: 'labourCost',
    deliveryCost: 'deliveryCost',
    overhead: 'overhead',
    subtotal: 'subtotal',
    profitMarginPercent: 'profitMarginPercent',
    profitAmount: 'profitAmount',
    grandTotal: 'grandTotal',
    createdAt: 'createdAt'
  };

  export type CostEstimateScalarFieldEnum = (typeof CostEstimateScalarFieldEnum)[keyof typeof CostEstimateScalarFieldEnum]


  export const CreditTransactionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    amount: 'amount',
    reason: 'reason',
    status: 'status',
    note: 'note',
    createdAt: 'createdAt'
  };

  export type CreditTransactionScalarFieldEnum = (typeof CreditTransactionScalarFieldEnum)[keyof typeof CreditTransactionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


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


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    fullName?: StringNullableFilter<"User"> | string | null
    businessName?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    creditBalance?: IntFilter<"User"> | number
    isAdmin?: BoolFilter<"User"> | boolean
    hub?: StringNullableFilter<"User"> | string | null
    city?: StringNullableFilter<"User"> | string | null
    hasSetHub?: BoolFilter<"User"> | boolean
    labourRate?: FloatNullableFilter<"User"> | number | null
    deliveryWithinPrice?: FloatNullableFilter<"User"> | number | null
    deliveryOutsidePrice?: FloatNullableFilter<"User"> | number | null
    overheadPercent?: FloatNullableFilter<"User"> | number | null
    profitMarginPercent?: FloatNullableFilter<"User"> | number | null
    projects?: ProjectListRelationFilter
    creditTransactions?: CreditTransactionListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    fullName?: SortOrderInput | SortOrder
    businessName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    creditBalance?: SortOrder
    isAdmin?: SortOrder
    hub?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    hasSetHub?: SortOrder
    labourRate?: SortOrderInput | SortOrder
    deliveryWithinPrice?: SortOrderInput | SortOrder
    deliveryOutsidePrice?: SortOrderInput | SortOrder
    overheadPercent?: SortOrderInput | SortOrder
    profitMarginPercent?: SortOrderInput | SortOrder
    projects?: ProjectOrderByRelationAggregateInput
    creditTransactions?: CreditTransactionOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    fullName?: StringNullableFilter<"User"> | string | null
    businessName?: StringNullableFilter<"User"> | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    creditBalance?: IntFilter<"User"> | number
    isAdmin?: BoolFilter<"User"> | boolean
    hub?: StringNullableFilter<"User"> | string | null
    city?: StringNullableFilter<"User"> | string | null
    hasSetHub?: BoolFilter<"User"> | boolean
    labourRate?: FloatNullableFilter<"User"> | number | null
    deliveryWithinPrice?: FloatNullableFilter<"User"> | number | null
    deliveryOutsidePrice?: FloatNullableFilter<"User"> | number | null
    overheadPercent?: FloatNullableFilter<"User"> | number | null
    profitMarginPercent?: FloatNullableFilter<"User"> | number | null
    projects?: ProjectListRelationFilter
    creditTransactions?: CreditTransactionListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    fullName?: SortOrderInput | SortOrder
    businessName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    creditBalance?: SortOrder
    isAdmin?: SortOrder
    hub?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    hasSetHub?: SortOrder
    labourRate?: SortOrderInput | SortOrder
    deliveryWithinPrice?: SortOrderInput | SortOrder
    deliveryOutsidePrice?: SortOrderInput | SortOrder
    overheadPercent?: SortOrderInput | SortOrder
    profitMarginPercent?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    fullName?: StringNullableWithAggregatesFilter<"User"> | string | null
    businessName?: StringNullableWithAggregatesFilter<"User"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    creditBalance?: IntWithAggregatesFilter<"User"> | number
    isAdmin?: BoolWithAggregatesFilter<"User"> | boolean
    hub?: StringNullableWithAggregatesFilter<"User"> | string | null
    city?: StringNullableWithAggregatesFilter<"User"> | string | null
    hasSetHub?: BoolWithAggregatesFilter<"User"> | boolean
    labourRate?: FloatNullableWithAggregatesFilter<"User"> | number | null
    deliveryWithinPrice?: FloatNullableWithAggregatesFilter<"User"> | number | null
    deliveryOutsidePrice?: FloatNullableWithAggregatesFilter<"User"> | number | null
    overheadPercent?: FloatNullableWithAggregatesFilter<"User"> | number | null
    profitMarginPercent?: FloatNullableWithAggregatesFilter<"User"> | number | null
  }

  export type ProjectWhereInput = {
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    id?: StringFilter<"Project"> | string
    ownerId?: StringFilter<"Project"> | string
    clientName?: StringNullableFilter<"Project"> | string | null
    projectName?: StringNullableFilter<"Project"> | string | null
    projectNumber?: IntFilter<"Project"> | number
    furnitureType?: StringNullableFilter<"Project"> | string | null
    material?: StringNullableFilter<"Project"> | string | null
    roomWidth?: FloatNullableFilter<"Project"> | number | null
    roomHeight?: FloatNullableFilter<"Project"> | number | null
    roomDepth?: FloatNullableFilter<"Project"> | number | null
    status?: StringFilter<"Project"> | string
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    owner?: XOR<UserScalarRelationFilter, UserWhereInput>
    designs?: DesignListRelationFilter
    costEstimates?: CostEstimateListRelationFilter
  }

  export type ProjectOrderByWithRelationInput = {
    id?: SortOrder
    ownerId?: SortOrder
    clientName?: SortOrderInput | SortOrder
    projectName?: SortOrderInput | SortOrder
    projectNumber?: SortOrder
    furnitureType?: SortOrderInput | SortOrder
    material?: SortOrderInput | SortOrder
    roomWidth?: SortOrderInput | SortOrder
    roomHeight?: SortOrderInput | SortOrder
    roomDepth?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    owner?: UserOrderByWithRelationInput
    designs?: DesignOrderByRelationAggregateInput
    costEstimates?: CostEstimateOrderByRelationAggregateInput
  }

  export type ProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProjectWhereInput | ProjectWhereInput[]
    OR?: ProjectWhereInput[]
    NOT?: ProjectWhereInput | ProjectWhereInput[]
    ownerId?: StringFilter<"Project"> | string
    clientName?: StringNullableFilter<"Project"> | string | null
    projectName?: StringNullableFilter<"Project"> | string | null
    projectNumber?: IntFilter<"Project"> | number
    furnitureType?: StringNullableFilter<"Project"> | string | null
    material?: StringNullableFilter<"Project"> | string | null
    roomWidth?: FloatNullableFilter<"Project"> | number | null
    roomHeight?: FloatNullableFilter<"Project"> | number | null
    roomDepth?: FloatNullableFilter<"Project"> | number | null
    status?: StringFilter<"Project"> | string
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
    owner?: XOR<UserScalarRelationFilter, UserWhereInput>
    designs?: DesignListRelationFilter
    costEstimates?: CostEstimateListRelationFilter
  }, "id">

  export type ProjectOrderByWithAggregationInput = {
    id?: SortOrder
    ownerId?: SortOrder
    clientName?: SortOrderInput | SortOrder
    projectName?: SortOrderInput | SortOrder
    projectNumber?: SortOrder
    furnitureType?: SortOrderInput | SortOrder
    material?: SortOrderInput | SortOrder
    roomWidth?: SortOrderInput | SortOrder
    roomHeight?: SortOrderInput | SortOrder
    roomDepth?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProjectCountOrderByAggregateInput
    _avg?: ProjectAvgOrderByAggregateInput
    _max?: ProjectMaxOrderByAggregateInput
    _min?: ProjectMinOrderByAggregateInput
    _sum?: ProjectSumOrderByAggregateInput
  }

  export type ProjectScalarWhereWithAggregatesInput = {
    AND?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    OR?: ProjectScalarWhereWithAggregatesInput[]
    NOT?: ProjectScalarWhereWithAggregatesInput | ProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Project"> | string
    ownerId?: StringWithAggregatesFilter<"Project"> | string
    clientName?: StringNullableWithAggregatesFilter<"Project"> | string | null
    projectName?: StringNullableWithAggregatesFilter<"Project"> | string | null
    projectNumber?: IntWithAggregatesFilter<"Project"> | number
    furnitureType?: StringNullableWithAggregatesFilter<"Project"> | string | null
    material?: StringNullableWithAggregatesFilter<"Project"> | string | null
    roomWidth?: FloatNullableWithAggregatesFilter<"Project"> | number | null
    roomHeight?: FloatNullableWithAggregatesFilter<"Project"> | number | null
    roomDepth?: FloatNullableWithAggregatesFilter<"Project"> | number | null
    status?: StringWithAggregatesFilter<"Project"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Project"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Project"> | Date | string
  }

  export type FurnitureTypeWhereInput = {
    AND?: FurnitureTypeWhereInput | FurnitureTypeWhereInput[]
    OR?: FurnitureTypeWhereInput[]
    NOT?: FurnitureTypeWhereInput | FurnitureTypeWhereInput[]
    id?: StringFilter<"FurnitureType"> | string
    name?: StringFilter<"FurnitureType"> | string
    category?: StringFilter<"FurnitureType"> | string
    validMaterials?: StringNullableListFilter<"FurnitureType">
    minWidth?: FloatNullableFilter<"FurnitureType"> | number | null
    maxWidth?: FloatNullableFilter<"FurnitureType"> | number | null
    minHeight?: FloatNullableFilter<"FurnitureType"> | number | null
    maxHeight?: FloatNullableFilter<"FurnitureType"> | number | null
    minDepth?: FloatNullableFilter<"FurnitureType"> | number | null
    maxDepth?: FloatNullableFilter<"FurnitureType"> | number | null
  }

  export type FurnitureTypeOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    validMaterials?: SortOrder
    minWidth?: SortOrderInput | SortOrder
    maxWidth?: SortOrderInput | SortOrder
    minHeight?: SortOrderInput | SortOrder
    maxHeight?: SortOrderInput | SortOrder
    minDepth?: SortOrderInput | SortOrder
    maxDepth?: SortOrderInput | SortOrder
  }

  export type FurnitureTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: FurnitureTypeWhereInput | FurnitureTypeWhereInput[]
    OR?: FurnitureTypeWhereInput[]
    NOT?: FurnitureTypeWhereInput | FurnitureTypeWhereInput[]
    category?: StringFilter<"FurnitureType"> | string
    validMaterials?: StringNullableListFilter<"FurnitureType">
    minWidth?: FloatNullableFilter<"FurnitureType"> | number | null
    maxWidth?: FloatNullableFilter<"FurnitureType"> | number | null
    minHeight?: FloatNullableFilter<"FurnitureType"> | number | null
    maxHeight?: FloatNullableFilter<"FurnitureType"> | number | null
    minDepth?: FloatNullableFilter<"FurnitureType"> | number | null
    maxDepth?: FloatNullableFilter<"FurnitureType"> | number | null
  }, "id" | "name">

  export type FurnitureTypeOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    validMaterials?: SortOrder
    minWidth?: SortOrderInput | SortOrder
    maxWidth?: SortOrderInput | SortOrder
    minHeight?: SortOrderInput | SortOrder
    maxHeight?: SortOrderInput | SortOrder
    minDepth?: SortOrderInput | SortOrder
    maxDepth?: SortOrderInput | SortOrder
    _count?: FurnitureTypeCountOrderByAggregateInput
    _avg?: FurnitureTypeAvgOrderByAggregateInput
    _max?: FurnitureTypeMaxOrderByAggregateInput
    _min?: FurnitureTypeMinOrderByAggregateInput
    _sum?: FurnitureTypeSumOrderByAggregateInput
  }

  export type FurnitureTypeScalarWhereWithAggregatesInput = {
    AND?: FurnitureTypeScalarWhereWithAggregatesInput | FurnitureTypeScalarWhereWithAggregatesInput[]
    OR?: FurnitureTypeScalarWhereWithAggregatesInput[]
    NOT?: FurnitureTypeScalarWhereWithAggregatesInput | FurnitureTypeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FurnitureType"> | string
    name?: StringWithAggregatesFilter<"FurnitureType"> | string
    category?: StringWithAggregatesFilter<"FurnitureType"> | string
    validMaterials?: StringNullableListFilter<"FurnitureType">
    minWidth?: FloatNullableWithAggregatesFilter<"FurnitureType"> | number | null
    maxWidth?: FloatNullableWithAggregatesFilter<"FurnitureType"> | number | null
    minHeight?: FloatNullableWithAggregatesFilter<"FurnitureType"> | number | null
    maxHeight?: FloatNullableWithAggregatesFilter<"FurnitureType"> | number | null
    minDepth?: FloatNullableWithAggregatesFilter<"FurnitureType"> | number | null
    maxDepth?: FloatNullableWithAggregatesFilter<"FurnitureType"> | number | null
  }

  export type DesignWhereInput = {
    AND?: DesignWhereInput | DesignWhereInput[]
    OR?: DesignWhereInput[]
    NOT?: DesignWhereInput | DesignWhereInput[]
    id?: StringFilter<"Design"> | string
    projectId?: StringFilter<"Design"> | string
    componentJson?: JsonFilter<"Design">
    imageUrl?: StringNullableFilter<"Design"> | string | null
    furnitureType?: StringNullableFilter<"Design"> | string | null
    isConfirmed?: BoolFilter<"Design"> | boolean
    createdAt?: DateTimeFilter<"Design"> | Date | string
    view3dUnlocked?: BoolFilter<"Design"> | boolean
    hub?: StringNullableFilter<"Design"> | string | null
    city?: StringNullableFilter<"Design"> | string | null
    hasSetHub?: BoolFilter<"Design"> | boolean
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
    editHistory?: EditHistoryListRelationFilter
    materialBreakdown?: MaterialBreakdownListRelationFilter
  }

  export type DesignOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    componentJson?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    furnitureType?: SortOrderInput | SortOrder
    isConfirmed?: SortOrder
    createdAt?: SortOrder
    view3dUnlocked?: SortOrder
    hub?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    hasSetHub?: SortOrder
    project?: ProjectOrderByWithRelationInput
    editHistory?: EditHistoryOrderByRelationAggregateInput
    materialBreakdown?: MaterialBreakdownOrderByRelationAggregateInput
  }

  export type DesignWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DesignWhereInput | DesignWhereInput[]
    OR?: DesignWhereInput[]
    NOT?: DesignWhereInput | DesignWhereInput[]
    projectId?: StringFilter<"Design"> | string
    componentJson?: JsonFilter<"Design">
    imageUrl?: StringNullableFilter<"Design"> | string | null
    furnitureType?: StringNullableFilter<"Design"> | string | null
    isConfirmed?: BoolFilter<"Design"> | boolean
    createdAt?: DateTimeFilter<"Design"> | Date | string
    view3dUnlocked?: BoolFilter<"Design"> | boolean
    hub?: StringNullableFilter<"Design"> | string | null
    city?: StringNullableFilter<"Design"> | string | null
    hasSetHub?: BoolFilter<"Design"> | boolean
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
    editHistory?: EditHistoryListRelationFilter
    materialBreakdown?: MaterialBreakdownListRelationFilter
  }, "id">

  export type DesignOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    componentJson?: SortOrder
    imageUrl?: SortOrderInput | SortOrder
    furnitureType?: SortOrderInput | SortOrder
    isConfirmed?: SortOrder
    createdAt?: SortOrder
    view3dUnlocked?: SortOrder
    hub?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    hasSetHub?: SortOrder
    _count?: DesignCountOrderByAggregateInput
    _max?: DesignMaxOrderByAggregateInput
    _min?: DesignMinOrderByAggregateInput
  }

  export type DesignScalarWhereWithAggregatesInput = {
    AND?: DesignScalarWhereWithAggregatesInput | DesignScalarWhereWithAggregatesInput[]
    OR?: DesignScalarWhereWithAggregatesInput[]
    NOT?: DesignScalarWhereWithAggregatesInput | DesignScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Design"> | string
    projectId?: StringWithAggregatesFilter<"Design"> | string
    componentJson?: JsonWithAggregatesFilter<"Design">
    imageUrl?: StringNullableWithAggregatesFilter<"Design"> | string | null
    furnitureType?: StringNullableWithAggregatesFilter<"Design"> | string | null
    isConfirmed?: BoolWithAggregatesFilter<"Design"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Design"> | Date | string
    view3dUnlocked?: BoolWithAggregatesFilter<"Design"> | boolean
    hub?: StringNullableWithAggregatesFilter<"Design"> | string | null
    city?: StringNullableWithAggregatesFilter<"Design"> | string | null
    hasSetHub?: BoolWithAggregatesFilter<"Design"> | boolean
  }

  export type EditHistoryWhereInput = {
    AND?: EditHistoryWhereInput | EditHistoryWhereInput[]
    OR?: EditHistoryWhereInput[]
    NOT?: EditHistoryWhereInput | EditHistoryWhereInput[]
    id?: StringFilter<"EditHistory"> | string
    designId?: StringFilter<"EditHistory"> | string
    previousComponentJson?: JsonFilter<"EditHistory">
    previousImageUrl?: StringNullableFilter<"EditHistory"> | string | null
    instruction?: StringFilter<"EditHistory"> | string
    createdAt?: DateTimeFilter<"EditHistory"> | Date | string
    design?: XOR<DesignScalarRelationFilter, DesignWhereInput>
  }

  export type EditHistoryOrderByWithRelationInput = {
    id?: SortOrder
    designId?: SortOrder
    previousComponentJson?: SortOrder
    previousImageUrl?: SortOrderInput | SortOrder
    instruction?: SortOrder
    createdAt?: SortOrder
    design?: DesignOrderByWithRelationInput
  }

  export type EditHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EditHistoryWhereInput | EditHistoryWhereInput[]
    OR?: EditHistoryWhereInput[]
    NOT?: EditHistoryWhereInput | EditHistoryWhereInput[]
    designId?: StringFilter<"EditHistory"> | string
    previousComponentJson?: JsonFilter<"EditHistory">
    previousImageUrl?: StringNullableFilter<"EditHistory"> | string | null
    instruction?: StringFilter<"EditHistory"> | string
    createdAt?: DateTimeFilter<"EditHistory"> | Date | string
    design?: XOR<DesignScalarRelationFilter, DesignWhereInput>
  }, "id">

  export type EditHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    designId?: SortOrder
    previousComponentJson?: SortOrder
    previousImageUrl?: SortOrderInput | SortOrder
    instruction?: SortOrder
    createdAt?: SortOrder
    _count?: EditHistoryCountOrderByAggregateInput
    _max?: EditHistoryMaxOrderByAggregateInput
    _min?: EditHistoryMinOrderByAggregateInput
  }

  export type EditHistoryScalarWhereWithAggregatesInput = {
    AND?: EditHistoryScalarWhereWithAggregatesInput | EditHistoryScalarWhereWithAggregatesInput[]
    OR?: EditHistoryScalarWhereWithAggregatesInput[]
    NOT?: EditHistoryScalarWhereWithAggregatesInput | EditHistoryScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"EditHistory"> | string
    designId?: StringWithAggregatesFilter<"EditHistory"> | string
    previousComponentJson?: JsonWithAggregatesFilter<"EditHistory">
    previousImageUrl?: StringNullableWithAggregatesFilter<"EditHistory"> | string | null
    instruction?: StringWithAggregatesFilter<"EditHistory"> | string
    createdAt?: DateTimeWithAggregatesFilter<"EditHistory"> | Date | string
  }

  export type MaterialBreakdownWhereInput = {
    AND?: MaterialBreakdownWhereInput | MaterialBreakdownWhereInput[]
    OR?: MaterialBreakdownWhereInput[]
    NOT?: MaterialBreakdownWhereInput | MaterialBreakdownWhereInput[]
    id?: StringFilter<"MaterialBreakdown"> | string
    designId?: StringFilter<"MaterialBreakdown"> | string
    breakdown?: JsonFilter<"MaterialBreakdown">
    createdAt?: DateTimeFilter<"MaterialBreakdown"> | Date | string
    design?: XOR<DesignScalarRelationFilter, DesignWhereInput>
  }

  export type MaterialBreakdownOrderByWithRelationInput = {
    id?: SortOrder
    designId?: SortOrder
    breakdown?: SortOrder
    createdAt?: SortOrder
    design?: DesignOrderByWithRelationInput
  }

  export type MaterialBreakdownWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MaterialBreakdownWhereInput | MaterialBreakdownWhereInput[]
    OR?: MaterialBreakdownWhereInput[]
    NOT?: MaterialBreakdownWhereInput | MaterialBreakdownWhereInput[]
    designId?: StringFilter<"MaterialBreakdown"> | string
    breakdown?: JsonFilter<"MaterialBreakdown">
    createdAt?: DateTimeFilter<"MaterialBreakdown"> | Date | string
    design?: XOR<DesignScalarRelationFilter, DesignWhereInput>
  }, "id">

  export type MaterialBreakdownOrderByWithAggregationInput = {
    id?: SortOrder
    designId?: SortOrder
    breakdown?: SortOrder
    createdAt?: SortOrder
    _count?: MaterialBreakdownCountOrderByAggregateInput
    _max?: MaterialBreakdownMaxOrderByAggregateInput
    _min?: MaterialBreakdownMinOrderByAggregateInput
  }

  export type MaterialBreakdownScalarWhereWithAggregatesInput = {
    AND?: MaterialBreakdownScalarWhereWithAggregatesInput | MaterialBreakdownScalarWhereWithAggregatesInput[]
    OR?: MaterialBreakdownScalarWhereWithAggregatesInput[]
    NOT?: MaterialBreakdownScalarWhereWithAggregatesInput | MaterialBreakdownScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MaterialBreakdown"> | string
    designId?: StringWithAggregatesFilter<"MaterialBreakdown"> | string
    breakdown?: JsonWithAggregatesFilter<"MaterialBreakdown">
    createdAt?: DateTimeWithAggregatesFilter<"MaterialBreakdown"> | Date | string
  }

  export type CostEstimateWhereInput = {
    AND?: CostEstimateWhereInput | CostEstimateWhereInput[]
    OR?: CostEstimateWhereInput[]
    NOT?: CostEstimateWhereInput | CostEstimateWhereInput[]
    id?: StringFilter<"CostEstimate"> | string
    projectId?: StringFilter<"CostEstimate"> | string
    materialCost?: FloatFilter<"CostEstimate"> | number
    labourCost?: FloatFilter<"CostEstimate"> | number
    deliveryCost?: FloatFilter<"CostEstimate"> | number
    overhead?: FloatFilter<"CostEstimate"> | number
    subtotal?: FloatFilter<"CostEstimate"> | number
    profitMarginPercent?: FloatFilter<"CostEstimate"> | number
    profitAmount?: FloatFilter<"CostEstimate"> | number
    grandTotal?: FloatFilter<"CostEstimate"> | number
    createdAt?: DateTimeFilter<"CostEstimate"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }

  export type CostEstimateOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
    createdAt?: SortOrder
    project?: ProjectOrderByWithRelationInput
  }

  export type CostEstimateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CostEstimateWhereInput | CostEstimateWhereInput[]
    OR?: CostEstimateWhereInput[]
    NOT?: CostEstimateWhereInput | CostEstimateWhereInput[]
    projectId?: StringFilter<"CostEstimate"> | string
    materialCost?: FloatFilter<"CostEstimate"> | number
    labourCost?: FloatFilter<"CostEstimate"> | number
    deliveryCost?: FloatFilter<"CostEstimate"> | number
    overhead?: FloatFilter<"CostEstimate"> | number
    subtotal?: FloatFilter<"CostEstimate"> | number
    profitMarginPercent?: FloatFilter<"CostEstimate"> | number
    profitAmount?: FloatFilter<"CostEstimate"> | number
    grandTotal?: FloatFilter<"CostEstimate"> | number
    createdAt?: DateTimeFilter<"CostEstimate"> | Date | string
    project?: XOR<ProjectScalarRelationFilter, ProjectWhereInput>
  }, "id">

  export type CostEstimateOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
    createdAt?: SortOrder
    _count?: CostEstimateCountOrderByAggregateInput
    _avg?: CostEstimateAvgOrderByAggregateInput
    _max?: CostEstimateMaxOrderByAggregateInput
    _min?: CostEstimateMinOrderByAggregateInput
    _sum?: CostEstimateSumOrderByAggregateInput
  }

  export type CostEstimateScalarWhereWithAggregatesInput = {
    AND?: CostEstimateScalarWhereWithAggregatesInput | CostEstimateScalarWhereWithAggregatesInput[]
    OR?: CostEstimateScalarWhereWithAggregatesInput[]
    NOT?: CostEstimateScalarWhereWithAggregatesInput | CostEstimateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CostEstimate"> | string
    projectId?: StringWithAggregatesFilter<"CostEstimate"> | string
    materialCost?: FloatWithAggregatesFilter<"CostEstimate"> | number
    labourCost?: FloatWithAggregatesFilter<"CostEstimate"> | number
    deliveryCost?: FloatWithAggregatesFilter<"CostEstimate"> | number
    overhead?: FloatWithAggregatesFilter<"CostEstimate"> | number
    subtotal?: FloatWithAggregatesFilter<"CostEstimate"> | number
    profitMarginPercent?: FloatWithAggregatesFilter<"CostEstimate"> | number
    profitAmount?: FloatWithAggregatesFilter<"CostEstimate"> | number
    grandTotal?: FloatWithAggregatesFilter<"CostEstimate"> | number
    createdAt?: DateTimeWithAggregatesFilter<"CostEstimate"> | Date | string
  }

  export type CreditTransactionWhereInput = {
    AND?: CreditTransactionWhereInput | CreditTransactionWhereInput[]
    OR?: CreditTransactionWhereInput[]
    NOT?: CreditTransactionWhereInput | CreditTransactionWhereInput[]
    id?: StringFilter<"CreditTransaction"> | string
    userId?: StringFilter<"CreditTransaction"> | string
    amount?: IntFilter<"CreditTransaction"> | number
    reason?: StringFilter<"CreditTransaction"> | string
    status?: StringFilter<"CreditTransaction"> | string
    note?: StringNullableFilter<"CreditTransaction"> | string | null
    createdAt?: DateTimeFilter<"CreditTransaction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type CreditTransactionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type CreditTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CreditTransactionWhereInput | CreditTransactionWhereInput[]
    OR?: CreditTransactionWhereInput[]
    NOT?: CreditTransactionWhereInput | CreditTransactionWhereInput[]
    userId?: StringFilter<"CreditTransaction"> | string
    amount?: IntFilter<"CreditTransaction"> | number
    reason?: StringFilter<"CreditTransaction"> | string
    status?: StringFilter<"CreditTransaction"> | string
    note?: StringNullableFilter<"CreditTransaction"> | string | null
    createdAt?: DateTimeFilter<"CreditTransaction"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type CreditTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CreditTransactionCountOrderByAggregateInput
    _avg?: CreditTransactionAvgOrderByAggregateInput
    _max?: CreditTransactionMaxOrderByAggregateInput
    _min?: CreditTransactionMinOrderByAggregateInput
    _sum?: CreditTransactionSumOrderByAggregateInput
  }

  export type CreditTransactionScalarWhereWithAggregatesInput = {
    AND?: CreditTransactionScalarWhereWithAggregatesInput | CreditTransactionScalarWhereWithAggregatesInput[]
    OR?: CreditTransactionScalarWhereWithAggregatesInput[]
    NOT?: CreditTransactionScalarWhereWithAggregatesInput | CreditTransactionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CreditTransaction"> | string
    userId?: StringWithAggregatesFilter<"CreditTransaction"> | string
    amount?: IntWithAggregatesFilter<"CreditTransaction"> | number
    reason?: StringWithAggregatesFilter<"CreditTransaction"> | string
    status?: StringWithAggregatesFilter<"CreditTransaction"> | string
    note?: StringNullableWithAggregatesFilter<"CreditTransaction"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"CreditTransaction"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
    projects?: ProjectCreateNestedManyWithoutOwnerInput
    creditTransactions?: CreditTransactionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
    projects?: ProjectUncheckedCreateNestedManyWithoutOwnerInput
    creditTransactions?: CreditTransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    projects?: ProjectUpdateManyWithoutOwnerNestedInput
    creditTransactions?: CreditTransactionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    projects?: ProjectUncheckedUpdateManyWithoutOwnerNestedInput
    creditTransactions?: CreditTransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type ProjectCreateInput = {
    id?: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    owner: UserCreateNestedOneWithoutProjectsInput
    designs?: DesignCreateNestedManyWithoutProjectInput
    costEstimates?: CostEstimateCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateInput = {
    id?: string
    ownerId: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    designs?: DesignUncheckedCreateNestedManyWithoutProjectInput
    costEstimates?: CostEstimateUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: UserUpdateOneRequiredWithoutProjectsNestedInput
    designs?: DesignUpdateManyWithoutProjectNestedInput
    costEstimates?: CostEstimateUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designs?: DesignUncheckedUpdateManyWithoutProjectNestedInput
    costEstimates?: CostEstimateUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectCreateManyInput = {
    id?: string
    ownerId: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FurnitureTypeCreateInput = {
    id?: string
    name: string
    category?: string
    validMaterials?: FurnitureTypeCreatevalidMaterialsInput | string[]
    minWidth?: number | null
    maxWidth?: number | null
    minHeight?: number | null
    maxHeight?: number | null
    minDepth?: number | null
    maxDepth?: number | null
  }

  export type FurnitureTypeUncheckedCreateInput = {
    id?: string
    name: string
    category?: string
    validMaterials?: FurnitureTypeCreatevalidMaterialsInput | string[]
    minWidth?: number | null
    maxWidth?: number | null
    minHeight?: number | null
    maxHeight?: number | null
    minDepth?: number | null
    maxDepth?: number | null
  }

  export type FurnitureTypeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    validMaterials?: FurnitureTypeUpdatevalidMaterialsInput | string[]
    minWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    minHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    maxHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    minDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepth?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type FurnitureTypeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    validMaterials?: FurnitureTypeUpdatevalidMaterialsInput | string[]
    minWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    minHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    maxHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    minDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepth?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type FurnitureTypeCreateManyInput = {
    id?: string
    name: string
    category?: string
    validMaterials?: FurnitureTypeCreatevalidMaterialsInput | string[]
    minWidth?: number | null
    maxWidth?: number | null
    minHeight?: number | null
    maxHeight?: number | null
    minDepth?: number | null
    maxDepth?: number | null
  }

  export type FurnitureTypeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    validMaterials?: FurnitureTypeUpdatevalidMaterialsInput | string[]
    minWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    minHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    maxHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    minDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepth?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type FurnitureTypeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    validMaterials?: FurnitureTypeUpdatevalidMaterialsInput | string[]
    minWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    minHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    maxHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    minDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepth?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type DesignCreateInput = {
    id?: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    project: ProjectCreateNestedOneWithoutDesignsInput
    editHistory?: EditHistoryCreateNestedManyWithoutDesignInput
    materialBreakdown?: MaterialBreakdownCreateNestedManyWithoutDesignInput
  }

  export type DesignUncheckedCreateInput = {
    id?: string
    projectId: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    editHistory?: EditHistoryUncheckedCreateNestedManyWithoutDesignInput
    materialBreakdown?: MaterialBreakdownUncheckedCreateNestedManyWithoutDesignInput
  }

  export type DesignUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    project?: ProjectUpdateOneRequiredWithoutDesignsNestedInput
    editHistory?: EditHistoryUpdateManyWithoutDesignNestedInput
    materialBreakdown?: MaterialBreakdownUpdateManyWithoutDesignNestedInput
  }

  export type DesignUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    editHistory?: EditHistoryUncheckedUpdateManyWithoutDesignNestedInput
    materialBreakdown?: MaterialBreakdownUncheckedUpdateManyWithoutDesignNestedInput
  }

  export type DesignCreateManyInput = {
    id?: string
    projectId: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
  }

  export type DesignUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
  }

  export type DesignUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
  }

  export type EditHistoryCreateInput = {
    id?: string
    previousComponentJson: JsonNullValueInput | InputJsonValue
    previousImageUrl?: string | null
    instruction: string
    createdAt?: Date | string
    design: DesignCreateNestedOneWithoutEditHistoryInput
  }

  export type EditHistoryUncheckedCreateInput = {
    id?: string
    designId: string
    previousComponentJson: JsonNullValueInput | InputJsonValue
    previousImageUrl?: string | null
    instruction: string
    createdAt?: Date | string
  }

  export type EditHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    design?: DesignUpdateOneRequiredWithoutEditHistoryNestedInput
  }

  export type EditHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    designId?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EditHistoryCreateManyInput = {
    id?: string
    designId: string
    previousComponentJson: JsonNullValueInput | InputJsonValue
    previousImageUrl?: string | null
    instruction: string
    createdAt?: Date | string
  }

  export type EditHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EditHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    designId?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaterialBreakdownCreateInput = {
    id?: string
    breakdown: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    design: DesignCreateNestedOneWithoutMaterialBreakdownInput
  }

  export type MaterialBreakdownUncheckedCreateInput = {
    id?: string
    designId: string
    breakdown: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type MaterialBreakdownUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    design?: DesignUpdateOneRequiredWithoutMaterialBreakdownNestedInput
  }

  export type MaterialBreakdownUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    designId?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaterialBreakdownCreateManyInput = {
    id?: string
    designId: string
    breakdown: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type MaterialBreakdownUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaterialBreakdownUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    designId?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostEstimateCreateInput = {
    id?: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt?: Date | string
    project: ProjectCreateNestedOneWithoutCostEstimatesInput
  }

  export type CostEstimateUncheckedCreateInput = {
    id?: string
    projectId: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt?: Date | string
  }

  export type CostEstimateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: ProjectUpdateOneRequiredWithoutCostEstimatesNestedInput
  }

  export type CostEstimateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostEstimateCreateManyInput = {
    id?: string
    projectId: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt?: Date | string
  }

  export type CostEstimateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostEstimateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CreditTransactionCreateInput = {
    id?: string
    amount: number
    reason: string
    status?: string
    note?: string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutCreditTransactionsInput
  }

  export type CreditTransactionUncheckedCreateInput = {
    id?: string
    userId: string
    amount: number
    reason: string
    status?: string
    note?: string | null
    createdAt?: Date | string
  }

  export type CreditTransactionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutCreditTransactionsNestedInput
  }

  export type CreditTransactionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CreditTransactionCreateManyInput = {
    id?: string
    userId: string
    amount: number
    reason: string
    status?: string
    note?: string | null
    createdAt?: Date | string
  }

  export type CreditTransactionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CreditTransactionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type ProjectListRelationFilter = {
    every?: ProjectWhereInput
    some?: ProjectWhereInput
    none?: ProjectWhereInput
  }

  export type CreditTransactionListRelationFilter = {
    every?: CreditTransactionWhereInput
    some?: CreditTransactionWhereInput
    none?: CreditTransactionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ProjectOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CreditTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    fullName?: SortOrder
    businessName?: SortOrder
    createdAt?: SortOrder
    creditBalance?: SortOrder
    isAdmin?: SortOrder
    hub?: SortOrder
    city?: SortOrder
    hasSetHub?: SortOrder
    labourRate?: SortOrder
    deliveryWithinPrice?: SortOrder
    deliveryOutsidePrice?: SortOrder
    overheadPercent?: SortOrder
    profitMarginPercent?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    creditBalance?: SortOrder
    labourRate?: SortOrder
    deliveryWithinPrice?: SortOrder
    deliveryOutsidePrice?: SortOrder
    overheadPercent?: SortOrder
    profitMarginPercent?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    fullName?: SortOrder
    businessName?: SortOrder
    createdAt?: SortOrder
    creditBalance?: SortOrder
    isAdmin?: SortOrder
    hub?: SortOrder
    city?: SortOrder
    hasSetHub?: SortOrder
    labourRate?: SortOrder
    deliveryWithinPrice?: SortOrder
    deliveryOutsidePrice?: SortOrder
    overheadPercent?: SortOrder
    profitMarginPercent?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    fullName?: SortOrder
    businessName?: SortOrder
    createdAt?: SortOrder
    creditBalance?: SortOrder
    isAdmin?: SortOrder
    hub?: SortOrder
    city?: SortOrder
    hasSetHub?: SortOrder
    labourRate?: SortOrder
    deliveryWithinPrice?: SortOrder
    deliveryOutsidePrice?: SortOrder
    overheadPercent?: SortOrder
    profitMarginPercent?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    creditBalance?: SortOrder
    labourRate?: SortOrder
    deliveryWithinPrice?: SortOrder
    deliveryOutsidePrice?: SortOrder
    overheadPercent?: SortOrder
    profitMarginPercent?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type DesignListRelationFilter = {
    every?: DesignWhereInput
    some?: DesignWhereInput
    none?: DesignWhereInput
  }

  export type CostEstimateListRelationFilter = {
    every?: CostEstimateWhereInput
    some?: CostEstimateWhereInput
    none?: CostEstimateWhereInput
  }

  export type DesignOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CostEstimateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProjectCountOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    clientName?: SortOrder
    projectName?: SortOrder
    projectNumber?: SortOrder
    furnitureType?: SortOrder
    material?: SortOrder
    roomWidth?: SortOrder
    roomHeight?: SortOrder
    roomDepth?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectAvgOrderByAggregateInput = {
    projectNumber?: SortOrder
    roomWidth?: SortOrder
    roomHeight?: SortOrder
    roomDepth?: SortOrder
  }

  export type ProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    clientName?: SortOrder
    projectName?: SortOrder
    projectNumber?: SortOrder
    furnitureType?: SortOrder
    material?: SortOrder
    roomWidth?: SortOrder
    roomHeight?: SortOrder
    roomDepth?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectMinOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    clientName?: SortOrder
    projectName?: SortOrder
    projectNumber?: SortOrder
    furnitureType?: SortOrder
    material?: SortOrder
    roomWidth?: SortOrder
    roomHeight?: SortOrder
    roomDepth?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProjectSumOrderByAggregateInput = {
    projectNumber?: SortOrder
    roomWidth?: SortOrder
    roomHeight?: SortOrder
    roomDepth?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type FurnitureTypeCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    validMaterials?: SortOrder
    minWidth?: SortOrder
    maxWidth?: SortOrder
    minHeight?: SortOrder
    maxHeight?: SortOrder
    minDepth?: SortOrder
    maxDepth?: SortOrder
  }

  export type FurnitureTypeAvgOrderByAggregateInput = {
    minWidth?: SortOrder
    maxWidth?: SortOrder
    minHeight?: SortOrder
    maxHeight?: SortOrder
    minDepth?: SortOrder
    maxDepth?: SortOrder
  }

  export type FurnitureTypeMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    minWidth?: SortOrder
    maxWidth?: SortOrder
    minHeight?: SortOrder
    maxHeight?: SortOrder
    minDepth?: SortOrder
    maxDepth?: SortOrder
  }

  export type FurnitureTypeMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    minWidth?: SortOrder
    maxWidth?: SortOrder
    minHeight?: SortOrder
    maxHeight?: SortOrder
    minDepth?: SortOrder
    maxDepth?: SortOrder
  }

  export type FurnitureTypeSumOrderByAggregateInput = {
    minWidth?: SortOrder
    maxWidth?: SortOrder
    minHeight?: SortOrder
    maxHeight?: SortOrder
    minDepth?: SortOrder
    maxDepth?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ProjectScalarRelationFilter = {
    is?: ProjectWhereInput
    isNot?: ProjectWhereInput
  }

  export type EditHistoryListRelationFilter = {
    every?: EditHistoryWhereInput
    some?: EditHistoryWhereInput
    none?: EditHistoryWhereInput
  }

  export type MaterialBreakdownListRelationFilter = {
    every?: MaterialBreakdownWhereInput
    some?: MaterialBreakdownWhereInput
    none?: MaterialBreakdownWhereInput
  }

  export type EditHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MaterialBreakdownOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DesignCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    componentJson?: SortOrder
    imageUrl?: SortOrder
    furnitureType?: SortOrder
    isConfirmed?: SortOrder
    createdAt?: SortOrder
    view3dUnlocked?: SortOrder
    hub?: SortOrder
    city?: SortOrder
    hasSetHub?: SortOrder
  }

  export type DesignMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    imageUrl?: SortOrder
    furnitureType?: SortOrder
    isConfirmed?: SortOrder
    createdAt?: SortOrder
    view3dUnlocked?: SortOrder
    hub?: SortOrder
    city?: SortOrder
    hasSetHub?: SortOrder
  }

  export type DesignMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    imageUrl?: SortOrder
    furnitureType?: SortOrder
    isConfirmed?: SortOrder
    createdAt?: SortOrder
    view3dUnlocked?: SortOrder
    hub?: SortOrder
    city?: SortOrder
    hasSetHub?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type DesignScalarRelationFilter = {
    is?: DesignWhereInput
    isNot?: DesignWhereInput
  }

  export type EditHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    designId?: SortOrder
    previousComponentJson?: SortOrder
    previousImageUrl?: SortOrder
    instruction?: SortOrder
    createdAt?: SortOrder
  }

  export type EditHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    designId?: SortOrder
    previousImageUrl?: SortOrder
    instruction?: SortOrder
    createdAt?: SortOrder
  }

  export type EditHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    designId?: SortOrder
    previousImageUrl?: SortOrder
    instruction?: SortOrder
    createdAt?: SortOrder
  }

  export type MaterialBreakdownCountOrderByAggregateInput = {
    id?: SortOrder
    designId?: SortOrder
    breakdown?: SortOrder
    createdAt?: SortOrder
  }

  export type MaterialBreakdownMaxOrderByAggregateInput = {
    id?: SortOrder
    designId?: SortOrder
    createdAt?: SortOrder
  }

  export type MaterialBreakdownMinOrderByAggregateInput = {
    id?: SortOrder
    designId?: SortOrder
    createdAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type CostEstimateCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
    createdAt?: SortOrder
  }

  export type CostEstimateAvgOrderByAggregateInput = {
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
  }

  export type CostEstimateMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
    createdAt?: SortOrder
  }

  export type CostEstimateMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
    createdAt?: SortOrder
  }

  export type CostEstimateSumOrderByAggregateInput = {
    materialCost?: SortOrder
    labourCost?: SortOrder
    deliveryCost?: SortOrder
    overhead?: SortOrder
    subtotal?: SortOrder
    profitMarginPercent?: SortOrder
    profitAmount?: SortOrder
    grandTotal?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type CreditTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type CreditTransactionAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type CreditTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type CreditTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    amount?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type CreditTransactionSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type ProjectCreateNestedManyWithoutOwnerInput = {
    create?: XOR<ProjectCreateWithoutOwnerInput, ProjectUncheckedCreateWithoutOwnerInput> | ProjectCreateWithoutOwnerInput[] | ProjectUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOwnerInput | ProjectCreateOrConnectWithoutOwnerInput[]
    createMany?: ProjectCreateManyOwnerInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type CreditTransactionCreateNestedManyWithoutUserInput = {
    create?: XOR<CreditTransactionCreateWithoutUserInput, CreditTransactionUncheckedCreateWithoutUserInput> | CreditTransactionCreateWithoutUserInput[] | CreditTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CreditTransactionCreateOrConnectWithoutUserInput | CreditTransactionCreateOrConnectWithoutUserInput[]
    createMany?: CreditTransactionCreateManyUserInputEnvelope
    connect?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
  }

  export type ProjectUncheckedCreateNestedManyWithoutOwnerInput = {
    create?: XOR<ProjectCreateWithoutOwnerInput, ProjectUncheckedCreateWithoutOwnerInput> | ProjectCreateWithoutOwnerInput[] | ProjectUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOwnerInput | ProjectCreateOrConnectWithoutOwnerInput[]
    createMany?: ProjectCreateManyOwnerInputEnvelope
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
  }

  export type CreditTransactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<CreditTransactionCreateWithoutUserInput, CreditTransactionUncheckedCreateWithoutUserInput> | CreditTransactionCreateWithoutUserInput[] | CreditTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CreditTransactionCreateOrConnectWithoutUserInput | CreditTransactionCreateOrConnectWithoutUserInput[]
    createMany?: CreditTransactionCreateManyUserInputEnvelope
    connect?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectUpdateManyWithoutOwnerNestedInput = {
    create?: XOR<ProjectCreateWithoutOwnerInput, ProjectUncheckedCreateWithoutOwnerInput> | ProjectCreateWithoutOwnerInput[] | ProjectUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOwnerInput | ProjectCreateOrConnectWithoutOwnerInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutOwnerInput | ProjectUpsertWithWhereUniqueWithoutOwnerInput[]
    createMany?: ProjectCreateManyOwnerInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutOwnerInput | ProjectUpdateWithWhereUniqueWithoutOwnerInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutOwnerInput | ProjectUpdateManyWithWhereWithoutOwnerInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type CreditTransactionUpdateManyWithoutUserNestedInput = {
    create?: XOR<CreditTransactionCreateWithoutUserInput, CreditTransactionUncheckedCreateWithoutUserInput> | CreditTransactionCreateWithoutUserInput[] | CreditTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CreditTransactionCreateOrConnectWithoutUserInput | CreditTransactionCreateOrConnectWithoutUserInput[]
    upsert?: CreditTransactionUpsertWithWhereUniqueWithoutUserInput | CreditTransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: CreditTransactionCreateManyUserInputEnvelope
    set?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    disconnect?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    delete?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    connect?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    update?: CreditTransactionUpdateWithWhereUniqueWithoutUserInput | CreditTransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: CreditTransactionUpdateManyWithWhereWithoutUserInput | CreditTransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: CreditTransactionScalarWhereInput | CreditTransactionScalarWhereInput[]
  }

  export type ProjectUncheckedUpdateManyWithoutOwnerNestedInput = {
    create?: XOR<ProjectCreateWithoutOwnerInput, ProjectUncheckedCreateWithoutOwnerInput> | ProjectCreateWithoutOwnerInput[] | ProjectUncheckedCreateWithoutOwnerInput[]
    connectOrCreate?: ProjectCreateOrConnectWithoutOwnerInput | ProjectCreateOrConnectWithoutOwnerInput[]
    upsert?: ProjectUpsertWithWhereUniqueWithoutOwnerInput | ProjectUpsertWithWhereUniqueWithoutOwnerInput[]
    createMany?: ProjectCreateManyOwnerInputEnvelope
    set?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    disconnect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    delete?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    connect?: ProjectWhereUniqueInput | ProjectWhereUniqueInput[]
    update?: ProjectUpdateWithWhereUniqueWithoutOwnerInput | ProjectUpdateWithWhereUniqueWithoutOwnerInput[]
    updateMany?: ProjectUpdateManyWithWhereWithoutOwnerInput | ProjectUpdateManyWithWhereWithoutOwnerInput[]
    deleteMany?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
  }

  export type CreditTransactionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<CreditTransactionCreateWithoutUserInput, CreditTransactionUncheckedCreateWithoutUserInput> | CreditTransactionCreateWithoutUserInput[] | CreditTransactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CreditTransactionCreateOrConnectWithoutUserInput | CreditTransactionCreateOrConnectWithoutUserInput[]
    upsert?: CreditTransactionUpsertWithWhereUniqueWithoutUserInput | CreditTransactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: CreditTransactionCreateManyUserInputEnvelope
    set?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    disconnect?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    delete?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    connect?: CreditTransactionWhereUniqueInput | CreditTransactionWhereUniqueInput[]
    update?: CreditTransactionUpdateWithWhereUniqueWithoutUserInput | CreditTransactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: CreditTransactionUpdateManyWithWhereWithoutUserInput | CreditTransactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: CreditTransactionScalarWhereInput | CreditTransactionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutProjectsInput = {
    create?: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: UserCreateOrConnectWithoutProjectsInput
    connect?: UserWhereUniqueInput
  }

  export type DesignCreateNestedManyWithoutProjectInput = {
    create?: XOR<DesignCreateWithoutProjectInput, DesignUncheckedCreateWithoutProjectInput> | DesignCreateWithoutProjectInput[] | DesignUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignCreateOrConnectWithoutProjectInput | DesignCreateOrConnectWithoutProjectInput[]
    createMany?: DesignCreateManyProjectInputEnvelope
    connect?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
  }

  export type CostEstimateCreateNestedManyWithoutProjectInput = {
    create?: XOR<CostEstimateCreateWithoutProjectInput, CostEstimateUncheckedCreateWithoutProjectInput> | CostEstimateCreateWithoutProjectInput[] | CostEstimateUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostEstimateCreateOrConnectWithoutProjectInput | CostEstimateCreateOrConnectWithoutProjectInput[]
    createMany?: CostEstimateCreateManyProjectInputEnvelope
    connect?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
  }

  export type DesignUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<DesignCreateWithoutProjectInput, DesignUncheckedCreateWithoutProjectInput> | DesignCreateWithoutProjectInput[] | DesignUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignCreateOrConnectWithoutProjectInput | DesignCreateOrConnectWithoutProjectInput[]
    createMany?: DesignCreateManyProjectInputEnvelope
    connect?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
  }

  export type CostEstimateUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<CostEstimateCreateWithoutProjectInput, CostEstimateUncheckedCreateWithoutProjectInput> | CostEstimateCreateWithoutProjectInput[] | CostEstimateUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostEstimateCreateOrConnectWithoutProjectInput | CostEstimateCreateOrConnectWithoutProjectInput[]
    createMany?: CostEstimateCreateManyProjectInputEnvelope
    connect?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
  }

  export type UserUpdateOneRequiredWithoutProjectsNestedInput = {
    create?: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
    connectOrCreate?: UserCreateOrConnectWithoutProjectsInput
    upsert?: UserUpsertWithoutProjectsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProjectsInput, UserUpdateWithoutProjectsInput>, UserUncheckedUpdateWithoutProjectsInput>
  }

  export type DesignUpdateManyWithoutProjectNestedInput = {
    create?: XOR<DesignCreateWithoutProjectInput, DesignUncheckedCreateWithoutProjectInput> | DesignCreateWithoutProjectInput[] | DesignUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignCreateOrConnectWithoutProjectInput | DesignCreateOrConnectWithoutProjectInput[]
    upsert?: DesignUpsertWithWhereUniqueWithoutProjectInput | DesignUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: DesignCreateManyProjectInputEnvelope
    set?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    disconnect?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    delete?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    connect?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    update?: DesignUpdateWithWhereUniqueWithoutProjectInput | DesignUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: DesignUpdateManyWithWhereWithoutProjectInput | DesignUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: DesignScalarWhereInput | DesignScalarWhereInput[]
  }

  export type CostEstimateUpdateManyWithoutProjectNestedInput = {
    create?: XOR<CostEstimateCreateWithoutProjectInput, CostEstimateUncheckedCreateWithoutProjectInput> | CostEstimateCreateWithoutProjectInput[] | CostEstimateUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostEstimateCreateOrConnectWithoutProjectInput | CostEstimateCreateOrConnectWithoutProjectInput[]
    upsert?: CostEstimateUpsertWithWhereUniqueWithoutProjectInput | CostEstimateUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: CostEstimateCreateManyProjectInputEnvelope
    set?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    disconnect?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    delete?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    connect?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    update?: CostEstimateUpdateWithWhereUniqueWithoutProjectInput | CostEstimateUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: CostEstimateUpdateManyWithWhereWithoutProjectInput | CostEstimateUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: CostEstimateScalarWhereInput | CostEstimateScalarWhereInput[]
  }

  export type DesignUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<DesignCreateWithoutProjectInput, DesignUncheckedCreateWithoutProjectInput> | DesignCreateWithoutProjectInput[] | DesignUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignCreateOrConnectWithoutProjectInput | DesignCreateOrConnectWithoutProjectInput[]
    upsert?: DesignUpsertWithWhereUniqueWithoutProjectInput | DesignUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: DesignCreateManyProjectInputEnvelope
    set?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    disconnect?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    delete?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    connect?: DesignWhereUniqueInput | DesignWhereUniqueInput[]
    update?: DesignUpdateWithWhereUniqueWithoutProjectInput | DesignUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: DesignUpdateManyWithWhereWithoutProjectInput | DesignUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: DesignScalarWhereInput | DesignScalarWhereInput[]
  }

  export type CostEstimateUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<CostEstimateCreateWithoutProjectInput, CostEstimateUncheckedCreateWithoutProjectInput> | CostEstimateCreateWithoutProjectInput[] | CostEstimateUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: CostEstimateCreateOrConnectWithoutProjectInput | CostEstimateCreateOrConnectWithoutProjectInput[]
    upsert?: CostEstimateUpsertWithWhereUniqueWithoutProjectInput | CostEstimateUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: CostEstimateCreateManyProjectInputEnvelope
    set?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    disconnect?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    delete?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    connect?: CostEstimateWhereUniqueInput | CostEstimateWhereUniqueInput[]
    update?: CostEstimateUpdateWithWhereUniqueWithoutProjectInput | CostEstimateUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: CostEstimateUpdateManyWithWhereWithoutProjectInput | CostEstimateUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: CostEstimateScalarWhereInput | CostEstimateScalarWhereInput[]
  }

  export type FurnitureTypeCreatevalidMaterialsInput = {
    set: string[]
  }

  export type FurnitureTypeUpdatevalidMaterialsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type ProjectCreateNestedOneWithoutDesignsInput = {
    create?: XOR<ProjectCreateWithoutDesignsInput, ProjectUncheckedCreateWithoutDesignsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutDesignsInput
    connect?: ProjectWhereUniqueInput
  }

  export type EditHistoryCreateNestedManyWithoutDesignInput = {
    create?: XOR<EditHistoryCreateWithoutDesignInput, EditHistoryUncheckedCreateWithoutDesignInput> | EditHistoryCreateWithoutDesignInput[] | EditHistoryUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: EditHistoryCreateOrConnectWithoutDesignInput | EditHistoryCreateOrConnectWithoutDesignInput[]
    createMany?: EditHistoryCreateManyDesignInputEnvelope
    connect?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
  }

  export type MaterialBreakdownCreateNestedManyWithoutDesignInput = {
    create?: XOR<MaterialBreakdownCreateWithoutDesignInput, MaterialBreakdownUncheckedCreateWithoutDesignInput> | MaterialBreakdownCreateWithoutDesignInput[] | MaterialBreakdownUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: MaterialBreakdownCreateOrConnectWithoutDesignInput | MaterialBreakdownCreateOrConnectWithoutDesignInput[]
    createMany?: MaterialBreakdownCreateManyDesignInputEnvelope
    connect?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
  }

  export type EditHistoryUncheckedCreateNestedManyWithoutDesignInput = {
    create?: XOR<EditHistoryCreateWithoutDesignInput, EditHistoryUncheckedCreateWithoutDesignInput> | EditHistoryCreateWithoutDesignInput[] | EditHistoryUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: EditHistoryCreateOrConnectWithoutDesignInput | EditHistoryCreateOrConnectWithoutDesignInput[]
    createMany?: EditHistoryCreateManyDesignInputEnvelope
    connect?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
  }

  export type MaterialBreakdownUncheckedCreateNestedManyWithoutDesignInput = {
    create?: XOR<MaterialBreakdownCreateWithoutDesignInput, MaterialBreakdownUncheckedCreateWithoutDesignInput> | MaterialBreakdownCreateWithoutDesignInput[] | MaterialBreakdownUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: MaterialBreakdownCreateOrConnectWithoutDesignInput | MaterialBreakdownCreateOrConnectWithoutDesignInput[]
    createMany?: MaterialBreakdownCreateManyDesignInputEnvelope
    connect?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
  }

  export type ProjectUpdateOneRequiredWithoutDesignsNestedInput = {
    create?: XOR<ProjectCreateWithoutDesignsInput, ProjectUncheckedCreateWithoutDesignsInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutDesignsInput
    upsert?: ProjectUpsertWithoutDesignsInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutDesignsInput, ProjectUpdateWithoutDesignsInput>, ProjectUncheckedUpdateWithoutDesignsInput>
  }

  export type EditHistoryUpdateManyWithoutDesignNestedInput = {
    create?: XOR<EditHistoryCreateWithoutDesignInput, EditHistoryUncheckedCreateWithoutDesignInput> | EditHistoryCreateWithoutDesignInput[] | EditHistoryUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: EditHistoryCreateOrConnectWithoutDesignInput | EditHistoryCreateOrConnectWithoutDesignInput[]
    upsert?: EditHistoryUpsertWithWhereUniqueWithoutDesignInput | EditHistoryUpsertWithWhereUniqueWithoutDesignInput[]
    createMany?: EditHistoryCreateManyDesignInputEnvelope
    set?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    disconnect?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    delete?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    connect?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    update?: EditHistoryUpdateWithWhereUniqueWithoutDesignInput | EditHistoryUpdateWithWhereUniqueWithoutDesignInput[]
    updateMany?: EditHistoryUpdateManyWithWhereWithoutDesignInput | EditHistoryUpdateManyWithWhereWithoutDesignInput[]
    deleteMany?: EditHistoryScalarWhereInput | EditHistoryScalarWhereInput[]
  }

  export type MaterialBreakdownUpdateManyWithoutDesignNestedInput = {
    create?: XOR<MaterialBreakdownCreateWithoutDesignInput, MaterialBreakdownUncheckedCreateWithoutDesignInput> | MaterialBreakdownCreateWithoutDesignInput[] | MaterialBreakdownUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: MaterialBreakdownCreateOrConnectWithoutDesignInput | MaterialBreakdownCreateOrConnectWithoutDesignInput[]
    upsert?: MaterialBreakdownUpsertWithWhereUniqueWithoutDesignInput | MaterialBreakdownUpsertWithWhereUniqueWithoutDesignInput[]
    createMany?: MaterialBreakdownCreateManyDesignInputEnvelope
    set?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    disconnect?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    delete?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    connect?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    update?: MaterialBreakdownUpdateWithWhereUniqueWithoutDesignInput | MaterialBreakdownUpdateWithWhereUniqueWithoutDesignInput[]
    updateMany?: MaterialBreakdownUpdateManyWithWhereWithoutDesignInput | MaterialBreakdownUpdateManyWithWhereWithoutDesignInput[]
    deleteMany?: MaterialBreakdownScalarWhereInput | MaterialBreakdownScalarWhereInput[]
  }

  export type EditHistoryUncheckedUpdateManyWithoutDesignNestedInput = {
    create?: XOR<EditHistoryCreateWithoutDesignInput, EditHistoryUncheckedCreateWithoutDesignInput> | EditHistoryCreateWithoutDesignInput[] | EditHistoryUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: EditHistoryCreateOrConnectWithoutDesignInput | EditHistoryCreateOrConnectWithoutDesignInput[]
    upsert?: EditHistoryUpsertWithWhereUniqueWithoutDesignInput | EditHistoryUpsertWithWhereUniqueWithoutDesignInput[]
    createMany?: EditHistoryCreateManyDesignInputEnvelope
    set?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    disconnect?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    delete?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    connect?: EditHistoryWhereUniqueInput | EditHistoryWhereUniqueInput[]
    update?: EditHistoryUpdateWithWhereUniqueWithoutDesignInput | EditHistoryUpdateWithWhereUniqueWithoutDesignInput[]
    updateMany?: EditHistoryUpdateManyWithWhereWithoutDesignInput | EditHistoryUpdateManyWithWhereWithoutDesignInput[]
    deleteMany?: EditHistoryScalarWhereInput | EditHistoryScalarWhereInput[]
  }

  export type MaterialBreakdownUncheckedUpdateManyWithoutDesignNestedInput = {
    create?: XOR<MaterialBreakdownCreateWithoutDesignInput, MaterialBreakdownUncheckedCreateWithoutDesignInput> | MaterialBreakdownCreateWithoutDesignInput[] | MaterialBreakdownUncheckedCreateWithoutDesignInput[]
    connectOrCreate?: MaterialBreakdownCreateOrConnectWithoutDesignInput | MaterialBreakdownCreateOrConnectWithoutDesignInput[]
    upsert?: MaterialBreakdownUpsertWithWhereUniqueWithoutDesignInput | MaterialBreakdownUpsertWithWhereUniqueWithoutDesignInput[]
    createMany?: MaterialBreakdownCreateManyDesignInputEnvelope
    set?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    disconnect?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    delete?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    connect?: MaterialBreakdownWhereUniqueInput | MaterialBreakdownWhereUniqueInput[]
    update?: MaterialBreakdownUpdateWithWhereUniqueWithoutDesignInput | MaterialBreakdownUpdateWithWhereUniqueWithoutDesignInput[]
    updateMany?: MaterialBreakdownUpdateManyWithWhereWithoutDesignInput | MaterialBreakdownUpdateManyWithWhereWithoutDesignInput[]
    deleteMany?: MaterialBreakdownScalarWhereInput | MaterialBreakdownScalarWhereInput[]
  }

  export type DesignCreateNestedOneWithoutEditHistoryInput = {
    create?: XOR<DesignCreateWithoutEditHistoryInput, DesignUncheckedCreateWithoutEditHistoryInput>
    connectOrCreate?: DesignCreateOrConnectWithoutEditHistoryInput
    connect?: DesignWhereUniqueInput
  }

  export type DesignUpdateOneRequiredWithoutEditHistoryNestedInput = {
    create?: XOR<DesignCreateWithoutEditHistoryInput, DesignUncheckedCreateWithoutEditHistoryInput>
    connectOrCreate?: DesignCreateOrConnectWithoutEditHistoryInput
    upsert?: DesignUpsertWithoutEditHistoryInput
    connect?: DesignWhereUniqueInput
    update?: XOR<XOR<DesignUpdateToOneWithWhereWithoutEditHistoryInput, DesignUpdateWithoutEditHistoryInput>, DesignUncheckedUpdateWithoutEditHistoryInput>
  }

  export type DesignCreateNestedOneWithoutMaterialBreakdownInput = {
    create?: XOR<DesignCreateWithoutMaterialBreakdownInput, DesignUncheckedCreateWithoutMaterialBreakdownInput>
    connectOrCreate?: DesignCreateOrConnectWithoutMaterialBreakdownInput
    connect?: DesignWhereUniqueInput
  }

  export type DesignUpdateOneRequiredWithoutMaterialBreakdownNestedInput = {
    create?: XOR<DesignCreateWithoutMaterialBreakdownInput, DesignUncheckedCreateWithoutMaterialBreakdownInput>
    connectOrCreate?: DesignCreateOrConnectWithoutMaterialBreakdownInput
    upsert?: DesignUpsertWithoutMaterialBreakdownInput
    connect?: DesignWhereUniqueInput
    update?: XOR<XOR<DesignUpdateToOneWithWhereWithoutMaterialBreakdownInput, DesignUpdateWithoutMaterialBreakdownInput>, DesignUncheckedUpdateWithoutMaterialBreakdownInput>
  }

  export type ProjectCreateNestedOneWithoutCostEstimatesInput = {
    create?: XOR<ProjectCreateWithoutCostEstimatesInput, ProjectUncheckedCreateWithoutCostEstimatesInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutCostEstimatesInput
    connect?: ProjectWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProjectUpdateOneRequiredWithoutCostEstimatesNestedInput = {
    create?: XOR<ProjectCreateWithoutCostEstimatesInput, ProjectUncheckedCreateWithoutCostEstimatesInput>
    connectOrCreate?: ProjectCreateOrConnectWithoutCostEstimatesInput
    upsert?: ProjectUpsertWithoutCostEstimatesInput
    connect?: ProjectWhereUniqueInput
    update?: XOR<XOR<ProjectUpdateToOneWithWhereWithoutCostEstimatesInput, ProjectUpdateWithoutCostEstimatesInput>, ProjectUncheckedUpdateWithoutCostEstimatesInput>
  }

  export type UserCreateNestedOneWithoutCreditTransactionsInput = {
    create?: XOR<UserCreateWithoutCreditTransactionsInput, UserUncheckedCreateWithoutCreditTransactionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreditTransactionsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutCreditTransactionsNestedInput = {
    create?: XOR<UserCreateWithoutCreditTransactionsInput, UserUncheckedCreateWithoutCreditTransactionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCreditTransactionsInput
    upsert?: UserUpsertWithoutCreditTransactionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCreditTransactionsInput, UserUpdateWithoutCreditTransactionsInput>, UserUncheckedUpdateWithoutCreditTransactionsInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ProjectCreateWithoutOwnerInput = {
    id?: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    designs?: DesignCreateNestedManyWithoutProjectInput
    costEstimates?: CostEstimateCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutOwnerInput = {
    id?: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    designs?: DesignUncheckedCreateNestedManyWithoutProjectInput
    costEstimates?: CostEstimateUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutOwnerInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutOwnerInput, ProjectUncheckedCreateWithoutOwnerInput>
  }

  export type ProjectCreateManyOwnerInputEnvelope = {
    data: ProjectCreateManyOwnerInput | ProjectCreateManyOwnerInput[]
    skipDuplicates?: boolean
  }

  export type CreditTransactionCreateWithoutUserInput = {
    id?: string
    amount: number
    reason: string
    status?: string
    note?: string | null
    createdAt?: Date | string
  }

  export type CreditTransactionUncheckedCreateWithoutUserInput = {
    id?: string
    amount: number
    reason: string
    status?: string
    note?: string | null
    createdAt?: Date | string
  }

  export type CreditTransactionCreateOrConnectWithoutUserInput = {
    where: CreditTransactionWhereUniqueInput
    create: XOR<CreditTransactionCreateWithoutUserInput, CreditTransactionUncheckedCreateWithoutUserInput>
  }

  export type CreditTransactionCreateManyUserInputEnvelope = {
    data: CreditTransactionCreateManyUserInput | CreditTransactionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ProjectUpsertWithWhereUniqueWithoutOwnerInput = {
    where: ProjectWhereUniqueInput
    update: XOR<ProjectUpdateWithoutOwnerInput, ProjectUncheckedUpdateWithoutOwnerInput>
    create: XOR<ProjectCreateWithoutOwnerInput, ProjectUncheckedCreateWithoutOwnerInput>
  }

  export type ProjectUpdateWithWhereUniqueWithoutOwnerInput = {
    where: ProjectWhereUniqueInput
    data: XOR<ProjectUpdateWithoutOwnerInput, ProjectUncheckedUpdateWithoutOwnerInput>
  }

  export type ProjectUpdateManyWithWhereWithoutOwnerInput = {
    where: ProjectScalarWhereInput
    data: XOR<ProjectUpdateManyMutationInput, ProjectUncheckedUpdateManyWithoutOwnerInput>
  }

  export type ProjectScalarWhereInput = {
    AND?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    OR?: ProjectScalarWhereInput[]
    NOT?: ProjectScalarWhereInput | ProjectScalarWhereInput[]
    id?: StringFilter<"Project"> | string
    ownerId?: StringFilter<"Project"> | string
    clientName?: StringNullableFilter<"Project"> | string | null
    projectName?: StringNullableFilter<"Project"> | string | null
    projectNumber?: IntFilter<"Project"> | number
    furnitureType?: StringNullableFilter<"Project"> | string | null
    material?: StringNullableFilter<"Project"> | string | null
    roomWidth?: FloatNullableFilter<"Project"> | number | null
    roomHeight?: FloatNullableFilter<"Project"> | number | null
    roomDepth?: FloatNullableFilter<"Project"> | number | null
    status?: StringFilter<"Project"> | string
    createdAt?: DateTimeFilter<"Project"> | Date | string
    updatedAt?: DateTimeFilter<"Project"> | Date | string
  }

  export type CreditTransactionUpsertWithWhereUniqueWithoutUserInput = {
    where: CreditTransactionWhereUniqueInput
    update: XOR<CreditTransactionUpdateWithoutUserInput, CreditTransactionUncheckedUpdateWithoutUserInput>
    create: XOR<CreditTransactionCreateWithoutUserInput, CreditTransactionUncheckedCreateWithoutUserInput>
  }

  export type CreditTransactionUpdateWithWhereUniqueWithoutUserInput = {
    where: CreditTransactionWhereUniqueInput
    data: XOR<CreditTransactionUpdateWithoutUserInput, CreditTransactionUncheckedUpdateWithoutUserInput>
  }

  export type CreditTransactionUpdateManyWithWhereWithoutUserInput = {
    where: CreditTransactionScalarWhereInput
    data: XOR<CreditTransactionUpdateManyMutationInput, CreditTransactionUncheckedUpdateManyWithoutUserInput>
  }

  export type CreditTransactionScalarWhereInput = {
    AND?: CreditTransactionScalarWhereInput | CreditTransactionScalarWhereInput[]
    OR?: CreditTransactionScalarWhereInput[]
    NOT?: CreditTransactionScalarWhereInput | CreditTransactionScalarWhereInput[]
    id?: StringFilter<"CreditTransaction"> | string
    userId?: StringFilter<"CreditTransaction"> | string
    amount?: IntFilter<"CreditTransaction"> | number
    reason?: StringFilter<"CreditTransaction"> | string
    status?: StringFilter<"CreditTransaction"> | string
    note?: StringNullableFilter<"CreditTransaction"> | string | null
    createdAt?: DateTimeFilter<"CreditTransaction"> | Date | string
  }

  export type UserCreateWithoutProjectsInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
    creditTransactions?: CreditTransactionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProjectsInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
    creditTransactions?: CreditTransactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProjectsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
  }

  export type DesignCreateWithoutProjectInput = {
    id?: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    editHistory?: EditHistoryCreateNestedManyWithoutDesignInput
    materialBreakdown?: MaterialBreakdownCreateNestedManyWithoutDesignInput
  }

  export type DesignUncheckedCreateWithoutProjectInput = {
    id?: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    editHistory?: EditHistoryUncheckedCreateNestedManyWithoutDesignInput
    materialBreakdown?: MaterialBreakdownUncheckedCreateNestedManyWithoutDesignInput
  }

  export type DesignCreateOrConnectWithoutProjectInput = {
    where: DesignWhereUniqueInput
    create: XOR<DesignCreateWithoutProjectInput, DesignUncheckedCreateWithoutProjectInput>
  }

  export type DesignCreateManyProjectInputEnvelope = {
    data: DesignCreateManyProjectInput | DesignCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type CostEstimateCreateWithoutProjectInput = {
    id?: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt?: Date | string
  }

  export type CostEstimateUncheckedCreateWithoutProjectInput = {
    id?: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt?: Date | string
  }

  export type CostEstimateCreateOrConnectWithoutProjectInput = {
    where: CostEstimateWhereUniqueInput
    create: XOR<CostEstimateCreateWithoutProjectInput, CostEstimateUncheckedCreateWithoutProjectInput>
  }

  export type CostEstimateCreateManyProjectInputEnvelope = {
    data: CostEstimateCreateManyProjectInput | CostEstimateCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutProjectsInput = {
    update: XOR<UserUpdateWithoutProjectsInput, UserUncheckedUpdateWithoutProjectsInput>
    create: XOR<UserCreateWithoutProjectsInput, UserUncheckedCreateWithoutProjectsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProjectsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProjectsInput, UserUncheckedUpdateWithoutProjectsInput>
  }

  export type UserUpdateWithoutProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    creditTransactions?: CreditTransactionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    creditTransactions?: CreditTransactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type DesignUpsertWithWhereUniqueWithoutProjectInput = {
    where: DesignWhereUniqueInput
    update: XOR<DesignUpdateWithoutProjectInput, DesignUncheckedUpdateWithoutProjectInput>
    create: XOR<DesignCreateWithoutProjectInput, DesignUncheckedCreateWithoutProjectInput>
  }

  export type DesignUpdateWithWhereUniqueWithoutProjectInput = {
    where: DesignWhereUniqueInput
    data: XOR<DesignUpdateWithoutProjectInput, DesignUncheckedUpdateWithoutProjectInput>
  }

  export type DesignUpdateManyWithWhereWithoutProjectInput = {
    where: DesignScalarWhereInput
    data: XOR<DesignUpdateManyMutationInput, DesignUncheckedUpdateManyWithoutProjectInput>
  }

  export type DesignScalarWhereInput = {
    AND?: DesignScalarWhereInput | DesignScalarWhereInput[]
    OR?: DesignScalarWhereInput[]
    NOT?: DesignScalarWhereInput | DesignScalarWhereInput[]
    id?: StringFilter<"Design"> | string
    projectId?: StringFilter<"Design"> | string
    componentJson?: JsonFilter<"Design">
    imageUrl?: StringNullableFilter<"Design"> | string | null
    furnitureType?: StringNullableFilter<"Design"> | string | null
    isConfirmed?: BoolFilter<"Design"> | boolean
    createdAt?: DateTimeFilter<"Design"> | Date | string
    view3dUnlocked?: BoolFilter<"Design"> | boolean
    hub?: StringNullableFilter<"Design"> | string | null
    city?: StringNullableFilter<"Design"> | string | null
    hasSetHub?: BoolFilter<"Design"> | boolean
  }

  export type CostEstimateUpsertWithWhereUniqueWithoutProjectInput = {
    where: CostEstimateWhereUniqueInput
    update: XOR<CostEstimateUpdateWithoutProjectInput, CostEstimateUncheckedUpdateWithoutProjectInput>
    create: XOR<CostEstimateCreateWithoutProjectInput, CostEstimateUncheckedCreateWithoutProjectInput>
  }

  export type CostEstimateUpdateWithWhereUniqueWithoutProjectInput = {
    where: CostEstimateWhereUniqueInput
    data: XOR<CostEstimateUpdateWithoutProjectInput, CostEstimateUncheckedUpdateWithoutProjectInput>
  }

  export type CostEstimateUpdateManyWithWhereWithoutProjectInput = {
    where: CostEstimateScalarWhereInput
    data: XOR<CostEstimateUpdateManyMutationInput, CostEstimateUncheckedUpdateManyWithoutProjectInput>
  }

  export type CostEstimateScalarWhereInput = {
    AND?: CostEstimateScalarWhereInput | CostEstimateScalarWhereInput[]
    OR?: CostEstimateScalarWhereInput[]
    NOT?: CostEstimateScalarWhereInput | CostEstimateScalarWhereInput[]
    id?: StringFilter<"CostEstimate"> | string
    projectId?: StringFilter<"CostEstimate"> | string
    materialCost?: FloatFilter<"CostEstimate"> | number
    labourCost?: FloatFilter<"CostEstimate"> | number
    deliveryCost?: FloatFilter<"CostEstimate"> | number
    overhead?: FloatFilter<"CostEstimate"> | number
    subtotal?: FloatFilter<"CostEstimate"> | number
    profitMarginPercent?: FloatFilter<"CostEstimate"> | number
    profitAmount?: FloatFilter<"CostEstimate"> | number
    grandTotal?: FloatFilter<"CostEstimate"> | number
    createdAt?: DateTimeFilter<"CostEstimate"> | Date | string
  }

  export type ProjectCreateWithoutDesignsInput = {
    id?: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    owner: UserCreateNestedOneWithoutProjectsInput
    costEstimates?: CostEstimateCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutDesignsInput = {
    id?: string
    ownerId: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    costEstimates?: CostEstimateUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutDesignsInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutDesignsInput, ProjectUncheckedCreateWithoutDesignsInput>
  }

  export type EditHistoryCreateWithoutDesignInput = {
    id?: string
    previousComponentJson: JsonNullValueInput | InputJsonValue
    previousImageUrl?: string | null
    instruction: string
    createdAt?: Date | string
  }

  export type EditHistoryUncheckedCreateWithoutDesignInput = {
    id?: string
    previousComponentJson: JsonNullValueInput | InputJsonValue
    previousImageUrl?: string | null
    instruction: string
    createdAt?: Date | string
  }

  export type EditHistoryCreateOrConnectWithoutDesignInput = {
    where: EditHistoryWhereUniqueInput
    create: XOR<EditHistoryCreateWithoutDesignInput, EditHistoryUncheckedCreateWithoutDesignInput>
  }

  export type EditHistoryCreateManyDesignInputEnvelope = {
    data: EditHistoryCreateManyDesignInput | EditHistoryCreateManyDesignInput[]
    skipDuplicates?: boolean
  }

  export type MaterialBreakdownCreateWithoutDesignInput = {
    id?: string
    breakdown: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type MaterialBreakdownUncheckedCreateWithoutDesignInput = {
    id?: string
    breakdown: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type MaterialBreakdownCreateOrConnectWithoutDesignInput = {
    where: MaterialBreakdownWhereUniqueInput
    create: XOR<MaterialBreakdownCreateWithoutDesignInput, MaterialBreakdownUncheckedCreateWithoutDesignInput>
  }

  export type MaterialBreakdownCreateManyDesignInputEnvelope = {
    data: MaterialBreakdownCreateManyDesignInput | MaterialBreakdownCreateManyDesignInput[]
    skipDuplicates?: boolean
  }

  export type ProjectUpsertWithoutDesignsInput = {
    update: XOR<ProjectUpdateWithoutDesignsInput, ProjectUncheckedUpdateWithoutDesignsInput>
    create: XOR<ProjectCreateWithoutDesignsInput, ProjectUncheckedCreateWithoutDesignsInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutDesignsInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutDesignsInput, ProjectUncheckedUpdateWithoutDesignsInput>
  }

  export type ProjectUpdateWithoutDesignsInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: UserUpdateOneRequiredWithoutProjectsNestedInput
    costEstimates?: CostEstimateUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutDesignsInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    costEstimates?: CostEstimateUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type EditHistoryUpsertWithWhereUniqueWithoutDesignInput = {
    where: EditHistoryWhereUniqueInput
    update: XOR<EditHistoryUpdateWithoutDesignInput, EditHistoryUncheckedUpdateWithoutDesignInput>
    create: XOR<EditHistoryCreateWithoutDesignInput, EditHistoryUncheckedCreateWithoutDesignInput>
  }

  export type EditHistoryUpdateWithWhereUniqueWithoutDesignInput = {
    where: EditHistoryWhereUniqueInput
    data: XOR<EditHistoryUpdateWithoutDesignInput, EditHistoryUncheckedUpdateWithoutDesignInput>
  }

  export type EditHistoryUpdateManyWithWhereWithoutDesignInput = {
    where: EditHistoryScalarWhereInput
    data: XOR<EditHistoryUpdateManyMutationInput, EditHistoryUncheckedUpdateManyWithoutDesignInput>
  }

  export type EditHistoryScalarWhereInput = {
    AND?: EditHistoryScalarWhereInput | EditHistoryScalarWhereInput[]
    OR?: EditHistoryScalarWhereInput[]
    NOT?: EditHistoryScalarWhereInput | EditHistoryScalarWhereInput[]
    id?: StringFilter<"EditHistory"> | string
    designId?: StringFilter<"EditHistory"> | string
    previousComponentJson?: JsonFilter<"EditHistory">
    previousImageUrl?: StringNullableFilter<"EditHistory"> | string | null
    instruction?: StringFilter<"EditHistory"> | string
    createdAt?: DateTimeFilter<"EditHistory"> | Date | string
  }

  export type MaterialBreakdownUpsertWithWhereUniqueWithoutDesignInput = {
    where: MaterialBreakdownWhereUniqueInput
    update: XOR<MaterialBreakdownUpdateWithoutDesignInput, MaterialBreakdownUncheckedUpdateWithoutDesignInput>
    create: XOR<MaterialBreakdownCreateWithoutDesignInput, MaterialBreakdownUncheckedCreateWithoutDesignInput>
  }

  export type MaterialBreakdownUpdateWithWhereUniqueWithoutDesignInput = {
    where: MaterialBreakdownWhereUniqueInput
    data: XOR<MaterialBreakdownUpdateWithoutDesignInput, MaterialBreakdownUncheckedUpdateWithoutDesignInput>
  }

  export type MaterialBreakdownUpdateManyWithWhereWithoutDesignInput = {
    where: MaterialBreakdownScalarWhereInput
    data: XOR<MaterialBreakdownUpdateManyMutationInput, MaterialBreakdownUncheckedUpdateManyWithoutDesignInput>
  }

  export type MaterialBreakdownScalarWhereInput = {
    AND?: MaterialBreakdownScalarWhereInput | MaterialBreakdownScalarWhereInput[]
    OR?: MaterialBreakdownScalarWhereInput[]
    NOT?: MaterialBreakdownScalarWhereInput | MaterialBreakdownScalarWhereInput[]
    id?: StringFilter<"MaterialBreakdown"> | string
    designId?: StringFilter<"MaterialBreakdown"> | string
    breakdown?: JsonFilter<"MaterialBreakdown">
    createdAt?: DateTimeFilter<"MaterialBreakdown"> | Date | string
  }

  export type DesignCreateWithoutEditHistoryInput = {
    id?: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    project: ProjectCreateNestedOneWithoutDesignsInput
    materialBreakdown?: MaterialBreakdownCreateNestedManyWithoutDesignInput
  }

  export type DesignUncheckedCreateWithoutEditHistoryInput = {
    id?: string
    projectId: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    materialBreakdown?: MaterialBreakdownUncheckedCreateNestedManyWithoutDesignInput
  }

  export type DesignCreateOrConnectWithoutEditHistoryInput = {
    where: DesignWhereUniqueInput
    create: XOR<DesignCreateWithoutEditHistoryInput, DesignUncheckedCreateWithoutEditHistoryInput>
  }

  export type DesignUpsertWithoutEditHistoryInput = {
    update: XOR<DesignUpdateWithoutEditHistoryInput, DesignUncheckedUpdateWithoutEditHistoryInput>
    create: XOR<DesignCreateWithoutEditHistoryInput, DesignUncheckedCreateWithoutEditHistoryInput>
    where?: DesignWhereInput
  }

  export type DesignUpdateToOneWithWhereWithoutEditHistoryInput = {
    where?: DesignWhereInput
    data: XOR<DesignUpdateWithoutEditHistoryInput, DesignUncheckedUpdateWithoutEditHistoryInput>
  }

  export type DesignUpdateWithoutEditHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    project?: ProjectUpdateOneRequiredWithoutDesignsNestedInput
    materialBreakdown?: MaterialBreakdownUpdateManyWithoutDesignNestedInput
  }

  export type DesignUncheckedUpdateWithoutEditHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    materialBreakdown?: MaterialBreakdownUncheckedUpdateManyWithoutDesignNestedInput
  }

  export type DesignCreateWithoutMaterialBreakdownInput = {
    id?: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    project: ProjectCreateNestedOneWithoutDesignsInput
    editHistory?: EditHistoryCreateNestedManyWithoutDesignInput
  }

  export type DesignUncheckedCreateWithoutMaterialBreakdownInput = {
    id?: string
    projectId: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    editHistory?: EditHistoryUncheckedCreateNestedManyWithoutDesignInput
  }

  export type DesignCreateOrConnectWithoutMaterialBreakdownInput = {
    where: DesignWhereUniqueInput
    create: XOR<DesignCreateWithoutMaterialBreakdownInput, DesignUncheckedCreateWithoutMaterialBreakdownInput>
  }

  export type DesignUpsertWithoutMaterialBreakdownInput = {
    update: XOR<DesignUpdateWithoutMaterialBreakdownInput, DesignUncheckedUpdateWithoutMaterialBreakdownInput>
    create: XOR<DesignCreateWithoutMaterialBreakdownInput, DesignUncheckedCreateWithoutMaterialBreakdownInput>
    where?: DesignWhereInput
  }

  export type DesignUpdateToOneWithWhereWithoutMaterialBreakdownInput = {
    where?: DesignWhereInput
    data: XOR<DesignUpdateWithoutMaterialBreakdownInput, DesignUncheckedUpdateWithoutMaterialBreakdownInput>
  }

  export type DesignUpdateWithoutMaterialBreakdownInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    project?: ProjectUpdateOneRequiredWithoutDesignsNestedInput
    editHistory?: EditHistoryUpdateManyWithoutDesignNestedInput
  }

  export type DesignUncheckedUpdateWithoutMaterialBreakdownInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    editHistory?: EditHistoryUncheckedUpdateManyWithoutDesignNestedInput
  }

  export type ProjectCreateWithoutCostEstimatesInput = {
    id?: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    owner: UserCreateNestedOneWithoutProjectsInput
    designs?: DesignCreateNestedManyWithoutProjectInput
  }

  export type ProjectUncheckedCreateWithoutCostEstimatesInput = {
    id?: string
    ownerId: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    designs?: DesignUncheckedCreateNestedManyWithoutProjectInput
  }

  export type ProjectCreateOrConnectWithoutCostEstimatesInput = {
    where: ProjectWhereUniqueInput
    create: XOR<ProjectCreateWithoutCostEstimatesInput, ProjectUncheckedCreateWithoutCostEstimatesInput>
  }

  export type ProjectUpsertWithoutCostEstimatesInput = {
    update: XOR<ProjectUpdateWithoutCostEstimatesInput, ProjectUncheckedUpdateWithoutCostEstimatesInput>
    create: XOR<ProjectCreateWithoutCostEstimatesInput, ProjectUncheckedCreateWithoutCostEstimatesInput>
    where?: ProjectWhereInput
  }

  export type ProjectUpdateToOneWithWhereWithoutCostEstimatesInput = {
    where?: ProjectWhereInput
    data: XOR<ProjectUpdateWithoutCostEstimatesInput, ProjectUncheckedUpdateWithoutCostEstimatesInput>
  }

  export type ProjectUpdateWithoutCostEstimatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: UserUpdateOneRequiredWithoutProjectsNestedInput
    designs?: DesignUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutCostEstimatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerId?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designs?: DesignUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type UserCreateWithoutCreditTransactionsInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
    projects?: ProjectCreateNestedManyWithoutOwnerInput
  }

  export type UserUncheckedCreateWithoutCreditTransactionsInput = {
    id?: string
    email: string
    password: string
    fullName?: string | null
    businessName?: string | null
    createdAt?: Date | string
    creditBalance?: number
    isAdmin?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
    labourRate?: number | null
    deliveryWithinPrice?: number | null
    deliveryOutsidePrice?: number | null
    overheadPercent?: number | null
    profitMarginPercent?: number | null
    projects?: ProjectUncheckedCreateNestedManyWithoutOwnerInput
  }

  export type UserCreateOrConnectWithoutCreditTransactionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCreditTransactionsInput, UserUncheckedCreateWithoutCreditTransactionsInput>
  }

  export type UserUpsertWithoutCreditTransactionsInput = {
    update: XOR<UserUpdateWithoutCreditTransactionsInput, UserUncheckedUpdateWithoutCreditTransactionsInput>
    create: XOR<UserCreateWithoutCreditTransactionsInput, UserUncheckedCreateWithoutCreditTransactionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCreditTransactionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCreditTransactionsInput, UserUncheckedUpdateWithoutCreditTransactionsInput>
  }

  export type UserUpdateWithoutCreditTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    projects?: ProjectUpdateManyWithoutOwnerNestedInput
  }

  export type UserUncheckedUpdateWithoutCreditTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    businessName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    creditBalance?: IntFieldUpdateOperationsInput | number
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    labourRate?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryWithinPrice?: NullableFloatFieldUpdateOperationsInput | number | null
    deliveryOutsidePrice?: NullableFloatFieldUpdateOperationsInput | number | null
    overheadPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    profitMarginPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    projects?: ProjectUncheckedUpdateManyWithoutOwnerNestedInput
  }

  export type ProjectCreateManyOwnerInput = {
    id?: string
    clientName?: string | null
    projectName?: string | null
    projectNumber?: number
    furnitureType?: string | null
    material?: string | null
    roomWidth?: number | null
    roomHeight?: number | null
    roomDepth?: number | null
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CreditTransactionCreateManyUserInput = {
    id?: string
    amount: number
    reason: string
    status?: string
    note?: string | null
    createdAt?: Date | string
  }

  export type ProjectUpdateWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designs?: DesignUpdateManyWithoutProjectNestedInput
    costEstimates?: CostEstimateUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designs?: DesignUncheckedUpdateManyWithoutProjectNestedInput
    costEstimates?: CostEstimateUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type ProjectUncheckedUpdateManyWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientName?: NullableStringFieldUpdateOperationsInput | string | null
    projectName?: NullableStringFieldUpdateOperationsInput | string | null
    projectNumber?: IntFieldUpdateOperationsInput | number
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    material?: NullableStringFieldUpdateOperationsInput | string | null
    roomWidth?: NullableFloatFieldUpdateOperationsInput | number | null
    roomHeight?: NullableFloatFieldUpdateOperationsInput | number | null
    roomDepth?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CreditTransactionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CreditTransactionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CreditTransactionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    reason?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignCreateManyProjectInput = {
    id?: string
    componentJson: JsonNullValueInput | InputJsonValue
    imageUrl?: string | null
    furnitureType?: string | null
    isConfirmed?: boolean
    createdAt?: Date | string
    view3dUnlocked?: boolean
    hub?: string | null
    city?: string | null
    hasSetHub?: boolean
  }

  export type CostEstimateCreateManyProjectInput = {
    id?: string
    materialCost: number
    labourCost: number
    deliveryCost: number
    overhead: number
    subtotal: number
    profitMarginPercent: number
    profitAmount: number
    grandTotal: number
    createdAt?: Date | string
  }

  export type DesignUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    editHistory?: EditHistoryUpdateManyWithoutDesignNestedInput
    materialBreakdown?: MaterialBreakdownUpdateManyWithoutDesignNestedInput
  }

  export type DesignUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
    editHistory?: EditHistoryUncheckedUpdateManyWithoutDesignNestedInput
    materialBreakdown?: MaterialBreakdownUncheckedUpdateManyWithoutDesignNestedInput
  }

  export type DesignUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    componentJson?: JsonNullValueInput | InputJsonValue
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    furnitureType?: NullableStringFieldUpdateOperationsInput | string | null
    isConfirmed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    view3dUnlocked?: BoolFieldUpdateOperationsInput | boolean
    hub?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    hasSetHub?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CostEstimateUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostEstimateUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostEstimateUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialCost?: FloatFieldUpdateOperationsInput | number
    labourCost?: FloatFieldUpdateOperationsInput | number
    deliveryCost?: FloatFieldUpdateOperationsInput | number
    overhead?: FloatFieldUpdateOperationsInput | number
    subtotal?: FloatFieldUpdateOperationsInput | number
    profitMarginPercent?: FloatFieldUpdateOperationsInput | number
    profitAmount?: FloatFieldUpdateOperationsInput | number
    grandTotal?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EditHistoryCreateManyDesignInput = {
    id?: string
    previousComponentJson: JsonNullValueInput | InputJsonValue
    previousImageUrl?: string | null
    instruction: string
    createdAt?: Date | string
  }

  export type MaterialBreakdownCreateManyDesignInput = {
    id?: string
    breakdown: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type EditHistoryUpdateWithoutDesignInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EditHistoryUncheckedUpdateWithoutDesignInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EditHistoryUncheckedUpdateManyWithoutDesignInput = {
    id?: StringFieldUpdateOperationsInput | string
    previousComponentJson?: JsonNullValueInput | InputJsonValue
    previousImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    instruction?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaterialBreakdownUpdateWithoutDesignInput = {
    id?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaterialBreakdownUncheckedUpdateWithoutDesignInput = {
    id?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaterialBreakdownUncheckedUpdateManyWithoutDesignInput = {
    id?: StringFieldUpdateOperationsInput | string
    breakdown?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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