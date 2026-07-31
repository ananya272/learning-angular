import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  // name:null| string="";
  // constructor(private route:ActivatedRoute){

  // }
  // ngOnInit(){
  //   this.route.params.subscribe((params)=>{
  //     console.log(params);
  //     this.name=params['name'];
  //   })
  // }

  // @Input() user:string='';
  // @Input() city:string='';
  // @Input() user:string='';
  // users=['Anil','Sidhu','Sam','Peter']
  // @Output() getUsers = new EventEmitter();
  // users = ['Ananya', 'Peter', 'John', 'Mary', 'Tony'];

  // // ngOnInit() {
  // //   this.getUsers.emit(this.users);
  // // }
  // loadData(){
  //   this.getUsers.emit(this.users);
  // }
  // @Input() counter:number=0;
  // name="Ananya Tiwari";
  // constructor() {
  //   console.log('User Component Constructor called');
  //   this.name ="sid"
  // }
  // ngOnInit(){
  //   console.log('User Component ngOnInit called');
  //   this.name ="sam"
  // }
  // ngOnDestroy(){
  //   console.log('User Component ngOnDestroy called');
  // }
  // ngOnChanges(){
  //   console.log('User Component ngOnChanges called');
  // }
}
