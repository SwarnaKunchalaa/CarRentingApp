import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { APIResponse, CarModel } from '../../model/car';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css'
})

export class Vehicles {
  newCarObj: CarModel;

  http = inject(HttpClient);

  constructor() {
    this.newCarObj = new CarModel();
  }

  onSaveCar() {
    //debugger;
    this.http.post("/api/api/CarRentalApp/CreateNewCar", this.newCarObj)
      .subscribe({
        next: (result) => {
          alert("user created successfully")
        },
        error: (error) => {
          alert("errorrrrrrrrrrrrrrrr - " + error)
        }
      })
  }

  // cars = [
  //   { CarId: 1, Brand: 'Toyota', Model: 'Corolla', Year: 2020, Color: 'White', DailyRate: 50, CarImage: '', RegNo: 'ABC123' },
  //   { CarId: 2, Brand: 'Honda', Model: 'Civic', Year: 2019, Color: 'Black', DailyRate: 45, CarImage: '', RegNo: 'XYZ789' }
  // ];

  // car = { CarId: 0, Brand: '', Model: '', Year: 0, Color: '', DailyRate: 0, CarImage: '', RegNo: '' };
  // selectedCar: any = null;

  // editCar(car: any) {
  //   this.selectedCar = car;
  //   this.car = { ...car };
  // }

  // deleteCar(id: number) {
  //   this.cars = this.cars.filter(c => c.CarId !== id);
  // }

  // onSubmit() {
  //   if (this.selectedCar) {
  //     // update existing car
  //     const index = this.cars.findIndex(c => c.CarId === this.selectedCar.CarId);
  //     if (index !== -1) this.cars[index] = { ...this.car };
  //     this.selectedCar = null;
  //   } else {
  //     // add new car
  //     this.car.CarId = this.cars.length + 1;
  //     this.cars.push({ ...this.car });
  //   }

  //   // reset form
  //   this.car = { CarId: 0, Brand: '', Model: '', Year: 0, Color: '', DailyRate: 0, CarImage: '', RegNo: '' };
  // }

}
