import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { User } from '../interfaces/user.ifc';

@Component({
    selector: 'app-user-edit-ftr',
    templateUrl: './user-edit-ftr.component.html',
    styleUrls: ['./user-edit-ftr.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class UserEditFtrComponent implements OnInit {

  @Input() user: User;

  constructor() { }

  ngOnInit(): void {
  }

}
