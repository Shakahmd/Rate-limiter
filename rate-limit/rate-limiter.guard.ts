import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { get } from "http";
import { Observable } from "rxjs";

interface RateLimitRecord {
    count:number,
    windowStart:number | undefined
}

@Injectable()
export class RateLimiterGuard implements CanActivate{
    private ipStore:Map<string,RateLimitRecord> = new Map()
    private readonly LIMIT:number = 3
    private readonly WINDOW_TIME = 60 * 1000

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
       const request = context.switchToHttp().getRequest()
       const ip = request.ip
       console.log('ip >>',ip)
       const now  = Date.now()
       const getIpRecord:RateLimitRecord | any = this.ipStore.get(ip)

        /* 1️⃣ First request from this IP */
        // if there is not ip exist we will the ip on store 
       if(!getIpRecord){
           this.ipStore.set(ip,{count:1,windowStart:now})
           return true
       }
       
        /* 2️⃣ Window expired → reset */
        // if there is same ip on the store check the current time - windowTime is greater than the limit
       if(now - getIpRecord.windowStart > this.WINDOW_TIME){
           // if that is the case we wont have to prevent the request and the new time
           this.ipStore.set(ip,{count:1,windowStart:now})
           return true 
       }
       
       // if the request is in one minitue
       // increase the count 
       getIpRecord.count += 1
        
       // check the count is exceeding the limit
       if(getIpRecord?.count > this.LIMIT){
            throw new HttpException('too may request try again after 1 minitue',HttpStatus.TOO_MANY_REQUESTS)
       }
       
       // if its not exceeded the limit se this ip new count
       this.ipStore.set(ip,getIpRecord)
       return true
    }
}