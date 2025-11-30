import { Component, EventEmitter, Input, Output, } from '@angular/core';

@Component({
  selector: 'app-check',
  imports: [],
  templateUrl: './check.html',
  styleUrl: './check.scss',
})

export class Check {
  @Input()
  arrToCheck: string[] = [];

  @Input()
  randomArr: string[] = [];
   @Output() winChange:EventEmitter<boolean> = new EventEmitter<boolean>()

  bool:number=0
  pgiaa:number=0
ngOnInit() {
  this.arrToCheck.forEach((color, i) => {

    if (this.randomArr[i] === color) {
      this.bool++;     // בול (במקום הנכון)
    } else if (this.randomArr.includes(color)) {
      this.pgiaa++;    // פגיעה (קיים אבל במקום אחר)
    }

  });

  if (this.bool === 4) {
    this.winChange.emit(true);  // ניצחון
  }

  console.log(this.bool, this.pgiaa);
}




}
