import { Component } from '@angular/core';
import { UserService } from '../service/user.service';
import { FormGroup, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-create',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './users-create.component.html',
  styleUrls: ['./users-create.component.scss']
})
export class UsersCreateComponent {
  userForm!:FormGroup;
  
  constructor(private _userService: UserService, private _router: Router) { 
    this.userForm = new FormGroup({
      name: new FormControl(this.userForm?.value.name || ''),
      email: new FormControl(this.userForm?.value.email || ''),
      password: new FormControl(this.userForm?.value.password || ''),
    });
  }
    submit() {
      this._userService.createUsersList(this.userForm.value).subscribe({next: (resp: any) => {
        console.log(resp);
        alert('Form submit successfully');
        this._router.navigate(['/users']);
      }, error:(err:any)=>{console.log(err);}});  
    
  }
}
