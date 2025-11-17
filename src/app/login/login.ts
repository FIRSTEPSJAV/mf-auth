import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import axios from 'axios';
import { Info, Key, LucideAngularModule, User } from 'lucide-angular';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [LucideAngularModule, ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  readonly User = User;
  readonly Key = Key;
  readonly Info = Info;

  errorToast: boolean;
  successToast: boolean;
  loginFreelancerForm: FormGroup;
  loginContratistaForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginFreelancerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.loginContratistaForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.errorToast = false;
    this.successToast = false;
  }

  ngOnInit(): void {
    const employerToken = localStorage.getItem('employerToken');
    const freelancerToken = localStorage.getItem('freelancerToken');
    const validated = localStorage.getItem('validated');

    if (validated) {
      if (employerToken) {
        this.router.navigate(['/dashboard-contratista/manage-projects']);
        return;
      }

      if (freelancerToken) {
        this.router.navigate(['/dashboard-freelancer/profile']);
        return;
      }
    }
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

  async loginUserFreelancer() {
    if (this.loginFreelancerForm.valid) {
      console.log('Formulario válido', this.loginFreelancerForm.value);
      // Aquí enviarías al backend
      const response = await axios.post(
        `${environment.apiUrl}/api/ms-auth/auth/login`,
        this.loginFreelancerForm.value
      );

      console.log(response);

      if (response.data?.token == null) {
        this.activateErrorToast();
        return;
      }
      localStorage.setItem('freelancerToken', response.data.token);
      localStorage.setItem('username', this.loginFreelancerForm.value.username);
      localStorage.setItem('validated', 'true');

      this.activateSuccessToast();
      this.router.navigate(['/dashboard-freelancer/profile']);
    } else {
      this.loginFreelancerForm.markAllAsTouched();
      this.activateErrorToast();
    }
  }

  async loginUserContratista() {
    if (this.loginContratistaForm.valid) {
      console.log('Formulario válido', this.loginContratistaForm.value);
      // Aquí enviarías al backend
      const response = await axios.post(
        `${environment.apiUrl}/api/ms-auth/auth/login`,
        this.loginContratistaForm.value
      );

      if (response.data?.token == null) {
        this.activateErrorToast();
        return;
      }

      localStorage.setItem('employerToken', response.data.token);
      localStorage.setItem('username', this.loginContratistaForm.value.username);
      localStorage.setItem('validated', 'true');

      this.activateSuccessToast();
      this.router.navigate(['/dashboard-contratista/manage-projects']);
    } else {
      this.loginContratistaForm.markAllAsTouched();
      this.activateErrorToast();
    }
  }
}
