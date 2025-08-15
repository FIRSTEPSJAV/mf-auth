import { Component } from '@angular/core';
import {Key, LucideAngularModule, User} from "lucide-angular";

@Component({
  selector: 'app-login',
  imports: [LucideAngularModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  readonly User = User;
  readonly Key = Key;

}
