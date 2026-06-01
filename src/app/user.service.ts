import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpClient:HttpClient) {}

    getApi(url:string){
      return this.httpClient.get(url);
    }
    postApi(url:string,data:any){//新增
      return this.httpClient.post(url,data)
    }
     putApi(url:string,data:any){//修改
      return this.httpClient.put(url,data)
    }
    delApi(url:string){
      return this.httpClient.delete(url)

    }
}
