// import { Component , OnInit} from '@angular/core';
// import { ApiService } from '../services/api.service';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// @Component({
//   selector: 'app-edit-form',
//   imports: [FormsModule, CommonModule],
//   templateUrl: './edit-form.html',
//   styleUrl: './edit-form.css',
// })
// export class EditForm implements OnInit  {
// formData = {
//     title: '',
//     body: ''
//   };

//   constructor(private api: ApiService) {}

//   ngOnInit() {
//     this.loadData(1); // id = 1 ka data input me load karenge
//   }

//   loadData(id: number) {
//     this.api.getSingleItem(id).subscribe({
//       next: (res: any) => {
//         this.formData.title = res.title;
//         this.formData.body = res.body;
//       },
//       error: (err) => {
//         console.error('Error:', err);
//       }
//     });
//   }
// }
