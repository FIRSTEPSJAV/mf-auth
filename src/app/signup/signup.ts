import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Key, LucideAngularModule, User, Phone, IdCard, Info } from 'lucide-angular';
import axios from 'axios';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {
  readonly User = User;
  readonly Key = Key;
  readonly Phone = Phone;
  readonly IdCard = IdCard;
  readonly Info = Info;

  errorToast: boolean;
  successToast: boolean;
  signupForm: FormGroup;
  signupFormContratista: FormGroup;

  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      name: ['', [Validators.required, Validators.minLength(3)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['freelancer'],
    });

    this.signupFormContratista = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      name: ['', [Validators.required, Validators.minLength(3)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['contratista'],
    });

    this.errorToast = false;
    this.successToast = false;
  }

  activateErrorToast() {
    this.errorToast = true;
    setTimeout(() => {
      this.errorToast = false;
    }, 3000);
  }

  activateSuccessToast() {
    this.successToast = true;
    setTimeout(() => {
      this.successToast = false;
    }, 3000);
  }

  async createUserFreelancer() {
    if (this.signupForm.valid) {
      console.log('Formulario válido', this.signupForm.value);
      // Aquí enviarías al backend
      const response = await axios.post(
        `${environment.apiUrl}/api/ms-auth/auth/register`,
        this.signupForm.value
      );
      console.log(response);
      localStorage.setItem('freelancerToken', response.data.token);

      this.activateSuccessToast();
      this.signupForm.reset();
    } else {
      this.signupForm.markAllAsTouched();
      this.activateErrorToast();
    }
  }

  async createUserContratista() {
    if (this.signupFormContratista.valid) {
      console.log('Formulario válido', this.signupFormContratista.value);
      // Aquí enviarías al backend
      const response = await axios.post(
        `${environment.apiUrl}/api/ms-auth/auth/register`,
        this.signupFormContratista.value
      );
      console.log(response);

      localStorage.setItem('employerToken', response.data.token);

      this.activateSuccessToast();
      this.signupFormContratista.reset();
    } else {
      this.signupFormContratista.markAllAsTouched();
      this.activateErrorToast();
    }
  }
}
