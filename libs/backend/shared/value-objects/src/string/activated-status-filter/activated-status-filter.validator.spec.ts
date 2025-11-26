import { isActivatedStatusFilterValid } from './activated-status-filter.validator'

const VALID_LISTING_FILTER = ['only_activated', 'only_deactivated', 'both']

const INVALID_LISTING_FILTER = ['other']

describe('ActivatedStatusFilter Validator', () => {
  test.each(VALID_LISTING_FILTER)(
    'Deve aceitar uma ActivatedStatusFilter válida',
    function (activatedStatusFilter) {
      expect(isActivatedStatusFilterValid(activatedStatusFilter)).toBeTruthy()
    }
  )

  test.each(INVALID_LISTING_FILTER)(
    'Não deve aceitar uma ActivatedStatusFilter inválida',
    function (activatedStatusFilter) {
      expect(isActivatedStatusFilterValid(activatedStatusFilter)).toBeFalsy()
    }
  )
})
