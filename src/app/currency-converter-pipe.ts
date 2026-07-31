import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConverter'
})
export class CurrencyConverterPipe implements PipeTransform {

  transform(value: number, ...args: number[]): number {
  if (args.length > 0) {
    let data = args[0];  // already number
    return value * data;
  } else {
    return value * 85;
  }
}

}


