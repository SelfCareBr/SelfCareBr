import { RouteObject } from 'react-router-dom'

import { ForgotPasswordScreen } from '../pages/forgot-password/forgot-password.screen'
import { SignInScreen } from '../pages/sign-in/sign-in.screen'
import { SignUpScreen } from '../pages/sign-up/sign-up.screen'

export const authRoutes: RouteObject = {
  path: '/',
  children: [
    {
      index: true,
      Component: SignInScreen,
    },
    {
      path: 'recuperar-senha',
      Component: ForgotPasswordScreen,
    },
    {
      path: 'cadastro',
      Component: SignUpScreen,
    },
  ],
}
