import { PropsWithChildren } from 'react'

import { InjectablesLocator } from '@frontend/common/helpers/injectables-locator'
import { InjectablesContext, useInjectable } from '@frontend/common/presentation/context'

import { makeConfirmPsychologistSignInUseCase } from '@/modules/auth/use-cases/confirm-psychologist-signin/confirm-psychologist-signin-use-case.factory'
import { makeConfirmSignInUseCase } from '@/modules/auth/use-cases/confirm-signin/confirm-signin-use-case.factory'
import { makeForgotPasswordConfirmUseCase } from '@/modules/auth/use-cases/forgot-password-confirm/forgot-password-confirm-use-case.factory'
import { makePsychologistForgotPasswordConfirmUseCase } from '@/modules/auth/use-cases/forgot-password-confirm/make-psychologist-forgot-password-confirm-use-case.factory'
import { makeForgotPasswordVerifyUseCase } from '@/modules/auth/use-cases/forgot-password-verify/make-forgot-password-verify-use-case.factory'
import { makePsychologistForgotPasswordVerifyUseCase } from '@/modules/auth/use-cases/forgot-password-verify/make-psychologist-forgot-password-verify-use-case.factory'
import { makeForgotPasswordUseCase } from '@/modules/auth/use-cases/forgot-password/make-forgot-password-use-case'
import { makePsychologistForgotPasswordUseCase } from '@/modules/auth/use-cases/forgot-password/make-psychologist-forgot-password-use-case'
import { makePsychologistSignInUseCase } from '@/modules/auth/use-cases/psychologist-sign-in/psychologist-sign-in-use-case.factory'
import { makeSignInUseCase } from '@/modules/auth/use-cases/sign-in/sign-in-use-case.factory'
import { makeSignUpPsychologistUseCase } from '@/modules/auth/use-cases/signup-psychologist/signup-psychologist-use-case.factory'
import { makeSignUpUserUseCase } from '@/modules/auth/use-cases/signup-user/signup-user-use-case.factory'
import { makeCancelConsultationUseCase } from '@/modules/consultations/use-cases/cancel-consultation/cancel-consultation-use-case.factory'
import { makeCompleteConsultationUseCase } from '@/modules/consultations/use-cases/complete-consultation/complete-consultation-use-case.factory'
import { makeGetConsultationCallLinkUseCase } from '@/modules/consultations/use-cases/get-consultation-call-link/get-consultation-call-link-use-case.factory'
import { makeScheduleConsultationUseCase } from '@/modules/consultations/use-cases/schedule-consultation/schedule-consultation-use-case.factory'
import { makeCreatePsychologistReviewUseCase } from '@/modules/psychologists/use-cases/create-review/create-psychologist-review-use-case.factory'
import { makeListPsychologistsUseCase } from '@/modules/psychologists/use-cases/list-psychologists/list-psychologists-use-case.factory'
import { makeShowPsychologistUseCase } from '@/modules/psychologists/use-cases/show-psychologist/show-psychologist-use-case.factory'
import { makeUpdateAvailabilitiesUseCase } from '@/modules/psychologists/use-cases/update-availabilities/update-availabilities-use-case.factory'
import { makeUpdatePsychologistProfileAvatarUseCase } from '@/modules/psychologists/use-cases/update-psychologist-profile-avatar/update-psychologist-profile-avatar-use-case.factory'
import { makeUpdatePsychologistProfilePasswordUseCase } from '@/modules/psychologists/use-cases/update-psychologist-profile-password/update-psychologist-profile-password-use-case.factory'
import { makeUpdatePsychologistUseCase } from '@/modules/psychologists/use-cases/update-psychologist/update-psychologist-use-case.factory'
// removed unused domains: campaign, category, cities, establishments, plans, users
import { makeCreateUserUseCase } from '@/modules/users/use-cases/create-user/create-user-use-case.factory'
import { makeListUsersUseCase } from '@/modules/users/use-cases/list-users/list-users-use-case.factory'
import { makeRemoveUserUseCase } from '@/modules/users/use-cases/remove-user/remove-user-use-case.factory'
import { makeShowUserUseCase } from '@/modules/users/use-cases/show-user/show-user-use-case.factory'
import { makeUpdateAvatarProfileUseCase } from '@/modules/users/use-cases/update-avatar-profile/update-avatar-profile-use-case.factory'
import { makeUpdateUserProfilePasswordUseCase } from '@/modules/users/use-cases/update-user-profile-password/update-user-profile-password-use-case.factory'
import { makeUpdateUserUseCase } from '@/modules/users/use-cases/update-user/update-user-use-case.factory'
import { makeGetWalletUseCase } from '@/modules/wallets/use-cases/get-wallet/get-wallet-use-case.factory'
import { makeRequestWithdrawUseCase } from '@/modules/wallets/use-cases/request-withdraw/request-withdraw-use-case.factory'
// removed unused domains

import { makeLocalStorageAdapter } from '../../factories/cache/make-local-storage-adapter'

const locator = new InjectablesLocator()

const injectables = {
  accountStorageAdapter: makeLocalStorageAdapter,
  signInUseCase: makeSignInUseCase,
  psychologistSignInUseCase: makePsychologistSignInUseCase,
  confirmSignInUseCase: makeConfirmSignInUseCase,
  confirmPsychologistSignInUseCase: makeConfirmPsychologistSignInUseCase,
  signUpUserUseCase: makeSignUpUserUseCase,
  signUpPsychologistUseCase: makeSignUpPsychologistUseCase,
  forgotPasswordUseCase: makeForgotPasswordUseCase,
  psychologistForgotPasswordUseCase: makePsychologistForgotPasswordUseCase,
  forgotPasswordVerifyUseCase: makeForgotPasswordVerifyUseCase,
  psychologistForgotPasswordVerifyUseCase: makePsychologistForgotPasswordVerifyUseCase,
  forgotPasswordConfirmUseCase: makeForgotPasswordConfirmUseCase,
  psychologistForgotPasswordConfirmUseCase: makePsychologistForgotPasswordConfirmUseCase,
  cancelConsultationUseCase: makeCancelConsultationUseCase,
  scheduleConsultationUseCase: makeScheduleConsultationUseCase,
  getConsultationCallLinkUseCase: makeGetConsultationCallLinkUseCase,
  completeConsultationUseCase: makeCompleteConsultationUseCase,
  listPsychologistsUseCase: makeListPsychologistsUseCase,
  showPsychologistUseCase: makeShowPsychologistUseCase,
  updatePsychologistAvailabilitiesUseCase: makeUpdateAvailabilitiesUseCase,
  createPsychologistReviewUseCase: makeCreatePsychologistReviewUseCase,
  updatePsychologistUseCase: makeUpdatePsychologistUseCase,
  updatePsychologistProfileAvatarUseCase: makeUpdatePsychologistProfileAvatarUseCase,
  updatePsychologistProfilePasswordUseCase: makeUpdatePsychologistProfilePasswordUseCase,
  createUserUseCase: makeCreateUserUseCase,
  updateUserUseCase: makeUpdateUserUseCase,
  removeUserUseCase: makeRemoveUserUseCase,
  showUserUseCase: makeShowUserUseCase,
  listUsersUseCase: makeListUsersUseCase,
  updateAvatarProfileUseCase: makeUpdateAvatarProfileUseCase,
  updateUserProfilePasswordUseCase: makeUpdateUserProfilePasswordUseCase,
  getUserWalletUseCase: () => makeGetWalletUseCase('user'),
  getPsychologistWalletUseCase: () => makeGetWalletUseCase('psychologist'),
  requestUserWithdrawUseCase: () => makeRequestWithdrawUseCase('user'),
  requestPsychologistWithdrawUseCase: () => makeRequestWithdrawUseCase('psychologist'),
} as const

type InjectableKey = keyof typeof injectables

Object.keys(injectables).forEach((key) => {
  locator.register(key, injectables[key as InjectableKey])
})

export function InjectableProvider({ children }: PropsWithChildren) {
  return <InjectablesContext.Provider value={locator}>{children}</InjectablesContext.Provider>
}

export function useInjectableProvider<T extends keyof typeof injectables>(key: T) {
  return useInjectable<ReturnType<(typeof injectables)[T]>>(key)
}
