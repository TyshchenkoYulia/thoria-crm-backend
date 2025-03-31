import UserService from '../services/user.service'

class UserController {
  constructor(private userService: UserService) {}
}

export default UserController
