import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
import { UsersUpdateComponent } from './users-update/users-update.component';
import { UsersCreateComponent } from './users-create/users-create.component';

export const routes: Routes = [
  { path: 'users', component: UsersListComponent },
  { path: 'create', component: UsersCreateComponent },
  { path: 'update/:id', component: UsersUpdateComponent },  
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
