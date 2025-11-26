import { SVGProps } from 'react'

import { ReactComponent as BronzeMedal } from '@assets/svg/bronze_medal.svg'
import { ReactComponent as AccountingAccount } from '@assets/svg/calculator-outline.svg'
import { ReactComponent as Facebook } from '@assets/svg/facebook.svg'
import { ReactComponent as GoldenMedal } from '@assets/svg/golden_medal.svg'
import { ReactComponent as Instagram } from '@assets/svg/intagram.svg'
import { ReactComponent as Pix } from '@assets/svg/pix.svg'
import { ReactComponent as AndroidDeveloperLogo } from '@assets/svg/platforms/AndroidDeveloper.svg'
import { ReactComponent as AppleDeveloperLogo } from '@assets/svg/platforms/AppleDeveloper.svg'
import { ReactComponent as AppStoreLogo } from '@assets/svg/platforms/AppStore.svg'
import { ReactComponent as AppStoreConnectLogo } from '@assets/svg/platforms/AppStoreConnect.svg'
import { ReactComponent as AWSLogo } from '@assets/svg/platforms/AWS.svg'
import { ReactComponent as BullMQLogo } from '@assets/svg/platforms/Bullmq.svg'
import { ReactComponent as DigitalOceanLogo } from '@assets/svg/platforms/DigitalOcean.svg'
import { ReactComponent as DiscordLogo } from '@assets/svg/platforms/Discord.svg'
import { ReactComponent as ExpoLogo } from '@assets/svg/platforms/ExpoEAS.svg'
import { ReactComponent as FigmaLogo } from '@assets/svg/platforms/Figma.svg'
import { ReactComponent as GithubLogo } from '@assets/svg/platforms/Github.svg'
import { ReactComponent as GooglePlayLogo } from '@assets/svg/platforms/GooglePlay.svg'
import { ReactComponent as NewRelicLogo } from '@assets/svg/platforms/NewRelic.svg'
import { ReactComponent as RapidApiLogo } from '@assets/svg/platforms/RapidApi.svg'
import { ReactComponent as RegistroBrLogo } from '@assets/svg/platforms/RegistroBr.svg'
import { ReactComponent as StripeLogo } from '@assets/svg/platforms/Stripe.svg'
import { ReactComponent as TwilioLogo } from '@assets/svg/platforms/Twilio.svg'
import { ReactComponent as Prancheta } from '@assets/svg/prancheta.svg'
import { ReactComponent as SilverMedal } from '@assets/svg/silver_medal.svg'
import { ReactComponent as WhatsApp } from '@assets/svg/whatsapp.svg'

export {
  Pix,
  Prancheta,
  AccountingAccount,
  GoldenMedal,
  NewRelicLogo,
  SilverMedal,
  BronzeMedal,
  Instagram,
  Facebook,
  WhatsApp,
  AppStoreConnectLogo,
  AppStoreLogo,
  AWSLogo,
  BullMQLogo,
  DiscordLogo,
  FigmaLogo,
  GithubLogo,
  GooglePlayLogo,
  TwilioLogo,
  StripeLogo,
  ExpoLogo,
  AndroidDeveloperLogo,
  AppleDeveloperLogo,
  DigitalOceanLogo,
  RegistroBrLogo,
  RapidApiLogo,
}

export { IoRestaurantOutline as RestaurantOutline } from 'react-icons/io5'

export {
  FiFeather as Leaf,
  FiAlignJustify as AlignJustify,
  FiMoreVertical as MoreVertical,
  FiEdit2 as PentEdit,
  FiPlus as Add,
  FiEdit as Edit,
  FiInfo as Info,
  FiCheck as Check,
  FiClock as Clock,
  FiSlash as Ban,
  FiCoffee as Coffee,
  FiLifeBuoy as LifeBuoy,
  FiFlag as Flag,
  FiAward as Award,
  FiTag as Tag,
  FiUsers as Users,
  FiMapPin as MapPin,
  FiMap as Map,
  FiTrash2 as Trash,
  FiAlertTriangle as AlertTriangle,
  FiXCircle as XCircle,
  FiChevronDown as ChevronDown,
  FiChevronRight as ChevronRight,
  FiArrowLeft as ArrowLeft,
  FiArrowRight as ArrowRight,
  FiEdit2 as Pencil,
  FiMoreVertical as Ellipsis,
  FiCheck as CheckMark,
  FiX as Close,
  FiUser as Person,
  FiCalendar as Calendar,
  FiBell as Notifications,
  FiSearch as Search,
  FiAlertCircle as AlertCircle,
  FiThumbsUp as Thumbs,
  FiEye as Eye,
  FiEyeOff as EyeOff,
  FiLock as Lock,
  FiLogOut as Exit,
  FiFilter as Funnel,
  FiDownload as Download,
  FiImage as Image,
  FiArrowUpCircle as ArrowUpCircle,
  FiThumbsUp as Tumbs,
  FiGlobe as Globe,
  FiKey as Key,
  FiCopy as Copy,
  FiShare as Share,
  FiList as ListIcon,
  FiFileText as DocumentTextOutline,
  FiMinusCircle as MinusCircle,
  FiSettings as SettingsIcon,
} from 'react-icons/fi'

export const AnimatedIcon = {
  Ellipses: (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}>
      <circle
        cx="256"
        cy="256"
        r="48"
        className="animate-[bounce_0.75s_alternate_100ms_infinite]"
        fill="currentColor"
      />

      <circle
        cx="416"
        cy="256"
        r="48"
        className="animate-[bounce_0.75s_alternate_200ms_infinite]"
        fill="currentColor"
      />

      <circle
        cx="96"
        cy="256"
        r="48"
        className="animate-[bounce_0.75s_infinite_alternate]"
        fill="currentColor"
      />
    </svg>
  ),
}
