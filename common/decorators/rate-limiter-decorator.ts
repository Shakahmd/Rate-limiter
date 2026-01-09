

// rate-limiter.guard.ts
// import { CanActivate, ExecutionContext, Injectable, HttpException, HttpStatus } from "@nestjs/common";

// interface RateLimitRecord {
//   count: number;
//   windowStart: number;
// }

// @Injectable()
// export class RateLimiterGuard implements CanActivate {
//   // In-memory store
//   private ipStore: Map<string, RateLimitRecord> = new Map();
//   private readonly LIMIT = 5;        // max requests
//   private readonly WINDOW_MS = 60 * 1000; // 1 minute

//   canActivate(context: ExecutionContext): boolean {
//     const request = context.switchToHttp().getRequest();
//     const ip = request.ip;
//     const now = Date.now();

//     let record = this.ipStore.get(ip);

//     if (!record) {
//       // First request from this IP
//       this.ipStore.set(ip, { count: 1, windowStart: now });
//       return true;
//     }

//     // Check if window expired
//     if (now - record.windowStart > this.WINDOW_MS) {
//       // Reset count & windowStart
//       this.ipStore.set(ip, { count: 1, windowStart: now });
//       return true;
//     }

//     // Increment count
//     record.count += 1;

//     if (record.count > this.LIMIT) {
//       throw new HttpException('Too Many Requests', HttpStatus.TOO_MANY_REQUESTS);
//     }

//     // Update store
//     this.ipStore.set(ip, record);

//     return true;
//   }
// }
