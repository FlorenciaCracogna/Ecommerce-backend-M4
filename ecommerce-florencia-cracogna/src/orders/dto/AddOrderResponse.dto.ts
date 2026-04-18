export class AddOrderResponseDto {
  id!: string;

  date!: Date;

  user!: {
    id: string;
  };

  orderDetail!: {
    id: string;
    price: number;
  };
}
