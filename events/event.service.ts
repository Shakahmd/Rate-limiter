import { Injectable } from "@nestjs/common";

@Injectable()
export class EventService {
   getEvent(){
    return "gotcha !!!"
   }
}