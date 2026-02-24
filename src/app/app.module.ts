import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { UsersCreateComponent } from './users-create/users-create.component';
import { UsersUpdateComponent } from './users-update/users-update.component';

@NgModule({
  imports: [
    AppRoutingModule
  ],
  providers: [],
  declarations: [
    UsersCreateComponent,
    UsersUpdateComponent
  ]
})
export class AppModule { }
