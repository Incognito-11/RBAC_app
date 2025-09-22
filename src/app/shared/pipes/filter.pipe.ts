import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
transform(items:any[], searchTerm:string, property:string):any[] {
  if(!items || !searchTerm || !property){
    return items
  }
  searchTerm=searchTerm.toLowerCase();
  return items.filter(item=> {
    const value=item[property];
    return value && typeof value === 'string' && value.toLowerCase().includes(searchTerm);
  });
}

}
