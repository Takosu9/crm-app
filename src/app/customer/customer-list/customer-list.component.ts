import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.scss']
})
export class CustomerListComponent implements OnInit{
  customers = [
    { id: '0001', name: '田中 太郎', email: 'tanaka@example.com' },
    { id: '0002', name: '佐藤 花子', email: 'sato@example.com' },
    { id: '0003', name: '鈴木 一郎', email: 'suzuki@example.com' },
    { id: '0004', name: '田中 太郎', email: 'tanaka@example.com' },
    { id: '0005', name: '佐藤 花子', email: 'sato@example.com' },
    { id: '0006', name: '鈴木 一郎', email: 'suzuki@example.com' },
    { id: '0007', name: '田中 太郎', email: 'tanaka@example.com' },
    { id: '0008', name: '佐藤 花子', email: 'sato@example.com' },
    { id: '0009', name: '鈴木 一郎', email: 'suzuki@example.com' },
    { id: '0010', name: '田中 太郎', email: 'tanaka@example.com' },
    { id: '0011', name: '佐藤 花子', email: 'sato@example.com' },
    { id: '0012', name: '鈴木 一郎', email: 'suzuki@example.com' },

  ];
  page = 1;
  itemsPerPage = 5;

  //ページ数を計算
  get pageCount(): number {
    return Math.ceil(this.customers.length / this.itemsPerPage);
  }

  


  constructor() {}

  ngOnInit(): void {}

}
