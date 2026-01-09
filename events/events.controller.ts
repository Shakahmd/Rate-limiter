import { Controller,Get, Inject, UseGuards } from "@nestjs/common";
import { EventService } from "./event.service";
import { RateLimiterGuard } from "rate-limit/rate-limiter.guard";

@UseGuards(RateLimiterGuard)
@Controller('event')
export class EventController {
  constructor( private eventService:EventService){}
  @Get('/get-event')
  getEvent(){
      return this.eventService.getEvent()
  }
}