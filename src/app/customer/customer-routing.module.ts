import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerListComponent } from './customer-list/customer-list.component';
import { CustomerDetailComponent } from './customer-detail/customer-detail.component';

const routes: Routes = [
  { path: 'customer-list', component: CustomerListComponent },
  { path: 'customer-detail/:id', component: CustomerDetailComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],  // ← forRootではなくforChildに注意
  exports: [RouterModule]
})
export class CustomerRoutingModule { }