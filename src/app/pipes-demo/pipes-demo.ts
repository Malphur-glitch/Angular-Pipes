import { Component } from '@angular/core';
import {
  AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe,
  LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe,
  KeyValuePipe, I18nPluralPipe, I18nSelectPipe
} from '@angular/common';
import { Observable, interval, map } from 'rxjs';

@Component({
  selector: 'app-pipes-demo',
    imports: [AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe,
            LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe,
            KeyValuePipe, I18nPluralPipe, I18nSelectPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css'
})
export class PipesDemo {
  // properties will be added here in each activity
  presentDate = new Date();
  // interval(1000) emits 0,1,2… every second; map() turns each tick into the current time
  time$: Observable<Date> = interval(1000).pipe(map(() => new Date()));
  price = 20000;
  fruits = ['Apple', 'Orange', 'Grapes', 'Mango', 'Kiwi', 'Pomegranate'];
  decimalNum1 = 8.7589623;
  decimalNum2 = 5.43;
  passingRate = 0.8765;
  student = { name: 'daniel ducut manabat', course: 'BSIT', year: 3 };
  // for i18nPlural
  messageCount = 5;
  messageMap: { [key: string]: string } = {
    '=0': 'No new messages',
    '=1': 'One new message',
    'other': '# new messages'
  };

  // for i18nSelect
  gender = 'female';
  pronounMap: { [key: string]: string } = {
    male: 'He',
    female: 'She',
    other: 'They'
  };

  updateStudent(key: string, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.student = { ...this.student, [key]: value };
  }

  changeCount(step: number) {
    this.messageCount = Math.max(0, this.messageCount + step);
  }

  setGender(value: string) {
    this.gender = value;
  }
}