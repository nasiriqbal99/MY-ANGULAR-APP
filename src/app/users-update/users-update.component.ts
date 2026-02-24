import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../service/user.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-users-update',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './users-update.component.html',
  styleUrls: ['./users-update.component.scss']
})
export class UsersUpdateComponent {
 updateUserForm!:FormGroup;
 data:any | undefined;
  constructor(private _userService: UserService, private _ActRoute: ActivatedRoute, private _router: Router) { 
    const userId = this._ActRoute.snapshot.paramMap.get('id');
    if (userId) {
      console.log('User ID from route:', userId);
      this.getData(userId);
    }
    this.updateUserForm = new FormGroup({
      name: new FormControl(this.updateUserForm?.value.name || ''),
      email: new FormControl(this.updateUserForm?.value.email || ''),
      password: new FormControl(this.updateUserForm?.value.password || ''),
    });
  }
    submit() {

      console.log('Updated form value', this.updateUserForm.value);
      const _id=this._ActRoute.snapshot.paramMap.get('id');
      this.updateUserForm.value._id=_id;

      this._userService.updateUsersList(this.updateUserForm.value).subscribe({next: (resp: any) => {
        console.log(resp);
        alert('Form updated successfully');
        this._router.navigate(['/users']);
      }, error:(err:any)=>{console.log(err);}});  
    
  }
  getData(id:any) {
    this._userService.getUserById(id).subscribe({next: (resp: any) => {
      this.data = resp.result;
      this.updateUserForm = new FormGroup({
        name: new FormControl(this.data?.name || ''),
        email: new FormControl(this.data?.email || ''),
        password: new FormControl(this.data?.password || ''),
      });
      console.log(resp);
    }, error:(err:any)=>{console.log(err);}});
  }
}
