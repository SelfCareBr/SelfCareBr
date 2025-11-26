import { FieldValidator } from '@frontend/common/validation/protocols'
import {
  CpfValidator,
  RequiredFieldValidator,
  CnpjValidator,
  DateValidator,
  NameValidator,
  FamilyNameValidator,
  NumberValidator,
  MinValidator,
  CpfOrCnpjValidator,
  FileTypeValidator,
  LessThanValidator,
  DateValidatorOptions,
  EqualStringValidator,
  BoletoCodeValidator,
  LegalNameValidator,
  AccessKeyValidator,
  TradingNameValidator,
  EmailValidator,
  PhoneValidator,
  CreditCardExpirationValidator,
  CreditCardNumberValidator,
  CepValidator,
  DescriptionValidator,
  ContainsNumberValidator,
  MinAgeValidator,
} from '@frontend/common/validation/validators'

export class ValidationBuilder {
  private constructor(
    private readonly fieldName: string,
    private readonly validations: FieldValidator[]
  ) {}

  static field(fieldName: string): ValidationBuilder {
    return new ValidationBuilder(fieldName, [])
  }

  required(): ValidationBuilder {
    this.validations.push(new RequiredFieldValidator(this.fieldName))
    return this
  }

  min(min: number): ValidationBuilder {
    this.validations.push(new MinValidator(this.fieldName, min))
    return this
  }

  name(): ValidationBuilder {
    this.validations.push(new NameValidator(this.fieldName))
    return this
  }

  email(): ValidationBuilder {
    this.validations.push(new EmailValidator(this.fieldName))
    return this
  }

  number(): ValidationBuilder {
    this.validations.push(new NumberValidator(this.fieldName))
    return this
  }

  cpf(): ValidationBuilder {
    this.validations.push(new CpfValidator(this.fieldName))
    return this
  }

  cnpj(): ValidationBuilder {
    this.validations.push(new CnpjValidator(this.fieldName))
    return this
  }

  date(options?: DateValidatorOptions): ValidationBuilder {
    this.validations.push(new DateValidator(this.fieldName, options))
    return this
  }

  familyName(): ValidationBuilder {
    this.validations.push(new FamilyNameValidator(this.fieldName))
    return this
  }

  description(): ValidationBuilder {
    this.validations.push(new DescriptionValidator(this.fieldName))
    return this
  }

  cnpjOrCpf(): ValidationBuilder {
    this.validations.push(new CpfOrCnpjValidator(this.fieldName))
    return this
  }

  phone(): ValidationBuilder {
    this.validations.push(new PhoneValidator(this.fieldName))
    return this
  }

  fileType(): ValidationBuilder {
    this.validations.push(new FileTypeValidator(this.fieldName))
    return this
  }

  equalString(fieldToCompareName: string, error: string): ValidationBuilder {
    this.validations.push(new EqualStringValidator(this.fieldName, fieldToCompareName, error))
    return this
  }

  lessThan(fieldToCompareName: string, error: string): ValidationBuilder {
    this.validations.push(new LessThanValidator(this.fieldName, fieldToCompareName, error))
    return this
  }

  boletoCode(): ValidationBuilder {
    this.validations.push(new BoletoCodeValidator(this.fieldName))
    return this
  }

  accessKey(): ValidationBuilder {
    this.validations.push(new AccessKeyValidator(this.fieldName))
    return this
  }

  legalName(): ValidationBuilder {
    this.validations.push(new LegalNameValidator(this.fieldName))
    return this
  }

  tradingName(): ValidationBuilder {
    this.validations.push(new TradingNameValidator(this.fieldName))
    return this
  }

  creditCardNumber(): ValidationBuilder {
    this.validations.push(new CreditCardNumberValidator(this.fieldName))
    return this
  }

  creditCardExpiration(): ValidationBuilder {
    this.validations.push(new CreditCardExpirationValidator(this.fieldName))
    return this
  }

  cep(): ValidationBuilder {
    this.validations.push(new CepValidator(this.fieldName))
    return this
  }

  containsNumber(): ValidationBuilder {
    this.validations.push(new ContainsNumberValidator(this.fieldName))
    return this
  }

  minAge(minAge: number): ValidationBuilder {
    this.validations.push(new MinAgeValidator(this.fieldName, minAge))
    return this
  }

  build(): FieldValidator[] {
    return this.validations
  }
}
