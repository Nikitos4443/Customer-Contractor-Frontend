export const GET_CURRENT_USER = `
  query GetUser {
    getUser {
      id
      email
      firstname
      lastname
      username
      role
    }
  }
`;

export const FIND_ALL_USERS = `
  query FindAllUsers {
    findAllUsers {
      id
      email
      firstname
      lastname
      username
      role
    }
  }
`;

export const REGISTER_USER = `
  mutation RegisterUser($data: RegisterInput!) {
    registerUser(data: $data) {
      id
      email
      firstname
      lastname
      username
      role
    }
  }
`;

export const LOGIN_USER = `
  mutation LoginUser($data: LoginInput!) {
    loginUser(data: $data) {
      token
    }
  }
`;

export const LOGOUT_USER = `
  mutation LogoutUser {
    logoutUser
  }
`;

export const ADD_SKILLS_TO_USER = `
  mutation AddSkillsToUser($data: AddSkillsInput!) {
    addSkillsToUser(data: $data) {
      id
      email
      firstname
      lastname
      username
      role
      # Примітка: якщо UserModel включає поле skills, його можна додати тут
    }
  }
`;