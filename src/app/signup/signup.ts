import { Component } from '@angular/core';
import { Key, LucideAngularModule, User } from 'lucide-angular';

@Component({
  selector: 'app-signup',
  imports: [LucideAngularModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  readonly User = User;
  readonly Key = Key;
}
