import { Component, inject, output, signal } from '@angular/core';
import type{ InvestmentInput } from '../investment-input.model';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone:false,
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  initialInvestment = signal('0');
  annualContribution = signal('0');
  expectedReturn = signal('0');
  investmentDuration = signal('0');
  //calculate = output<InvestmentInput>(); // using signal-compatible EventEmitter
  private investMentService = inject(InvestmentService);

  onSubmit() {
    this.investMentService.calculateInvestmentResults({
      initialInvestment: +this.initialInvestment(),
      annualInvestment: +this.annualContribution(),
      expectedReturn: +this.expectedReturn(),
      duration: +this.investmentDuration(),
    })
    this.initialInvestment.set('0');
    this.annualContribution.set('0');
    this.expectedReturn.set('0');
    this.investmentDuration.set('0');   
  }
}
