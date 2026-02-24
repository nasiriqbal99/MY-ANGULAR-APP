import { Component } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../service/user.service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, RouterLink, NgFor],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent {
  usersList:any | undefined;
  constructor(private _user: UserService) {
    this.getData();
   }

  getData() {
    this._user.getUsersList().subscribe({next: (resp: any) => {
      console.log(resp);
      this.usersList = resp.users;
    }, error:(err:any)=>{console.log(err);}});
  }
  deleteUser(id:any) {
    if (confirm('Are you sure you want to delete this user?')) {
      this._user.deleteUser(id).subscribe({next: (resp: any) => {
        console.log('User deleted successfully', resp);
        this.getData();
        alert('User deleted successfully');
      }, error:(err:any)=>{console.log('Delete error:', err);console.log('Error status:', err.status);console.log('Error message:', err.message);alert('Failed to delete user: ' + err.message);}});
    }
  }
}
