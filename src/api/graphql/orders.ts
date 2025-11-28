export const GET_ORDERS = `
  query GetOrders($data: GetOrdersInput) {
    getOrders(data: $data) {
      items {
        id
        name
        description
        price
        deadline
        status
        category {
          id
          name
        }
        customer {
          id
          username
          firstname
        }
      }
      limit
      page
      total
      totalPages
    }
  }
`;

export const GET_RECOMMENDED_ORDERS = `
  query GetRecommendedOrders {
    getRecommendedOrders {
      id
      name
      price
      status
      deadline
      category {
        name
      }
    }
  }
`;

export const CREATE_ORDER = `
  mutation CreateOrder($data: CreateOrderInput!) {
    createOrder(data: $data) {
      id
      name
      description
      price
      deadline
      status
    }
  }
`;

export const DELETE_ORDER = `
  mutation DeleteOrder($data: Float!) {
    deleteOrder(data: $data)
  }
`;

export const APPROVE_ORDER = `
  mutation ApproveOrder($data: Float!) {
    approveOrder(data: $data)
  }
`;

export const GENERATE_ORDERS_EMBEDDINGS = `
  mutation GenerateOrdersEmbeddings {
    generateOrdersEmbeddings
  }
`;