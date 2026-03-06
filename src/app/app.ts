import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import from dataService
import { DataService } from './services/data-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  //array to store students data
  students : any[] = [];
  //array to store weather data
  weather : any[] = [];

  temperature:string = "";

  //gets access to DataService service
  constructor(private dataService:DataService){}

  //use ngOnInit to sync app to service to get student data
  ngOnInit():void{
    this.dataService.GetStudentData().subscribe(
      (data)=>{
        this.students = data.students;
        console.log(this.students);
      }
    ); //.subscribe executes app async

    //sync app to service to get weather data
    this.dataService.GetWeatherData().subscribe(
      (data)=>{
        this.weather = data.weather;
        //get temperature from api
        this.temperature = (data.main.temp-270).toFixed(2);
        console.log(this.weather);
      }
    );
  }
}
