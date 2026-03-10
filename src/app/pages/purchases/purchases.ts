import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface OrderOfSale {
  id: string;
  client: string;
  amount: number;
  observations: string;
}

@Component({
  selector: 'app-purchases',
  imports: [CommonModule],
  templateUrl: './purchases.html',
  styleUrl: './purchases.scss',
})
export class Purchases {
  ordersOfSale: OrderOfSale[] = [
    { id: 'OV-001', client: 'Retail Center', amount: 450, observations: 'Entrega en puerta 2' },
    { id: 'OV-002', client: 'Gobierno Regional', amount: 1200, observations: '' },
    { id: 'OV-003', client: 'MegaCorp SA', amount: 3500, observations: 'Asociada a OC-99' },
    { id: 'OV-004', client: 'Tienda Arequipa', amount: 150, observations: '' },
  ];
}
