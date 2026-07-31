import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  users=[
    {
      id:'1',
      name:'ananya',
      age:21,
      email:'ananya@test.com'
    },
    {
      id:'2',
      name:'anil',
      age:23,
      email:'anila@test.com'
    },
    {
      id:'3',
      name:'peter',
      age:28,
      email:'peter@test.com'
    },
  ]
}
