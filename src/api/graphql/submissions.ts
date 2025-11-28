export const GET_ORDER_SUBMISSIONS = `
  query GetOrderSubmissions($orderId: Float!) {
    getOrderSubmissions(orderId: $orderId) {
      id
      orderId
      status
      content
      contractorId
      contractorFirstName
      contractorLastName
      contractorEmail
    }
  }
`;

export const CREATE_SUBMISSION = `
  mutation CreateSubmission($data: CreateSubmissionInput!) {
    createSubmission(data: $data) {
      id
      fileName
      userId
    }
  }
`;

export const ACCEPT_SUBMISSION = `
  mutation AcceptSubmission($data: AcceptSubmissionInput!) {
    acceptSubmission(data: $data)
  }
`;

export const REJECT_SUBMISSION = `
  mutation RejectSubmission($submissionId: Float!) {
    rejectSubmission(data: $submissionId)
  }
`;