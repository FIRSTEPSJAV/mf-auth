import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Key, LucideAngularModule, User } from 'lucide-angular';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {
  readonly User = User;
  readonly Key = Key;

  signupForm: FormGroup;
  signupFormContratista: FormGroup;

  constructor(private fb: FormBuilder, private toastService: ToastrService) {
    this.signupForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.signupFormContratista = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  createUserFreelancer() {
    if (this.signupForm.valid) {
      console.log('Formulario válido', this.signupForm.value);
      this.toastService.success('Tu usuario freelancer se ha creado correctamente');
      // Aquí podrías enviar los datos al backend
    } else {
      console.log('Formulario inválido');
      this.signupForm.markAllAsTouched(); // Muestra errores
      this.toastService.error('El usuario no se ha podido crear correctamente revisa campos');
    }
  }

  createUserContratista() {
    if (this.signupFormContratista.valid) {
      console.log('Formulario válido', this.signupFormContratista.value);
      this.toastService.success('Tu usuario contratista se ha creado correctamente');
      // Aquí podrías enviar los datos al backend
    } else {
      console.log('Formulario inválido');
      this.signupFormContratista.markAllAsTouched(); // Muestra errores
      this.toastService.error('El usuario no se ha podido crear correctamente revisa campos');
    }
  }
}
