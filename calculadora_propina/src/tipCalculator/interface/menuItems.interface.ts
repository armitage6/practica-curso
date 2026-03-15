export interface MenuItems {
  id: number;
  name: string;
  price: number;
}

export interface orderItem extends MenuItems {
  quantity: number;
}
