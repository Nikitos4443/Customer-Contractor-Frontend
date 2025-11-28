export const FREEZE_MONEY = `
  mutation FreezeMoney($data: OrderPaymentInput!) {
    freezeMoney(data: $data) {
      id
      type
      order {
        id
        name
        price
      }
    }
  }
`;

export const REFUND_MONEY = `
  mutation RefundMoney($data: RefundInput!) {
    refundMoney(data: $data)
  }
`;