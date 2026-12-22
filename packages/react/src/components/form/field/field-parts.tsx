'use client'

import { isValidElement } from 'react'
import type { HTMLAttributes, LabelHTMLAttributes, ReactNode, RefAttributes } from 'react'
import { hasPart } from '../../../overlay/has-part'
import { joinClasses } from '../../../overlay/class-names'
import type { ComponentProps } from '../../../theme'
import { Text } from '../../presentation/text'
import { useFieldPartContext } from './field-context'
import styles from './field.module.css'
import { Styles } from '../../../overlay/styles'

export type FieldRequiredIndicatorProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'id' | 'title'> &
  RefAttributes<HTMLSpanElement>

/** The mark after the label of a required field, hidden from screen readers: `required` is on the control. */
export function FieldRequiredIndicator({
  children = '*',
  className,
  ref,
  ...rest
}: FieldRequiredIndicatorProps): ReactNode {
  const { isStyled } = useFieldPartContext('FieldRequiredIndicator')
  return (
    <>
      <Styles of={styles} />
      <span
        aria-hidden="true"
        className={joinClasses(isStyled && styles.requiredIndicator, className)}
        data-loica-field-required-indicator=""
        ref={ref}
        {...rest}
      >
        {children}
      </span>
    </>
  )
}

export type FieldOptionalTextProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLSpanElement>, 'children' | 'id' | 'title'> &
  RefAttributes<HTMLSpanElement>

/** The text after the label of a field that is not required, like `(optional)`. */
export function FieldOptionalText({ className, ref, ...rest }: FieldOptionalTextProps): ReactNode {
  const { isStyled } = useFieldPartContext('FieldOptionalText')
  return (
    <>
      <Styles of={styles} />
      <span
        className={joinClasses(isStyled && styles.optionalText, className)}
        data-loica-field-optional-text=""
        ref={ref}
        {...rest}
      />
    </>
  )
}

const LABEL_PARTS = [FieldRequiredIndicator, FieldOptionalText]

export type FieldLabelProps = Omit<ComponentProps, 'index'> &
  Pick<LabelHTMLAttributes<HTMLLabelElement>, 'children' | 'title'> &
  RefAttributes<HTMLLabelElement>

/**
 * The label of the control. It adds the required mark or the optional text by itself, unless it has a
 * `FieldRequiredIndicator` or a `FieldOptionalText` among its children.
 */
export function FieldLabel({ children, className, ref, ...rest }: FieldLabelProps): ReactNode {
  const { controlId, disabled, isStyled, labelId, optionalText, required } =
    useFieldPartContext('FieldLabel')
  const composed = hasPart(children, LABEL_PARTS)
  return (
    <>
      <Styles of={styles} />
      <Text
        as="label"
        className={joinClasses(isStyled && styles.label, className)}
        data-disabled={disabled ? '' : undefined}
        data-loica-field-label=""
        htmlFor={controlId}
        id={labelId}
        ref={ref}
        variant={isStyled ? 'label' : 'unstyled'}
        {...rest}
      >
        {children}
        {!composed && required ? <FieldRequiredIndicator /> : null}
        {!composed && !required && optionalText ? (
          <>
            {' '}
            <FieldOptionalText>{optionalText}</FieldOptionalText>
          </>
        ) : null}
      </Text>
    </>
  )
}

export type FieldHelperTextProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLParagraphElement>, 'children' | 'title'> &
  RefAttributes<HTMLParagraphElement>

/** A hint under the control, read as part of its description. */
export function FieldHelperText({ className, ref, ...rest }: FieldHelperTextProps): ReactNode {
  const { helperId, isStyled } = useFieldPartContext('FieldHelperText')
  return (
    <>
      <Styles of={styles} />
      <Text
        className={joinClasses(isStyled && styles.helperText, className)}
        data-loica-field-helper-text=""
        id={helperId}
        muted={isStyled}
        ref={ref}
        variant={isStyled ? 'body-sm' : 'unstyled'}
        {...rest}
      />
    </>
  )
}

export type FieldErrorTextProps = Omit<ComponentProps, 'index'> &
  Pick<HTMLAttributes<HTMLParagraphElement>, 'children' | 'title'> &
  RefAttributes<HTMLParagraphElement>

/** The error message under the control. It renders only while the field is invalid, and is announced. */
export function FieldErrorText({ className, ref, ...rest }: FieldErrorTextProps): ReactNode {
  const { errorId, invalid, isStyled } = useFieldPartContext('FieldErrorText')
  if (!invalid)
    return (
      <>
        <Styles of={styles} />
        {null}
      </>
    )
  return (
    <>
      <Styles of={styles} />
      <Text
        className={joinClasses(isStyled && styles.errorText, className)}
        data-loica-field-error-text=""
        id={errorId}
        ref={ref}
        role="alert"
        variant={isStyled ? 'body-sm' : 'unstyled'}
        {...rest}
      />
    </>
  )
}

export const FIELD_PARTS = [FieldLabel, FieldHelperText, FieldErrorText]

export const isFieldPart = (node: ReactNode): boolean =>
  isValidElement(node) && (FIELD_PARTS as unknown[]).includes(node.type)
