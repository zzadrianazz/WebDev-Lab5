import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  
  constructor(private httpClient:HttpClient){}

  //method to get student data
  GetStudentData() : Observable<any>{
    //generate http request
    return this.httpClient.get('https://api.jsonblob.com/019cc310-f2df-7f88-9a63-bbbb11f20db5');
  }

  //method to get weather data
  GetWeatherData() : Observable<any>{
    //generate http request
    return this.httpClient.get('https://api.openweathermap.org/data/2.5/weather?q=Galway&appid=6a66416403ed8e5e6e762cb8c261f303')
  }

  //observable to call the method async

}
