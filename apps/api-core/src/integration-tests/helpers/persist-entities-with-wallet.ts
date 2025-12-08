import {
  Psychologist,
  PsychologistsRepositoryInterface,
  User,
  UsersRepositoryInterface,
  WalletsRepositoryInterface,
  createFakeWallet,
} from '@backend/modules'

type SaveUserWithWalletParams = {
  user: User
  usersRepository: UsersRepositoryInterface
  walletsRepository: WalletsRepositoryInterface
}

type SavePsychologistWithWalletParams = {
  psychologist: Psychologist
  psychologistsRepository: PsychologistsRepositoryInterface
  walletsRepository: WalletsRepositoryInterface
}

export async function saveUserWithWallet({
  user,
  usersRepository,
  walletsRepository,
}: SaveUserWithWalletParams): Promise<void> {
  const wallet = createFakeWallet({ id: user.walletId })

  await walletsRepository.save(wallet)
  await usersRepository.save(user)
}

export async function savePsychologistWithWallet({
  psychologist,
  psychologistsRepository,
  walletsRepository,
}: SavePsychologistWithWalletParams): Promise<void> {
  const wallet = createFakeWallet({ id: psychologist.walletId })

  await walletsRepository.save(wallet)
  await psychologistsRepository.save(psychologist)
}
