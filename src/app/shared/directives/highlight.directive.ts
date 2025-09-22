import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {
  @Input('appHighlight') highlightColor: string = 'yellow';

  @Input() defaultColor: string = '';

  constructor( private el:ElementRef) {}
  @HostListener('mouseenter') onMouserEnter(){
    this.highlight(this.highlightColor || 'yellow');
  }
  @HostListener('mouseleave') onMouseLeave(){
    this.highlight(this.defaultColor || null);
  }
  private highlight(color:string | null){
    this.el.nativeElement.style.backgroundColor=color;
  }
}
