import { Global, Module } from "@nestjs/common";
import { RateLimiterGuard } from "./rate-limiter.guard";

@Global()
@Module({
  providers:[RateLimiterGuard]
})

export class RateLimiterModule {}