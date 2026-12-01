// Ikanexis — Cinabre: native custom elements (light DOM). Load planks first, then bundle.js.
// Each <Comp>Props interface documents the element's ATTRIBUTES (all strings in HTML).

export interface LogoProps {
  /** logotype = IK▲NEXIS (default) · horizontal = compass + IKANEXIS · symbol = compass only */
  variant?: 'logotype' | 'horizontal' | 'symbol';
  /** Font size in px (logotype, horizontal) or height in px (symbol). Default 40. */
  size?: number | string;
  /** Boolean attribute: single colour, no accent edge or arc. */
  mono?: boolean;
}
/** <ikx-logo> */
export declare class Logo extends HTMLElement {}

export interface MaximProps { lang?: 'fr' | 'en' }
/** <ikx-maxim> */
export declare class Maxim extends HTMLElement {}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'quiet';
  size?: 'md' | 'sm';
  /** Forwarded to the native <button>; defaults to "button". */
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  name?: string;
  value?: string;
  form?: string;
  /** With href the element renders a native <a> instead of a <button>. */
  href?: string;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}
/** <ikx-button> — wraps a native <button> or <a>. */
export declare class Button extends HTMLElement { focus(options?: FocusOptions): void }

export interface LinkProps { href: string; target?: string; rel?: string }
/** <ikx-link> — wraps a native <a>. */
export declare class Link extends HTMLElement {}

export interface FieldProps {
  label: string;
  hint?: string;
  /** Replaces the hint and marks the control invalid. */
  error?: string;
  /** Boolean attribute: renders a <textarea>. */
  multiline?: boolean;
  /** Initial value; use the .value property afterwards. */
  value?: string;
  type?: string; name?: string; placeholder?: string; required?: boolean; autocomplete?: string;
  inputmode?: string; pattern?: string; min?: string; max?: string; maxlength?: string; disabled?: boolean; readonly?: boolean;
}
/** <ikx-field> — label + native input/textarea + hint/error, stacked with <stack-pk>. */
export declare class Field extends HTMLElement { value: string; focus(options?: FocusOptions): void }

export interface BadgeProps { tone?: 'neutral' | 'solid' | 'accent' }
/** <ikx-badge> */
export declare class Badge extends HTMLElement {}

export interface CardProps {
  /** Boolean attribute: 4px cinabre rule across the top. */
  accent?: boolean;
}
/** <ikx-card> — children stacked with <stack-pk>. */
export declare class Card extends HTMLElement {}

export interface RuleProps { variant?: 'hairline' | 'accent' }
/** <ikx-rule> */
export declare class Rule extends HTMLElement {}

export interface SectionTitleProps {
  eyebrow?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Boolean attribute: hides the short cinabre rule. */
  'no-rule'?: boolean;
}
/** <ikx-section-title> — its text content becomes the heading. */
export declare class SectionTitle extends HTMLElement {}

export interface PartyProps { label?: string; name: string }
/** <ikx-party> — each child element is one line of the party's details. */
export declare class Party extends HTMLElement {}

export interface DocumentHeaderProps {
  type?: 'Facture' | 'Devis' | 'Avoir' | string;
  number?: string;
  date?: string;
}
/** <ikx-document-header> — children are <ikx-party> elements. */
export declare class DocumentHeader extends HTMLElement {}

export interface LineProps { label: string; detail?: string; qty: string; unit?: string; 'unit-price': string }
/** <ikx-line> — data only, read by <ikx-line-items>. */
export declare class Line extends HTMLElement {}

export interface LineItemsProps {
  /** ISO 4217, default EUR. */
  currency?: string;
  /** "0" (default) for the VAT-exempt micro-entreprise: shows "Net à payer". */
  'vat-rate'?: string;
  /** Legal mention under the table. */
  note?: string;
  caption?: string;
}
/** <ikx-line-items> — children are <ikx-line> elements; recalculates on change. */
export declare class LineItems extends HTMLElement {}

declare global {
  interface HTMLElementTagNameMap {
    'ikx-logo': Logo; 'ikx-maxim': Maxim; 'ikx-button': Button; 'ikx-link': Link; 'ikx-field': Field;
    'ikx-badge': Badge; 'ikx-card': Card; 'ikx-rule': Rule; 'ikx-section-title': SectionTitle;
    'ikx-party': Party; 'ikx-document-header': DocumentHeader; 'ikx-line': Line; 'ikx-line-items': LineItems;
  }
  interface Window {
    Ikanexis: {
      Logo: typeof Logo; Maxim: typeof Maxim; Button: typeof Button; Link: typeof Link; Field: typeof Field;
      Badge: typeof Badge; Card: typeof Card; Rule: typeof Rule; SectionTitle: typeof SectionTitle; Party: typeof Party;
      DocumentHeader: typeof DocumentHeader; Line: typeof Line; LineItems: typeof LineItems; tags: string[];
    };
  }
}
export {};
