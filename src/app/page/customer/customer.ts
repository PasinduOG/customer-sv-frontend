import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CustomerModel } from '../../../model/type';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer',
  imports: [FormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {

  customer:CustomerModel = {
    id: "",
    title: "",
    name: "",
    dob: "",
    salary: 0,
    address: "",
    city: "",
    province: "",
    postalCode: ""
  }
  
  customerList:CustomerModel[] = []; // List

  constructor(private http:HttpClient, private cdf:ChangeDetectorRef){}
  
  ngOnInit(): void {
    this.getAll();
  }

  getAll(){
    this.http.get<CustomerModel[]>("http://localhost:8080/get-all").subscribe(data => {
      this.customerList = data;
      this.cdf.detectChanges();
    });
  }

  getCustomerById(id:string){
    this.http.get<CustomerModel>("http://localhost:8080/search-by-id/"+id).subscribe(data => {
      this.customer.id = data.id;
      this.customer.title = data.title;
      this.customer.name = data.name;
      this.customer.dob = data.dob;
      this.customer.salary = data.salary;
      this.customer.address = data.address;
      this.customer.city = data.city;
      this.customer.province = data.province;
      this.customer.postalCode = data.postalCode;
    });
  }

  addCustomer(){
    this.http.post("http://localhost:8080/add-customer", this.customer).subscribe(data => {
      alert(data);
      this.getAll(); // After add a new customer, this method called
    });
  }

  updateCustomer(){
    this.http.put("http://localhost:8080/update-customer", this.customer).subscribe(data => {
      alert(data);
      this.getAll();
    });
  }

  deleteCustomer(id:string){
    this.http.delete("http://localhost:8080/delete-by-id/"+id).subscribe(data => {
      alert(data);
      this.getAll();
    });
  }
}
