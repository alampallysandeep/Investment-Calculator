import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { RouterOutlet } from "@angular/router";

import { AppComponent } from "./app.component";
import { HeaderComponent } from "./header/header.component";
import { InvestmentResultsComponent } from "./investment-results/investment-results.component";
import { UserInputModule } from "./user-input/user-input.module";

@NgModule({
    declarations:[AppComponent,HeaderComponent,InvestmentResultsComponent],
    bootstrap:[AppComponent],
    imports: [BrowserModule, RouterOutlet, UserInputModule],
})
export class AppModule {

}