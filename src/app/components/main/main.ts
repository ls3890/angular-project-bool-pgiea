import { Component } from '@angular/core';
import { Check } from '../check/check';
import { win } from '../win/win';

@Component({
  selector: 'app-main',
  imports: [Check,win],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  arrColor: string[][] =[["white","white","white","white"],
                         ["white","white","white","white"],
                         ["white","white","white","white"],
                         ["white","white","white","white"],
                         ["white","white","white","white"],
                         ["white","white","white","white"],
                         ["white","white","white","white"],
                         ["white","white","white","white"], 
                         ];
 
 currentLine:string[] = [];
   arrColorCheck :string[]=[""," "," "," "];
  nisionot: string[] = [];

  arrToCount :string[] =["#1ABC9C", "#3498DB", "#9B59B6", "#E91E63", "#F39C12", "#F1C40F"]
  ind: number = 0;
  indCheck:number=1;


randomArr:string[]=["", "", "", ""]
flgs:Boolean[]=[false,false,false,false,false,false]
win:boolean=false


onWinChange(value: boolean) {
  this.win = value;
}
randArr(){
for (let i = 0; i < this.randomArr.length; i++) {
let r =Math.floor(Math.random()*6)
while(this.flgs[r]==true){
  r =Math.floor(Math.random()*6) 
}
console.log(r); 

if (this.flgs[r]==false) {
  this.flgs[r]=true;
  this.randomArr[i]=this.arrToCount[r];
} 

}
console.log(this.randomArr);
  }

  ngOnInit(){
    this.randArr()
  }
  addChoise(color: string) {
this.arrColor[Math.floor(this.ind/4)][Math.floor(this.ind%4)]=color
this.ind++;
this.currentLine=this.arrColor[Math.floor(this.ind/4)]
  //   console.log(this.arrColor[this.ind - 1].length);

  //   if (this.arrColor[this.ind - 1].length == 4) {
  //     console.log(this.ind);

   

  //   }

    
  //   // for (let i = 0; i < this.arrToCount.length; i++) {
  //   // if(this.arrColor[this.ind-1].includes(color))
  //   // {
  //   //   console.log(color);

  //   this.arrColor[this.ind - 1].push(color);
  //   console.log( this.arrColorCheck[this.indCheck]);
    
  // //  this.arrColorCheck[this.indCheck].push(color);
  //   this.indCheck++;
    
  //   // Check()
  //   // }
  //   console.log(this.arrColor[this.ind - 1]);


  //   // for (let j = 0; j <  this.arrToCount[i].length; j++) {


  //   // }
  //   // if (this.arrToCount[i]==color&&this.ind<4) {
  //   //   this.ind++;

  //   // for (let y = 0; y < 10; y++) {
  //   //  this.nisionot.push(color)

  //   // }


  }
  // 
  // }

  // win(win: boolean){

  // }

}
// }
