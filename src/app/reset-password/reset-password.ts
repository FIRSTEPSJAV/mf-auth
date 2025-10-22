import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from '@angular/forms';
import axios from 'axios';
import { Hash, Info, Key, LucideAngularModule } from 'lucide-angular';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-reset-password',
  imports: [LucideAngularModule, ReactiveFormsModule, CommonModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  readonly Key = Key;
  readonly NumberIcon = Hash;
  readonly Info = Info;

  errorToast = false;
  successToast = false;
  resetPasswordForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.resetPasswordForm = this.fb.group(
      {
        codigoOtp: ['', [Validators.required, Validators.minLength(6)]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        newPassword: ['', [Validators.required, Validators.minLength(6)]],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  // 🔒 Verifica que las contraseñas coincidan
  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const newPassword = control.get('newPassword')?.value;
    if (password !== newPassword) {
      control.get('newPassword')?.setErrors({ passwordMismatch: true });
    } else {
      control.get('newPassword')?.setErrors(null);
    }
    return null;
  }

  // 🎯 Método al enviar el formulario
  async onSubmit() {
    if (this.resetPasswordForm.invalid) {
      this.activateErrorToast();
      this.resetPasswordForm.markAllAsTouched();
      return;
    }

    const response = await axios.post(
      `${environment.apiUrl}/api/ms-auth/auth/reset_password/${
        this.resetPasswordForm.get('codigoOtp')?.value
      }/${this.resetPasswordForm.get('newPassword')?.value}`
    );
    console.log(response);

    // Simula éxito
    console.log(this.resetPasswordForm.value);
    this.resetPasswordForm.reset();
    this.activateSuccessToast();
  }

  activateErrorToast() {
    this.errorToast = true;
    setTimeout(() => (this.errorToast = false), 3000);
  }

  activateSuccessToast() {
    this.successToast = true;
    setTimeout(() => (this.successToast = false), 3000);
  }

  // 👀 Getter para facilitar acceso a los campos
  get f() {
    return this.resetPasswordForm.controls;
  }
}
