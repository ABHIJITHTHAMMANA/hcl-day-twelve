import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-unauthorized',
  imports: [CommonModule, RouterLink],
  templateUrl: './unauthorized.html',
})
export class Unauthorized {
  protected readonly auth = inject(AuthService);
}
