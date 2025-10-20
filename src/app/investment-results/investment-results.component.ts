import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-investment-results',
  standalone:false,
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css',
})
export class InvestmentResultsComponent {
  // @Input({ required: true }) investMentData?: {
  //   year: number;
  //   interest: number;
  //   valueEndOfYear: number;
  //   annualInvestment: number;
  //   totalInterest: number;
  //   totalAmountInvested: number;
  // }[];
  // investMentData = input<{ // using signal-compatible Input
  //   year: number;
  //   interest: number;
  //   valueEndOfYear: number;
  //   annualInvestment: number;
  //   totalInterest: number;
  //   totalAmountInvested: number;
  // }[]>();

  private investMentService = inject(InvestmentService);

  // get investMentData() {
  //   return this.investMentService.resultsData;
  // }
  investMentData = computed(()=>this.investMentService.resultsData()) //readOnly data

  //investMentData = this.investMentService.resultsData.readOnly(); // another approach
}
