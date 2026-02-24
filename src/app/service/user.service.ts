import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
   url = 'http://localhost:3000/api/user/'

  deleteUser(id: any) {
    return this.http.delete(this.url + 'delete/' + id);
  }

   getUsersList() {
     return this.http.get(this.url+'getAllUsers');
   }
   createUsersList(userData: any) {
     return this.http.post(this.url+'create', userData);
   }
    updateUsersList(userData: any) {
      return this.http.put(this.url+'update/'+userData._id, userData);
    }
getUserById(id:any) {
     return this.http.get(this.url+'getUserById/'+id);
   }
  constructor(private http: HttpClient) { }
}
