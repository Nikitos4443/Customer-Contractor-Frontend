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
          email
        }
      }
      limit
      page
      total
      totalPages
    }
  }
`;

export const GET_NEW_ORDERS = `
  query GetONewOrders($page: Int!) {
    getNewOrders(page: $page) {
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
          email
        }
      }
      limit
      page
      total
      totalPages
    }
  }
`;

export const GET_ORDER_BY_ID = `
  query GetOrderById($id: Float!) {
    getOrderById(orderId: $id) {
      id
      name
      description
      price
      deadline
      createdAt
      status
      category {
        id
        name
      }
      customer {
        id
        firstname
        lastname
        email
        username
      }
    }
  }
`;

export const GET_RECOMMENDED_ORDERS = `
  query GetRecommendedOrders($topN: Float) {
    getRecommendedOrders(topN: $topN) {
      total
      items { 
        id
        name
        price
        status
        deadline
        category {
            id
            name
        }
        customer {
            id
            username
            firstname
            email
        }
      }
    }
  }
`;

export const GET_CATEGORIES = `
  query GetCategories {
    getCategories {
      id
      name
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

export const REJECT_ORDER = `
  mutation RejectOrder($data: Float!) {
    rejectOrder(data: $data)
  }
`;

export const GET_ORDERS_BY_USER = `
  query GetOrdersByUser($page: Int!) {
    getOrdersByUser(page: $page) {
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
          lastname
          email
        }
      }
      total
      totalPages
      page
      limit
    }
  }
`;