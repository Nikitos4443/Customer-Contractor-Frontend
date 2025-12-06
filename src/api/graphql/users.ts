export const GET_CURRENT_USER = `
  query GetUser {
    getUser {
      id
      email
      firstname
      lastname
      username
      rating
      role
      isActive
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

export const UPDATE_USER = `
  mutation UpdateUser($data: UpdateUserInput!) {
    updateUser(data: $data) {
      username
      firstname
      lastname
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

export const GET_ALL_SKILLS = `
  query GetAllSkills {
    getAllSkills {
      id
      name
    }
  }
`;

export const GET_SKILLS_BY_USER_ID = `
  query GetSkillsByUserId {
    getSkillsByUserId {
      id
      name
    }
  }
`;

export const SEND_EMAIL_VERIFICATION_CODE = `
  mutation SendEmailVerificationCodeToEmail {
    sendEmailVerificationCodeToEmail
  }
`;

export const SEND_RESET_PASSWORD_LINK = `
  mutation SendResetPasswordLinkToEmail($data: SendResetPasswordEmailInput!) {
    sendResetPasswordLinkToEmail(data: $data)
  }
`;

export const VERIFY_EMAIL = `
  mutation VerifyEmail($data: VerifyCodeInput!) {
    verifyEmail(data: $data)
  }
`;

export const RESET_PASSWORD = `
  mutation VerifyResetPassword($data: VerifyResetPasswordInput!) {
    verifyResetPassword(data: $data)
  }
`;