export const GET_ORDER_APPLICATIONS = `
  query GetOrderApplications($orderId: Float!) {
    getOrderApplications(orderId: $orderId) {
      id
      orderId
      status
      contractorId
      contractorFirstName
      contractorLastName
      contractorEmail
    }
  }
`;

export const CREATE_APPLICATION = `
  mutation CreateApplication($orderId: Float!) {
    createApplication(data: $orderId)
  }
`;

export const ACCEPT_APPLICATION = `
  mutation AcceptApplication($applicationId: Float!) {
    acceptApplication(data: $applicationId)
  }
`;