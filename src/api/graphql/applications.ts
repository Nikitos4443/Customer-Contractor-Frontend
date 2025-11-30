export const GET_ORDER_APPLICATIONS = `
  query GetOrderApplications($orderId: Float!) {
    getOrderApplications(orderId: $orderId) {
      id
      order {
        id
      }
      status
      comment
      contractor {
        id
        firstname
        lastname
        email
        username
        rating
      }
    }
  }
`;

export const CREATE_APPLICATION = `
  mutation CreateApplication($data: CreateApplicationInput!) {
    createApplication(data: $data)
  }
`;

export const ACCEPT_APPLICATION = `
  mutation AcceptApplication($data: Float!) {
    acceptApplication(data: $data)
  }
`;