import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerListComponent } from './customer-list/customer-list.component';
//import { CustomerDetailComponent } from './customer-detail/customer-detail.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { CustomerDetailComponent } from './customer-detail/customer-detail.component'; 
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    CustomerListComponent,
    CustomerDetailComponent,
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    NgxPaginationModule ,
    FormsModule
  ]
})
export class CustomerModule {}
