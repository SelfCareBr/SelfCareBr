interface Resources {
  en: {
    flows: {
      auth: {
        'account-recover': {
          'account-recover-options': {
            title: 'Recover Password'
            subtitle: 'To recover your password, choose where you want to receive the recovery code.'
            'sms-button': 'Receive code by SMS'
            'email-button': 'Receive code by Email'
          }
          'confirm-account-recover': {
            title: 'Recover Password'
            subtitle: 'Enter the code sent to your email'
            placeholder: 'Enter code'
            'submit-button': 'Confirm Code'
            'resend-button': 'Resend Code'
          }
          'new-password': {
            title: 'Recover Password'
            subtitle: 'Create a new access password'
            placeholder: 'Password'
            'submit-button': 'Create new password'
            'confirm-password-subtitle': 'Confirm your password'
          }
        }
        'sign-in': {
          'sign-in-options': {
            'login-button': 'Login using phone number'
            'no-account-button': "I don't have an account yet"
            'third-party-sign-up-bs': {
              title: 'Account not found'
              message: 'Your {{provider}} account is not registered on our app yet.\nWould you like registering now ?'
              'no-thanks': 'No, thanks'
            }
          }
          phone: {
            title: 'Login'
            subtitle: 'Tell us your phone number'
            placeholder: 'Enter phone number'
            'submit-button': 'Next'
          }
          password: {
            title: 'Login'
            subtitle: 'Tell us your password'
            placeholder: 'Enter password'
            'forgot-password-button': 'Forgot my password'
            'submit-button': 'Login'
          }
        }
        'sign-up': {
          'sign-up-options': {
            'sign-up-apple': 'Sign up with Apple'
            'sign-up-google': 'Sign up with Google'
            'sign-up-phone': 'Sign up with phone number'
          }
          name: {
            subtitle: 'How would you like to be called? (Example: John Doe)'
            placeholder: 'First Name and Last Name'
            'submit-button': 'Next'
          }
          birthday: {
            subtitle: 'Tell us your birthday'
            'select-non-future-date': 'Please select a date that is not in the future'
            placeholder: 'Birthday'
            'submit-button': 'Next'
          }
          phone: {
            subtitle: 'Tell us your phone number'
            placeholder: 'Enter phone number'
            'submit-button': 'Next'
          }
          city: {
            subtitle: 'Select your city below'
            placeholder: 'Select City'
            'submit-button': 'Next'
          }
          password: {
            subtitle: 'Create an access password'
            placeholder: 'Password'
            'submit-button': 'Next'
            'confirm-password-subtitle': 'Confirm your password'
          }
          'confirm-phone': {
            subtitle: 'Enter the code sent to your phone'
            placeholder: 'Enter code'
            'submit-button': 'Confirm Code'
          }
          finish: {
            title: 'Welcome to Self Care!'
            subtitle: 'Subscribe to the app to enjoy all of our benefits'
            'later-button': "I'll subscribe later"
          }
          terms: {
            subtitle: 'Read and accept our terms of use'
            'submit-button': 'Sign up'
            'agree-to-term-prefix': 'I agree to the'
            'agree-to-term-suffix': 'Terms of Use'
            'success-message': 'Registration successful'
            'token-expired-bs': {
              title: "Time's up"
              message: "The sign-up process took longer than expected, and you'll need to restart."
              restart: 'Restart'
            }
          }
        }
      }
      establishments: {
        'discover-items': {
          'discover-items-input': 'Search'
          categories: 'Categories'
          cancel: 'Cancel'
          'empty-list': {
            title: 'No itens found'
            message: "Any items were found for the search term: '{{searchTerm}}'"
            button: 'Clear search'
          }
          'empty-search': {
            title: 'Start your search'
            message: 'Type a keyword above to explore available items.'
          }
          'list-categories-error': 'Listing categories failed'
          'list-establishments-error': 'Listing establishments failed'
          'discover-items-error': 'Searching items failed'
        }
        establishment: {
          coupons: 'Coupons'
          rules: 'Rules'
          'need-to-subscribe': 'To use the coupons you need to be subscribed to Self Care'
          'all-coupons-within-month-benefit': 'This establishment offers the benefit of using all its coupons within the month.'
          'use-coupon': 'Use Coupon'
          'not-a-subscriber-yet': "You're not a Self Care subscriber yet. Subscribe now and enjoy our coupons"
          'confirm-use-coupon': "Are you sure you want to use the coupon '{{couponName}}' at the establishment '{{establishmentName}}' ?"
          'use-only-at-establishment': "Only use the coupon once you're at the establishment."
          'drag-to-use-coupon': 'Drag to use the coupon'
          'both-service-mode': 'In Person, Online'
          'unavailable-coupons-for-this-month': "You don't have any available coupons for this establishment this month."
          'unlock-coupons-now': 'Want to unlock more coupons now?'
          'change-subscription': 'change your subscription'
          'show-establishment-error': 'Failed to get establishment data'
          'table-column-day': 'Day'
          'table-column-night': 'Night'
          'coupon-issued': 'Coupon Issued'
        }
        'establishments-list': {
          'list-establishments-error': 'Listing establishments failed'
          'empty-list': {
            title: 'No itens found'
            message: "Any items were found for the search term: '{{searchTerm}}'"
            button: 'Clear search'
          }
        }
      }
      home: {
        index: {
          'sign-in-button': 'Sign In'
        }
        'quick-actions': {
          subscribe: 'Subscribe to Self Care'
          'sign-up': 'Sign up for the app'
          'how-app-works': 'How the app works?'
          'visit-link': 'Do you want to visit the link?'
        }
        'select-city-bs': {
          title: 'Select City'
          'select-city-to-get-started': 'To get started, select the city below where you want to use the app'
          'list-cities-error': 'Listing cities failed'
        }
        'overview-sections-action': 'See All'
        'show-establishments-error': 'Show establishments overview failed'
      }
      onboarding: {
        'slide-0': 'Choose one of the establishments in our app!'
        'slide-1': 'Discover new experiences'
        'slide-2': 'Show the coupon and enjoy the benefits'
        'go-to-app': 'Go to app'
        'go-back-to-app': 'Go back to app'
      }
      profile: {
        history: {
          'used-coupons-list': {
            title: 'History'
            'list-error': 'Listing used coupons failed'
            'list-empty': {
              title: 'No coupons found'
              message: 'The coupons you’ve used will appear here'
            }
          }
          'used-coupon': {
            title: 'Coupon Used'
          }
        }
        menu: {
          'my-info': 'My Info'
          'my-subscriptions': 'My Subscriptions'
          history: 'History'
          help: 'Help'
          others: 'Others'
          'sign-out': 'Sign Out'
          'delete-account': 'Delete Account'
          'signout-bs': {
            'message-1': 'Are you sure you want to sign out?'
            'message-2': "You'll be able to sign in again and keep using Self Care services any time."
            'drag-action': 'Drag to sign out'
          }
          'delete-account-bs': {
            'message-1': 'Are you sure you want to delete your account? This is an irreversible action.'
            'message-2': "After deleting your account you won't be able to use Self Care services anymore."
            'drag-action': 'Drag to delete your account'
            'successfully-delete': 'Account successfully deleted'
          }
          'help-section': {
            title: 'Help'
            'help-1': 'How to use a coupon'
            'help-1-content': 'Choose the establishment in the app and check the available benefit.  \nThen, tap **Use Coupon** and show it at the location (or follow the instructions if it’s online).  \nEven if the establishment doesn’t validate it, the coupon will be **automatically marked as used after 4 hours.**'
            'help-2': 'Types of coupons'
            'help-2-content': 'There are two types of coupons:  \n• **In-person:** show the app at the location.  \n• **Online:** used digitally, depending on the type of establishment.  \n\nEach establishment defines **its own usage rules.**'
            'help-3': 'Coupon rules'
            'help-3-content': 'During your subscription period, you can use **1 coupon per establishment.**  \nIf the place accepts **multiple coupons**, you can use **each registered coupon once** for that establishment.  \nWhen your subscription renews, all coupons become available again.'
            'help-4': 'Login and registration'
            'help-4-content': 'Your login is done **via phone number.**  \nEmail is optional — it’s only used for access recovery and app communication.'
            'help-5': 'How to subscribe'
            'help-5-content': 'After creating your account, go to **Subscription.**  \nChoose your plan and complete the payment using **card, Apple Pay, or Google Pay.**'
            'help-6': 'Changing plans'
            'help-6-content': 'You can change your plan anytime:  \n• **Change at renewal:** keeps the current plan until the end of the billing cycle, then switches automatically.  \n• **Change now:** pay the new amount and the plan updates immediately.'
            'help-7': 'Cancellation'
            'help-7-content': 'To cancel, go to the **cancellation page** and fill out the form.  \nYour plan will remain active until the end of the already-paid period.'
            'help-8': 'About your subscription'
            'help-8-content': 'The subscription is **automatically renewed.**  \nIf you wish to stop renewal, just tap **Cancel.**  \nEven after canceling, your plan stays active until the end of the contracted period.'
            'help-9': 'Use in other cities and countries'
            'help-9-content': 'Self Care is **international**, so you can use coupons in any available country in the app.  \nThe **subscription is national**, but you can have **multiple subscriptions** — for example, one in Brazil and another for use during travel.'
            'help-10': 'Coupon validity'
            'help-10-content': 'Coupons remain available as long as your subscription is active.  \nWhen renewed, they are all released again.  \nIf the plan expires, coupons are locked until renewal.'
            'help-11': 'Issues using a coupon'
            'help-11-content': 'If a coupon doesn’t work, check:  \n• If it has already been used.  \n• If the benefit is still available.  \n• If the establishment is really part of Self Care.  \n• If the problem persists, contact support.'
            'help-12': 'Usage history'
            'help-12-content': 'Used coupons are **automatically marked** in the app.  \nYou can check when and where each benefit was used.'
            'help-13': 'Payment and billing failure'
            'help-13-content': 'If payment fails, your subscription will be **inactive** until resolved.  \nYou can update your payment information in the **Subscription** section.'
            'help-14': 'Restore subscription'
            'help-14-content': 'Changed your phone or reinstalled the app?  \nJust log in with the same phone number — your subscription will be automatically recognized.'
            'help-15': 'How to join Self Care'
            'help-15-content': 'Want to register your establishment?  \nContact our team at **selfcare@gmail.com.**'
            'help-16': 'Support'
            'help-16-content': 'Questions or issues?  \nSend us a message through the app or email **selfcare@gmail.com.**  \nOur team will get back to you as soon as possible.'
          }
        }
        'my-subscriptions': {
          'my-subscriptions-list': {
            title: 'Choose Subscription'
          }
        }
        'my-info': {
          title: 'My Info'
          name: 'Name'
          birthday: 'Birthday'
          cellphone: 'Phone'
          password: 'Password'
          'my-info-name-bs': {
            title: 'First Name and Last Name'
            subtitle: 'Update your name'
            placeholder: 'Enter your name'
            button: 'Change Name'
            message: {
              success: 'Name updated successfully!'
            }
          }
          'my-info-birthday-bs': {
            title: 'Birthday'
            subtitle: 'Update your birthday'
            'select-non-future-date': 'Please select a date that is not in the future'
            placeholder: 'Enter your birthday'
            button: 'Change Birthday'
            message: {
              success: 'Birthday updated successfully!'
            }
            validation: {
              warning: 'Birthday must be in the past'
            }
          }
          'my-info-phone-bs': {
            title: 'Phone'
            subtitle: 'Update your phone number confirming the code received via SMS'
            placeholder: 'Enter your phone number'
            button: 'Change Phone'
            'phone-updated': 'Phone updated successfully!'
            'confirm-phone': 'Confirm Phone'
          }
          'my-info-email-bs': {
            title: 'Email'
            subtitle: 'Update your email confirming the code received sent to your inbox'
            placeholder: 'Enter your email'
            button: 'Change Email'
            'email-updated': 'Email updated successfully!'
            'confirm-email': 'Confirm Email'
          }
          'my-info-password-bs': {
            title: 'Password'
            subtitle: 'Update your password'
            placeholder: 'Enter your new password'
            button: 'Change Password'
            'confirm-sms-received': 'Confirm the code received in your SMS'
            'confirm-password-change': 'Confirm Password Change'
            'password-updated': 'Password updated successfully!'
            validation: {
              min: 'Password must have at least 8 characters'
            }
            'confirm-password-subtitle': 'Confirm your password'
          }
        }
      }
      subscription: {
        'payment-method': {
          title: 'Payment Method'
          'choose-payment-method': 'Choose your payment method'
          'pay-with-apple': 'Pay with Apple'
          'pay-with-google': 'Pay with Google'
          'pay-with-credit-card': 'Pay with Credit Card'
        }
        'pay-with-credit-card': {
          title: 'Credit Card Payment'
          'card-holder-name': 'Card Holder Name'
          expiration: 'Expiration'
          'card-details': 'Card Details'
          'card-number': 'Card Number'
          'zip-code': 'Zip Code'
          'change-subscription-bs-title': 'Change Subscription'
        }
        'new-subscription': {
          title: 'Subscribe to Self Care'
          subtitle: 'Choose the subscription that makes most sense for you!'
          continue: 'Continue'
          'have-discount-code': 'I have a discount code'
          'friend-invited': 'A friend invited me'
          'subscription-only-for-country': 'The subscription is only valid for the selected country'
          'select-subscription-country-bs-title': 'Select Country'
          'confirm-subscription-error-title': 'Confirming subscription failed'
          'confirm-subscription-error-message': 'Your payment went through, but we couldn’t process it.\nPlease wait a moment until our service is back to normal, or if you prefer, contact support.'
          subscribe: 'Subscribe'
        }
        'edit-subscription-options': {
          title: 'Edit Subscription'
          subtitle: 'Choose the subscription that makes most sense for you!'
          continue: 'Continue'
          'cancel-subscription': 'Cancel Subscription'
          'cancel-subscription-bs': {
            title: 'Cancel Subscription'
            'text-1': "Are you sure you wan't to cancel your subscription ?"
            'text-2': 'You can keep enjoying your subscription benefits until {{expiration}}.'
            'text-3': "You can subscribe back to Self Care anytime you wan't."
            'drag-to-cancel': 'Drag to cancel subscription'
          }
          'subscription-canceled-message': 'Subscription canceled successfully'
        }
        'confirm-edit-subscription': {
          title: 'Edit Subscription'
          subtitle: 'Choose when you want your subscription to change'
          'edit-now': {
            title: 'I want the new subscription now'
            text: 'You will lose the benefits of the current plan, but you can enjoy the benefits of the new subscription sooner.'
          }
          'edit-on-renew': {
            title: 'I want the new subscription when my current subscription renews'
            text: 'Wait until your current subscription renews and keep enjoying all the benefits until the date {{renewDate}}\nAt renewal, your plan will automatically change to the new one.'
          }
          'confirm-button': 'Confirm Subscription Edit'
          'confirm-edit-message': 'Subscription edited successfully'
        }
        'subscription-finished': {
          'thanks-for-subscribing': 'Thanks for Subscribing!'
          message: 'Now you have exclusive coupons to enjoy amazing experiences. Get ready to create unforgettable moments!'
          'back-to-home': 'Back to home'
        }
        'my-subscription-detail': {
          title: 'Cancel Subscription'
          'subscription-type': 'Subscription {{type}}'
          'text-1': "Are you sure you wan't to cancel your subscription ?"
          'text-2': 'Renew'
          'text-3': "You can subscribe back to Self Care anytime you wan't."
          'drag-to-cancel': 'Drag to cancel subscription'
          'coupons-usage': {
            '1': 'Coupons can be used again every every month'
            '3': 'Coupons can be used again every every 3 months'
            '6': 'Coupons can be used again every every 6 months'
            monthly: 'Coupons can be used again every every month'
            quarterly: 'Coupons can be used again every every 3 months'
            semiannually: 'Coupons can be used again every every 6 months'
          }
        }
      }
    }
    modules: {
      establishments: {
        components: {
          'multiple-coupons-allowed-badge': 'Allow Multiple Coupons'
        }
        constants: {
          'discover-items-group': {
            popular: 'Popular'
            categories: 'Categories'
            restaurants: 'Restaurants'
            hotels: 'Hotels'
            experiences: 'Experiences'
          }
          'establishments-section': {
            whatsNew: "What's new"
            mostVisited: 'Most Visited'
            nearMe: 'Near Me'
            favorites: 'Favorites'
          }
          'establishments-type': {
            restaurants: 'Restaurants'
            hotels: 'Hotels'
            experiences: 'Experiences'
          }
          'service-mode': {
            'in-person': 'In Person'
            online: 'Online'
            both: 'Both'
          }
        }
      }
      subscriptions: {
        components: {
          'subscriptions-options': {
            'renew-interval': {
              '1': 'Monthly'
              '3': 'Quarterly'
              '6': 'Semiannual'
              monthly: 'Monthly'
              quarterly: 'Quarterly'
              semiannually: 'Semiannual'
            }
            'renew-interval-tip': {
              '1': 'Redeem app coupons monthly'
              '3': 'Redeem app coupons every 3 months'
              '6': 'Redeem app coupons every 6 months'
              monthly: 'Redeem app coupons monthly'
              quarterly: 'Redeem app coupons every 3 months'
              semiannually: 'Redeem app coupons every 6 months'
            }
            'list-subscriptions-error': 'Failed to list subscriptions options'
          }
        }
      }
      users: {
        components: {
          'user-used-coupon-screen': {
            title: 'Coupon Used'
            establishment: 'Establishment'
            coupon: 'Coupon'
            'expires-in': 'Expires in'
            'coupon-code': 'Coupon Code'
            'date-and-time': 'Date and Time'
            'show-coupon-to-someone': 'Show this coupon to someone at the establishment and claim your benefit.'
            'show-coupon-error': 'Failed to get coupon data'
          }
          'user-used-coupon-status-text': {
            'coupon-pending-confirmation': 'Waiting for establishment confirmation'
            'coupon-expired': 'Coupon expired'
            'coupon-already-used': 'Coupon already used'
          }
        }
      }
    }
    common: {
      register: 'Register'
      renewal: 'Renewal'
      address: 'Address'
      phone: 'Phone'
      search: 'Search'
      'sign-up': 'Sign Up'
      'try-again': 'Try Again'
      'click-to-try-again': 'Click on the button to try again or come back later'
      'copied-to-clipboard': 'Copied to clipboard'
      'subscribe-to-selfcare': 'Subscribe To Self Care'
      confirm: 'Confirm'
      'confirm-email-received': 'Confirm the code received in your email'
      'confirm-sms-received': 'Confirm the code received in your SMS'
      'resend-code': 'Resend Code'
      'subscription-interval': {
        '1': 'Monthly'
        '3': 'Quarterly'
        '6': 'Semiannual'
        monthly: 'Monthly'
        quarterly: 'Quarterly'
        semiannually: 'Semiannual'
      }
      'subscription-detail': {
        '1': 'Monthly subscription'
        '3': 'Quarterly subscription'
        '6': 'Semiannual subscription'
        monthly: 'Monthly subscription'
        quarterly: 'Quarterly subscription'
        semiannually: 'Semiannual subscription'
      }
    }
    errors: {
      'required-field': 'Field required'
      'min-characters': 'Min {{min}} characters'
      'invalid-phone': 'Phone invalid'
      'invalid-password': 'Add at least one number'
      'invalid-name': 'Invalid name'
      'passwords-do-not-match': 'Passwords do not match'
      'invalid-family-name': 'Please enter a last name'
      'min-age': 'You must be at least {{min}} years old'
      'credit-card-number-invalid': 'Credit card number is invalid'
      'credit-card-expiration-invalid': 'Expiration invalid'
      'play-services-not-available': 'Service not available or outdated'
      'unexpected-error': 'Unexpected error'
      'missing-authentication-data': 'Some authentication data are missing'
      'cep-number-invalid': 'CEP invalid'
      'update-avatar': 'Error updating avatar, permission not granted'
    }
  }
  pt: {
    flows: {
      auth: {
        'account-recover': {
          'account-recover-options': {
            title: 'Recuperar Senha'
            subtitle: 'Para recuperar sua senha escolha onde quer receber o código de recuperação'
            'sms-button': 'Receber código por SMS'
            'email-button': 'Receber código por E-mail'
          }
          'confirm-account-recover': {
            title: 'Recuperar Senha'
            subtitle: 'Digite o código enviado para seu email'
            placeholder: 'Digite o código'
            'submit-button': 'Confirmar Código'
            'resend-button': 'Reenviar Código'
          }
          'new-password': {
            title: 'Recuperar Senha'
            subtitle: 'Crie uma nova senha de acesso'
            placeholder: 'Senha'
            'submit-button': 'Criar nova senha'
            'confirm-password-subtitle': 'Confirme sua senha'
          }
        }
        'sign-in': {
          'sign-in-options': {
            'login-button': 'Entrar com telefone'
            'no-account-button': 'Ainda não tenho uma conta'
            'third-party-sign-up-bs': {
              title: 'Conta não encontrada'
              message: 'Sua conta {{provider}} ainda não foi cadastrada no nosso app.\nGostaria de cadastrar agora ?'
              'no-thanks': 'Não, obrigado'
            }
          }
          phone: {
            title: 'Login'
            subtitle: 'Nos diga seu número de telefone'
            placeholder: 'Insira o Telefone'
            'submit-button': 'Próximo'
          }
          password: {
            title: 'Login'
            subtitle: 'Nos diga sua senha'
            placeholder: 'Insira a senha'
            'forgot-password-button': 'Esqueci minha senha'
            'submit-button': 'Entrar'
          }
        }
        'sign-up': {
          'sign-up-options': {
            'sign-up-apple': 'Cadastre-se com Apple'
            'sign-up-google': 'Cadastre-se com Google'
            'sign-up-phone': 'Cadastre-se com seu telefone'
          }
          name: {
            subtitle: 'Como você gostaria de ser chamado? (Exemplo: João da Silva)'
            placeholder: 'Nome e Sobrenome'
            'submit-button': 'Próximo'
          }
          birthday: {
            subtitle: 'Nos diga sua data de nascimento'
            'select-non-future-date': 'Selecione uma data que não esteja no futuro'
            placeholder: 'Data de Nascimento'
            'submit-button': 'Próximo'
          }
          phone: {
            subtitle: 'Nos diga seu número de telefone'
            placeholder: 'Insira o Telefone'
            'submit-button': 'Próximo'
          }
          city: {
            subtitle: 'Selecione sua cidade abaixo'
            placeholder: 'Selecionar Cidade'
            'submit-button': 'Próximo'
          }
          password: {
            subtitle: 'Crie uma senha de acesso'
            placeholder: 'Senha'
            'submit-button': 'Próximo'
            'confirm-password-subtitle': 'Confirme sua senha'
          }
          'confirm-phone': {
            subtitle: 'Confirme o código recebido no seu SMS'
            placeholder: 'Insira o código'
            'submit-button': 'Confirmar Código'
          }
          finish: {
            title: 'Seja bem vindo ao Self Care!'
            subtitle: 'Para aproveitar todos os nossos benefícios, basta realizar sua assinatura!'
            'later-button': 'Quero assinar mais tarde'
          }
          terms: {
            subtitle: 'Leia e aceite nossos termos de uso'
            'agree-to-term-prefix': 'Concordo com os'
            'agree-to-term-suffix': 'Termos de uso'
            'submit-button': 'Cadastre-se'
            'success-message': 'Cadastro realizado com sucesso'
            'token-expired-bs': {
              title: 'Tempo Esgotado'
              message: 'O processo de cadastro demorou mais que o esperado e será necessário reiniciar.'
              restart: 'Reiniciar'
            }
          }
        }
      }
      establishments: {
        'discover-items': {
          'discover-items-input': 'Pesquisar'
          categories: 'Categorias'
          cancel: 'Cancelar'
          'empty-list': {
            title: 'Nenhum item encontrado'
            message: "Nenhum item foi encontrado para o termo: '{{searchTerm}}'"
            button: 'Limpar busca'
          }
          'empty-search': {
            title: 'Comece a pesquisar'
            message: 'Digite uma palavra-chave acima para ver os resultados.'
          }
          'list-categories-error': 'Falha ao listar categorias'
          'list-establishments-error': 'Falha ao listar estabelecimentos'
          'discover-items-error': 'Falha ao pesquisar itens'
        }
        establishment: {
          coupons: 'Cupons'
          rules: 'Regras'
          'need-to-subscribe': 'Para utilizar os cupons você precisa ser assinante do Self Care'
          'all-coupons-within-month-benefit': 'Este estabelecimento oferece o benefício de usar todos os seus cupons dentro do mês.'
          'use-coupon': 'Utilizar Cupom'
          'not-a-subscriber-yet': 'Você ainda não é um assinante do Self Care. Assine agora e aproveite nossos cupons'
          'confirm-use-coupon': "Tem certeza que deseja utilizar o cupom '{{couponName}}' no estabelecimento '{{establishmentName}}' ?"
          'use-only-at-establishment': 'Apenas utilize o cupom quando já estiver no estabelecimento.'
          'drag-to-use-coupon': 'Arraste para utilizar o cupom'
          'both-service-mode': 'Presencial, Online'
          'unavailable-coupons-for-this-month': 'Você não tem mais cupons disponíveis para este estabelecimento este mês.'
          'unlock-coupons-now': 'Quer liberar mais cupons agora ?'
          'change-subscription': 'altere sua assinatura'
          'show-establishment-error': 'Falha ao buscar dados do estabelecimento'
          'table-column-day': 'Dia'
          'table-column-night': 'Noite'
          'coupon-issued': 'Cupom emitido'
        }
        'establishments-list': {
          'list-establishments-error': 'Falha ao listar estabelecimentos'
          'empty-list': {
            title: 'Nenhum item encontrado'
            message: "Nenhum item foi encontrado para o termo: '{{searchTerm}}'"
            button: 'Limpar busca'
          }
        }
      }
      home: {
        index: {
          'sign-in-button': 'Entrar'
        }
        'quick-actions': {
          subscribe: 'Assine o Self Care'
          'sign-up': 'Cadastre-se no app'
          'how-app-works': 'Como o app funciona?'
          'visit-link': 'Deseja prosseguir com o link?'
        }
        'select-city-bs': {
          title: 'Selecionar Cidade'
          'select-city-to-get-started': 'Para começar, selecione abaixo a cidade onde deseja utilizar o app'
          'list-cities-error': 'Falha ao listar cidades'
        }
        'overview-sections-action': 'Ver Todos'
        'show-establishments-error': 'Falha ao buscar estabelecimentos'
      }
      onboarding: {
        'slide-0': 'Escolha um dos estabelecimentos no nosso app!'
        'slide-1': 'Descubra novas experiências'
        'slide-2': 'Mostre o cupom e aproveite as vantagens'
        'go-to-app': 'Entrar no app'
        'go-back-to-app': 'Voltar para o app'
      }
      profile: {
        history: {
          'used-coupons-list': {
            title: 'Histórico'
            'list-error': 'Erro ao listar cupons'
            'list-empty': {
              title: 'Nenhum cupom encontrado'
              message: 'Os cupons utilizados serão exibidos aqui'
            }
          }
          'used-coupon': {
            title: 'Cupom Utilizado'
          }
        }
        menu: {
          'my-info': 'Minhas Infos'
          'my-subscriptions': 'Minhas assinaturas'
          history: 'Histórico'
          help: 'Ajuda'
          others: 'Outros'
          'sign-out': 'Sair'
          'delete-account': 'Deletar Conta'
          'signout-bs': {
            'message-1': 'Tem certeza que deseja sair?'
            'message-2': 'Você poderá se conectar novamente e continuar utilizando os serviços do Self Care a qualquer momento.'
            'drag-action': 'Arraste para Sair'
          }
          'delete-account-bs': {
            'message-1': 'Tem certeza que deseja deletar sua conta? Essa é uma ação irreversível.'
            'message-2': 'Ao deletar sua conta você não poderá continuar utilizando os serviços do Self Care.'
            'drag-action': 'Arraste para deletar sua conta'
            'successfully-delete': 'Conta deletada com sucesso'
          }
          'help-section': {
            title: 'Ajuda'
            'help-1': 'Como usar um cupom'
            'help-1-content': 'Escolha o estabelecimento no app e veja o benefício.  \nDepois, toque em **Usar Cupom** e apresente no local (ou siga as instruções, se for online).  \nMesmo que o local não valide, o cupom será **marcado como utilizado automaticamente após 4 horas.**'
            'help-2': 'Tipos de cupons'
            'help-2-content': 'Existem dois tipos de cupons:  \n• **Presenciais:** você mostra o app no local.  \n• **Não presenciais:** usados online, conforme o tipo de estabelecimento.  \n\nCada estabelecimento define **suas próprias regras de uso.**'
            'help-3': 'Regras dos cupons'
            'help-3-content': 'Durante o período da assinatura, você pode usar **1 cupom de cada estabelecimento.**  \nSe o local aceitar **múltiplos cupons**, é possível usar **uma vez cada cupom cadastrado** naquele estabelecimento.  \nAo renovar sua assinatura, todos os cupons voltam a ficar disponíveis.'
            'help-4': 'Login e cadastro'
            'help-4-content': 'Seu login é feito **pelo número de telefone.**  \nO e-mail é opcional — serve apenas para recuperação de acesso e comunicações do app.'
            'help-5': 'Como fazer a assinatura'
            'help-5-content': 'Depois de criar sua conta, vá até **Assinatura.**  \nEscolha o plano e finalize com **cartão, Apple Pay ou Google Pay.**'
            'help-6': 'Troca de plano'
            'help-6-content': 'Você pode trocar de plano quando quiser:  \n• **Trocar na renovação:** continua com o atual até o fim e muda automaticamente no próximo ciclo.  \n• **Trocar agora:** paga o novo valor e o plano é atualizado imediatamente.'
            'help-7': 'Cancelamento'
            'help-7-content': 'Para cancelar, acesse a **página de cancelamento** e preencha o formulário.  \nSeu plano continuará ativo até o fim do período já pago.'
            'help-8': 'Sobre a assinatura'
            'help-8-content': 'A assinatura é **renovada automaticamente.**  \nSe quiser parar a renovação, basta clicar em **Cancelar.**  \nMesmo após cancelar, o plano continua ativo até o fim do período contratado.'
            'help-9': 'Uso em outras cidades e países'
            'help-9-content': 'O Self Care é **internacional**, e você pode usar cupons em qualquer país disponível no app.  \nA **assinatura é nacional**, mas você pode ter **múltiplas assinaturas** — por exemplo, uma no Brasil e outra para usar durante uma viagem.'
            'help-10': 'Validade dos cupons'
            'help-10-content': 'Os cupons ficam disponíveis enquanto sua assinatura estiver ativa.  \nAo renovar, todos são liberados novamente.  \nSe o plano expirar, os cupons ficam bloqueados até a renovação.'
            'help-11': 'Problemas para usar um cupom'
            'help-11-content': 'Se o cupom não funcionar, verifique:  \n• Se já foi usado antes.  \n• Se o benefício ainda está disponível.  \n• Se o estabelecimento realmente participa do Self Care.  \n• Se o erro continuar, entre em contato com o suporte.'
            'help-12': 'Histórico de uso'
            'help-12-content': 'Os cupons utilizados ficam **marcados automaticamente** no app.  \nVocê pode ver quando e onde usou cada benefício.'
            'help-13': 'Pagamento e falha de cobrança'
            'help-13-content': 'Se o pagamento falhar, sua assinatura ficará **inativa** até ser regularizada.  \nVocê pode atualizar os dados de pagamento na área de **Assinatura.**'
            'help-14': 'Restaurar assinatura'
            'help-14-content': 'Trocou de celular ou reinstalou o app?  \nÉ só fazer login com o mesmo número de telefone — sua assinatura será reconhecida automaticamente.'
            'help-15': 'Como fazer parte do Self Care'
            'help-15-content': 'Quer cadastrar seu estabelecimento?  \nEntre em contato com nossa equipe pelo e-mail **selfcare@gmail.com.**'
            'help-16': 'Suporte'
            'help-16-content': 'Dúvidas ou problemas?  \nEnvie uma mensagem pelo app ou e-mail **selfcare@gmail.com.**  \nNossa equipe responderá o mais rápido possível.'
          }
        }
        'my-subscriptions': {
          'my-subscriptions-list': {
            title: 'Escolha sua Assinatura'
          }
        }
        'my-info': {
          title: 'Minhas Infos'
          name: 'Nome'
          birthday: 'Data de Nascimento'
          cellphone: 'Celular'
          password: 'Senha'
          'my-info-name-bs': {
            title: 'Nome e Sobrenome'
            subtitle: 'Atualize seu nome'
            placeholder: 'Digite seu nome'
            button: 'Alterar Nome'
            message: {
              success: 'Nome atualizado com sucesso!'
            }
          }
          'my-info-birthday-bs': {
            title: 'Data de Nascimento'
            subtitle: 'Atualize sua data de nascimento'
            'select-non-future-date': 'Selecione uma data que não esteja no futuro'
            placeholder: 'Digite sua data de nascimento'
            button: 'Alterar Data de Nascimento'
            message: {
              success: 'Data de nascimento atualizada com sucesso!'
            }
            validation: {
              warning: 'Data de nascimento deve ser anterior a data atual'
            }
          }
          'my-info-phone-bs': {
            title: 'Telefone'
            subtitle: 'Atualize seu telefone confirmando o código recebido no SMS'
            placeholder: 'Digite seu número de celular'
            button: 'Alterar Telefone'
            'phone-updated': 'Telefone atualizado com sucesso!'
            'confirm-phone': 'Confirme o Telefone'
          }
          'my-info-email-bs': {
            title: 'Email'
            subtitle: 'Atualize seu email confirmando o código recebido na sua caixa de entrada'
            placeholder: 'Digite seu email'
            button: 'Alterar Email'
            'email-updated': 'Email atualizado com sucesso!'
            'confirm-email': 'Confirme o Email'
          }
          'my-info-password-bs': {
            title: 'Senha'
            subtitle: 'Atualize sua senha'
            placeholder: 'Digite sua nova senha'
            button: 'Alterar Senha'
            'confirm-sms-received': 'Confirme o código recebido no seu SMS'
            'confirm-password-change': 'Confirmar Alteração de Senha'
            'password-updated': 'Senha atualizada com sucesso'
            validation: {
              min: 'Senha deve ter pelo menos 8 caracteres'
            }
            'confirm-password-subtitle': 'Confirme sua senha'
          }
        }
      }
      subscription: {
        'payment-method': {
          title: 'Método de Pagamento'
          'choose-payment-method': 'Escolha sua forma de pagamento'
          'pay-with-apple': 'Pagar com Apple'
          'pay-with-google': 'Pagar com Google'
          'pay-with-credit-card': 'Pagar com Cartão de Crédito'
        }
        'pay-with-credit-card': {
          title: 'Pagar com Cartão'
          'card-holder-name': 'Nome no Cartão'
          expiration: 'Expiração'
          'card-details': 'Dados do Cartão'
          'card-number': 'Número do Cartão'
          'zip-code': 'CEP'
          'change-subscription-bs-title': 'Alterar Assinatura'
        }
        'new-subscription': {
          title: 'Assine o Self Care'
          subtitle: 'Selecione o plano que faz mais sentido para você!'
          continue: 'Continuar'
          'have-discount-code': 'Possuo um código de desconto'
          'friend-invited': 'Um amigo me convidou'
          'subscription-only-for-country': 'A assinatura só será válida no país selecionado'
          'select-subscription-country-bs-title': 'Selecionar País'
          'confirm-subscription-error-title': 'Falha ao confirmar assinatura'
          'confirm-subscription-error-message': 'O seu pagamento foi realizado, mas ainda não conseguimos processá-lo.\nPor favor, aguarde alguns instantes até a normalização do serviço ou, se preferir, entre em contato com o suporte.'
          subscribe: 'Assinar'
        }
        'edit-subscription-options': {
          title: 'Editar Assinatura'
          subtitle: 'Selecione o plano que faz mais sentido para você!'
          continue: 'Continuar'
          'cancel-subscription': 'Cancelar Assinatura'
          'cancel-subscription-bs': {
            title: 'Cancelar Assinatura'
            'text-1': 'Tem certeza que deseja cancelar sua assinatura?'
            'text-2': 'Você poderá continuar utilizando os benefícios da sua assinatura até o dia {{expiration}}.'
            'text-3': 'Você poderá assinar novamente o Self Care a qualquer momento.'
            'drag-to-cancel': 'Arraste para cancelar a assinatura'
          }
          'subscription-canceled-message': 'Assinatura cancelada com sucesso'
        }
        'confirm-edit-subscription': {
          title: 'Editar Assinatura'
          subtitle: 'Escolha quando quer que sua assinatura mude para o novo plano'
          'edit-now': {
            title: 'Quero a nova assinatura Agora'
            text: 'Você perderá os benefícios da atual, mas poderá aproveitar os da nova assinatura mais cedo.'
          }
          'edit-on-renew': {
            title: 'Quero a nova assinatura assim que a minha atual for renovar'
            text: 'Espere até a renovação da sua assinatura atual e continue aproveitando todos os benefícios até o dia {{renewDate}}\nNa renovação, seu plano será automaticamente alterado para o novo.'
          }
          'confirm-button': 'Confirmar Edição de Assinatura'
          'confirm-edit-message': 'Assinatura editada com sucesso'
        }
        'subscription-finished': {
          'thanks-for-subscribing': 'Obrigado por assinar!'
          message: 'Agora você tem cupons exclusivos para aproveitar experiências incríveis. Prepare-se para viver momentos únicos!'
          'back-to-home': 'Voltar ao início'
        }
        'my-subscription-detail': {
          title: 'Cancelar Assinatura'
          'subscription-type': 'Assinatura {{type}}'
          'text-1': 'Você tem certeza que quer cancelar sua assinatura ?'
          'text-2': 'Renovação'
          'text-3': 'Você poderá assinar novamente o Self Care a qualquer momento.'
          'drag-to-cancel': 'Arraste para cancelar a assinatura'
          'coupons-usage': {
            '1': 'Os cupons podem ser utilizados novamente a cada mês'
            '3': 'Os cupons podem ser utilizados novamente a cada 3 meses'
            '6': 'Os cupons podem ser utilizados novamente a cada 6 meses'
            monthly: 'Os cupons podem ser utilizados novamente a cada mês'
            quarterly: 'Os cupons podem ser utilizados novamente a cada 3 meses'
            semiannually: 'Os cupons podem ser utilizados novamente a cada 6 meses'
          }
        }
      }
    }
    modules: {
      establishments: {
        components: {
          'multiple-coupons-allowed-badge': 'Aceita Múltiplos Cupons'
        }
        constants: {
          'discover-items-group': {
            popular: 'Popular'
            categories: 'Categorias'
            restaurants: 'Restaurantes'
            hotels: 'Hotéis'
            experiences: 'Experiencias'
          }
          'establishments-section': {
            whatsNew: 'Novidades'
            mostVisited: 'Mais Visitados'
            nearMe: 'Perto de Mim'
            favorites: 'Favoritos'
          }
          'establishments-type': {
            restaurants: 'Restaurantes'
            hotels: 'Hotéis'
            experiences: 'Experiencias'
          }
          'service-mode': {
            'in-person': 'Presencial'
            online: 'Online'
            both: 'Ambos'
          }
        }
      }
      subscriptions: {
        components: {
          'subscriptions-options': {
            'renew-interval': {
              '1': 'Mensal'
              '3': 'Trimestral'
              '6': 'Semestral'
              monthly: 'Mensal'
              quarterly: 'Trimestral'
              semiannually: 'Semestral'
            }
            'renew-interval-tip': {
              '1': 'Utilize os cupons do app todos os meses'
              '3': 'Utilize os cupons do app a cada 3 meses'
              '6': 'Utilize os cupons do app cada 6 meses'
              monthly: 'Utilize os cupons do app todos os meses'
              quarterly: 'Utilize os cupons do app a cada 3 meses'
              semiannually: 'Utilize os cupons do app cada 6 meses'
            }
            'list-subscriptions-error': 'Falha ao listar opções de assinatura'
          }
        }
      }
      users: {
        components: {
          'user-used-coupon-screen': {
            title: 'Cupom Utilizado'
            establishment: 'Estabelecimento'
            coupon: 'Cupom'
            'expires-in': 'Expira em'
            'coupon-code': 'Código do Cupom'
            'date-and-time': 'Data e hora'
            'show-coupon-to-someone': 'Mostre esse cupom para alguém do estabelecimento e garanta seu benefício.'
            'show-coupon-error': 'Falha ao buscar dados do cupom'
          }
          'user-used-coupon-status-text': {
            'coupon-pending-confirmation': 'Aguardando confirmação do estabelecimento'
            'coupon-expired': 'Cupom expirado'
            'coupon-already-used': 'Cupom já utilizado'
          }
        }
      }
    }
    common: {
      register: 'Cadastrar'
      renewal: 'Renovação'
      address: 'Endereço'
      phone: 'Telefone'
      search: 'Pesquisar'
      'try-again': 'Tentar novamente'
      'sign-up': 'Cadastre-se'
      'click-to-try-again': 'Clique no botão para tentar novamente ou volte mais tarde'
      'copied-to-clipboard': 'Copiado para área de transferência'
      'subscribe-to-selfcare': 'Assinar o Self Care'
      confirm: 'Confirmar'
      'confirm-email-received': 'Confirme o código recebido no seu email'
      'confirm-sms-received': 'Confirme o código recebido no seu SMS'
      'resend-code': 'Reenviar Código'
      'subscription-interval': {
        '1': 'Mensal'
        '3': 'Trimestral'
        '6': 'Semestral'
        monthly: 'Mensal'
        quarterly: 'Trimestral'
        semiannually: 'Semestral'
      }
      'subscription-detail': {
        '1': 'Assinatura mensal'
        '3': 'Assinatura trimestral'
        '6': 'Assinatura semestral'
        monthly: 'Assinatura mensal'
        quarterly: 'Assinatura trimestral'
        semiannually: 'Assinatura semestral'
      }
    }
    errors: {
      'required-field': 'Campo obrigatório'
      'min-characters': 'Mínimo de {{min}} caracteres'
      'invalid-phone': 'Telefone inválido'
      'invalid-password': 'Insira pelo menos um número'
      'invalid-name': 'Nome inválido'
      'passwords-do-not-match': 'As senhas não coincidem'
      'invalid-family-name': 'Insira um sobrenome'
      'min-age': 'Você deve ter pelo menos {{min}} anos'
      'credit-card-number-invalid': 'Número do cartão inválido'
      'credit-card-expiration-invalid': 'Expiração inválida'
      'play-services-not-available': 'Serviço não disponível ou expirado'
      'unexpected-error': 'Ocorreu um erro inesperado'
      'missing-authentication-data': 'Alguns dados de autenticação estão ausentes'
      'cep-number-invalid': 'CEP inválido'
      'update-avatar': 'Erro ao atualizar avatar, permissão não concedida'
    }
  }
}

export default Resources
