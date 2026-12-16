import type { AvatarGroupLabels, AvatarLabels } from '../components/presentation/avatar'
import type { BreadcrumbLabels } from '../components/navigation/breadcrumb'
import type { CarouselLabels } from '../components/utility/carousel'
import type { ChipLabels } from '../components/presentation/chip'
import type { ColorPickerLabels } from '../components/form/colorpicker'
import type { CommandPaletteLabels } from '../components/overlay/commandpalette'
import type { ConfirmLabels } from '../components/overlay/confirm'
import type { DataGridLabels } from '../components/utility/datagrid'
import type { DatePickerLabels } from '../components/form/datepicker'
import type { FileUploadLabels } from '../components/utility/fileupload'
import type { InputLabels } from '../components/form/input'
import type { LinkLabels } from '../components/presentation/link'
import type { NumberInputLabels } from '../components/form/numberinput'
import type { PaginatorLabels } from '../components/interaction/paginator'
import type { PinInputLabels } from '../components/form/pininput'
import type { RatingLabels } from '../components/form/rating'
import type { RichTextEditorLabels } from '../components/form/richtexteditor'
import type { SelectLabels } from '../components/form/select'
import type { SliderLabels } from '../components/form/slider'
import type { SplitterLabels } from '../components/layout/splitter'
import type { StatLabels } from '../components/presentation/stat'
import type { StepperLabels } from '../components/navigation/stepper'
import type { TextareaLabels } from '../components/form/textarea'
import type { TimePickerLabels } from '../components/form/timepicker'
import type { ToastLabels } from '../components/overlay/toast'
import type { TourLabels } from '../components/overlay/tour'

export interface SingleLabel {
  label: string
}

export interface MessageMap {
  avatar: AvatarLabels
  avatarGroup: Pick<AvatarGroupLabels, 'overflow'>
  breadcrumb: BreadcrumbLabels
  carousel: CarouselLabels
  chip: ChipLabels
  close: SingleLabel
  colorPicker: ColorPickerLabels
  commandPalette: CommandPaletteLabels
  confirm: ConfirmLabels
  dataGrid: DataGridLabels
  datePicker: DatePickerLabels
  fileUpload: FileUploadLabels
  input: InputLabels
  link: LinkLabels
  loader: SingleLabel
  navbarToggle: SingleLabel
  numberInput: NumberInputLabels
  paginator: PaginatorLabels
  pinInput: PinInputLabels
  rating: RatingLabels
  richTextEditor: RichTextEditorLabels
  select: SelectLabels
  sidebarToggle: SingleLabel
  slider: SliderLabels
  splitter: SplitterLabels
  stat: StatLabels
  stepper: StepperLabels
  textarea: TextareaLabels
  timePicker: TimePickerLabels
  toast: ToastLabels
  tour: TourLabels
}

export type LoicaMessages = { [K in keyof MessageMap]?: Partial<MessageMap[K]> }

export type LocaleMessages = {
  [K in keyof MessageMap]: K extends 'fileUpload' ? Omit<MessageMap[K], 'fileSize'> : MessageMap[K]
}
