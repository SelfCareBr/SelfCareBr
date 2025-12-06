const DEFAULT_SELF_CARE_WALLET_ID = '11111111-1111-1111-1111-111111111111'
const DEFAULT_SELF_CARE_FEE_PERCENT = 0.01

export const walletConfig = {
  selfCareWalletId: process.env.SELF_CARE_WALLET_ID ?? DEFAULT_SELF_CARE_WALLET_ID,
  selfCareFeePercent:
    process.env.SELF_CARE_FEE_PERCENT !== undefined
      ? Number(process.env.SELF_CARE_FEE_PERCENT)
      : DEFAULT_SELF_CARE_FEE_PERCENT,
}
