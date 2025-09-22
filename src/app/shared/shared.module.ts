import { NgModule } from "@angular/core";
import { LoadingSpinnerComponent } from "./loading-spinner/loading-spinner.component";
import { HighlightDirective } from "./directives/highlight.directive";
import { FilterPipe } from "./pipes/filter.pipe";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";

@NgModule({
  declarations:[
    LoadingSpinnerComponent,
    HighlightDirective,
    FilterPipe
  ],
  imports:[
    CommonModule,
    FormsModule, ReactiveFormsModule,
    RouterModule
  ],
  exports:[
    CommonModule,
    FormsModule, ReactiveFormsModule,
    RouterModule,
    LoadingSpinnerComponent,
    HighlightDirective,
    FilterPipe
  ]
})
 export class SharedModule{}