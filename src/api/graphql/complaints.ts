export const GET_ALL_COMPLAINTS = `
  query GetAllComplaints {
    getAllComplaints {
      id
      text
      status
      createdAt
      complainant {
        id
        username
        email
      }
      order {
        id
        name
      }
    }
  }
`;

export const GET_COMPLAINT_DETAILS = `
  query GetComplaintDetails($id: Float!) {
    getComplaintDetails(id: $id) {
      id
      text
      status
      createdAt
      complainant {
        id
        username
        email
        firstname
        lastname
      }
      order {
        id
        name
        description
        price
        customer {
          id
          username
        }
        messages {
          id
          text
          createdAt
          sender {
            id
            username
          }
        }
      }
    }
  }
`;

export const CREATE_COMPLAINT = `
  mutation CreateComplaint($data: CreateComplaintInput!) {
    createComplaint(data: $data) {
      id
    }
  }
`;

export const RESOLVE_COMPLAINT = `
  mutation ResolveComplaint($id: Int!) {     
    resolveComplaint(id: $id)
  }
`;