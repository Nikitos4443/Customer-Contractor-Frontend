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

export const RELEASE_MONEY = `
  mutation ReleaseMoney($data: ReleaseInput!) {
    releaseMoney(data: $data)
  }
`;

export const GET_TRANSACTIONS_BY_ORDER = `
  query GetTransactionsByOrder($orderId: Float!) {
    getTransactionsByOrder(orderId: $orderId) {
      id
      type
      createdAt
    }
  }
`;