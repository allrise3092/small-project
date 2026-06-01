import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserService } from './user.service';
import { CommonModule } from '@angular/common';
import { elementAt } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  locationData!:any;
  locationArray:Array<any>=[];
  selectedLocation: any = null;
  chosenElement: any = null;
  serviceData = [
    { value: { DewPoint: 25 } },
    { value: { Temperature: 32 } }
  ];
  constructor(private httpClientService:UserService) {}
  ngOnInit():void{
    this.httpClientService.getApi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-12A2B8B3-E84A-433B-9674-71892CBDCE0C')
    //subscibe用來等待api回應
    //res是自己取的區域變數 存放api回應內容
    .subscribe((res:any)=>{
      this.locationData=res.records.Locations[0];
      console.log(this.locationData);
      this.locationArray=this.locationData.Location;
      // 傳統 for 迴圈寫法
    for (let i = 0; i < this.locationArray.length; i++) {
      console.log(this.locationArray[i].LocationName);
       console.log(this.locationArray[i].WeatherElement);
      }
    });
  }
  showWeather(loc: any): void {
    console.log('你點擊了：', loc.LocationName);
    console.log('它的天氣資料是：', loc.WeatherElement);
    this.selectedLocation = loc;
    this.chosenElement=null;
  }
  selectElement(element: any): void {
    this.chosenElement = element;  // 把點擊的那一個天氣因子（包含 Time 陣列）存起來
    console.log('當前選中的天氣項目：', this.chosenElement);
  }
 }
