import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import axios from 'axios';
import { LucideAngularModule, User } from 'lucide-angular';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [LucideAngularModule, ReactiveFormsModule, CommonModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  readonly User = User;
  

  forgotPasswordForm: FormGroup;

  constructor(private fb: FormBuilder, private toastService: ToastrService, private router: Router) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });

  }

   async fogotPasswordEmail() {
    if (this.forgotPasswordForm.valid) {
      console.log('Formulario válido', this.forgotPasswordForm.value);
      this.toastService.success('El correo se ha enviado con exito');
      // Aquí enviarías al backend
      const response = await axios.post(
        `${environment.apiUrl}/api/ms-auth/auth/recover_password/${this.forgotPasswordForm.value.email}`,
      );

      //this.router.navigate(["/reset-password"])


    } else {
      this.forgotPasswordForm.markAllAsTouched();
      this.toastService.error('Algo salio mal, reintenta nuevamente');
    }
  }
}
