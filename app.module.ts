import { Module } from "@nestjs/common";
import { EventModule } from "events/event.module";
import { RateLimiterModule } from "rate-limit/rate-limiter.module";

@Module({
    imports:[EventModule,RateLimiterModule]
})

export class AppModule {}