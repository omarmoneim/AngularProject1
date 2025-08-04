import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  imgSrc:any='';


  isClicked(event:any):void{
   let currentSrc=event.target.getAttribute('src');
       console.log(currentSrc)
       if(currentSrc){
              this.imgSrc=currentSrc;
                console.log(this.imgSrc);

               let lightContainer:any=document.querySelector('.light-container');
               lightContainer.classList.remove('d-none')
       }
  }

  isLightClicked(event:MouseEvent):void{
    let lightContainer:any =document.querySelector('.light-container');
    let currentLight=  event.target;
    if(currentLight ==lightContainer){
      lightContainer.classList.add('d-none')

    }
}
}
